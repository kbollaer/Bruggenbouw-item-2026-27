/*
 * muziek.js – achtergrondmuziekje en geluidjes, volledig in de browser gemaakt (Web Audio API).
 * Geen geluidsbestanden nodig, werkt ook offline. Eigen deuntje (geen bestaande melodie).
 *   Spel.muziek.start() / stop() / aan(true|false)   achtergrondmuziek
 *   Spel.muziek.tempo(f)   tempo-factor (1 = normaal); sneller bij een reeks juiste antwoorden
 *   Spel.muziek.stress(true|false)   gestresseerde variant wanneer de speler nog maar één leven heeft
 *   Spel.geluid('juist' | 'fout' | 'leven' | 'einde' | 'tik' | 'woesj' | 'pop' | 'tel' | 'plet' | 'juich' | 'start')
 * Knop rechtsonder: muziek en geluid aan/uit (onthouden op het toestel).
 */
(function () {
  'use strict';
  var SLEUTEL = 'bruggenbouw-geluid';
  var ctx = null, hoofd = null, muziekGain = null, timer = null, volgendeTel = 0, tel = 0, speelt = false;
  var aan = true;
  try { aan = localStorage.getItem(SLEUTEL) !== 'uit'; } catch (e) { /* geen opslag */ }

  var TEMPO = 132;                  // tellen per minuut (chiptune)
  var factor = 1;                   // tempo-factor: versnelt bij een reeks juiste antwoorden
  var stress = false;               // nog één leven: sneller, in mineur, met alarmtoon en gejaagde hihats
  function duurAchtste() { return 60 / (TEMPO * factor * (stress ? 1.22 : 1)) / 2; }   // duur van een achtste noot (s)
  // Gespannen variant (mineur): Am – F – Dm – E, melodie uit de akkoordtonen
  var STRESS_AKK = [['A3', 'C4', 'E4'], ['F4', 'A4', 'C5'], ['D4', 'F4', 'A4'], ['E4', 'G4', 'B4']];
  var STRESS_BAS = ['A3', 'F4', 'D4', 'E4'];
  var STRESS_PATROON = [2, 1, 0, 1, 2, null, 1, 2];

  function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }   // MIDI-nummer -> frequentie
  // Noten (MIDI): C4 = 60
  var N = { G3: 55, A3: 57, B3: 59, C4: 60, D4: 62, E4: 64, F4: 65, G4: 67, A4: 69, B4: 71, C5: 72, D5: 74, E5: 76, F5: 77, G5: 79, A5: 81, C6: 84, E6: 88, G6: 91 };

  // Akkoorden per maat (8 maten) en melodie per maat (8 achtsten, null = rust)
  var AKKOORDEN = [
    ['C4', 'E4', 'G4'], ['A3', 'C4', 'E4'], ['F4', 'A4', 'C5'], ['G3', 'B3', 'D4'],
    ['C4', 'E4', 'G4'], ['A3', 'C4', 'E4'], ['F4', 'A4', 'C5'], ['G3', 'B3', 'D4']
  ];
  var BAS = ['C4', 'A3', 'F4', 'G3', 'C4', 'A3', 'F4', 'G3'];
  var MELODIE = [
    ['E5', 'G5', 'E5', 'C5', 'D5', 'E5', null, null],
    ['C5', 'E5', 'C5', 'A4', 'B4', 'C5', null, null],
    ['A4', 'C5', 'A4', 'F4', 'G4', 'A4', 'C5', null],
    ['B4', 'D5', 'B4', 'G4', 'A4', 'B4', 'D5', null],
    ['E5', 'G5', 'A5', 'G5', 'E5', 'C5', null, 'D5'],
    ['E5', 'C5', 'A4', 'C5', 'E5', null, 'D5', 'C5'],
    ['A4', 'C5', 'F5', 'E5', 'D5', 'C5', 'A4', null],
    ['G4', 'B4', 'D5', 'F5', 'E5', 'D5', 'C5', null]
  ];

  function init() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    hoofd = ctx.createGain(); hoofd.gain.value = 0.9; hoofd.connect(ctx.destination);
    muziekGain = ctx.createGain(); muziekGain.gain.value = 0.22; muziekGain.connect(hoofd);
    return true;
  }

  function toon(freq, t, duur, golf, vol, uit) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = golf; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
    o.connect(g); g.connect(uit || muziekGain);
    o.start(t); o.stop(t + duur + 0.05);
    return o;
  }
  function ruis(t, duur, vol, filterFreq, uit) {
    var len = Math.max(1, Math.floor(ctx.sampleRate * duur)), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buf; f.type = 'highpass'; f.frequency.value = filterFreq; g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(uit || muziekGain); s.start(t);
  }

  function speelTel(n, t) {
    var maat = Math.floor(n / 8) % 8, achtste = n % 8;
    // ukelele-achtig tokkelen: akkoordtonen afwisselend
    var A = duurAchtste();
    if (stress) { speelStress(n, t, A); return; }
    var ak = AKKOORDEN[maat];
    // snel arpeggio (typisch chiptune): elke achtste een andere akkoordtoon, een octaaf hoger
    toon(hz(N[ak[achtste % 3]] + 12), t, A * 0.9, 'square', 0.035);
    // springende bas (driehoeksgolf) op elke achtste: grondtoon en octaaf
    toon(hz(N[BAS[maat]] - 12 + (achtste % 2 ? 12 : 0)), t, A * 0.8, 'triangle', 0.32);
    // melodie: pulsgolf
    var m = MELODIE[maat][achtste];
    if (m) toon(hz(N[m] + 12), t, A * 1.6, 'square', 0.05);
    // slagwerk met ruis: hihat op elke achtste, snare op tel 2 en 4, kick op 1 en 3
    ruis(t, 0.03, achtste % 2 ? 0.04 : 0.06, 8000);
    if (achtste === 2 || achtste === 6) ruis(t, 0.1, 0.2, 1500);
    if (achtste === 0 || achtste === 4) { var k = toon(150, t, 0.12, 'sine', 0.5); k.frequency.exponentialRampToValueAtTime(45, t + 0.1); }
  }

  function speelStress(n, t, A) {
    var maat = Math.floor(n / 8) % 4, achtste = n % 8, ak = STRESS_AKK[maat];
    toon(hz(N[ak[achtste % 3]] + 12), t, A * 0.6, 'square', 0.04);                           // gejaagd arpeggio
    toon(hz(N[STRESS_BAS[maat]] - 12 + (achtste % 2 ? 12 : 0)), t, A * 0.7, 'sawtooth', 0.11);  // pompende bas
    var p = STRESS_PATROON[achtste];
    if (p !== null) toon(hz(N[ak[p]] + 24), t, A * 0.9, 'square', 0.045);                     // nerveuze melodie
    if (achtste === 0 || achtste === 4) toon(1760, t, 0.06, 'square', 0.035);                // alarmpiepje op tel 1 en 3
    ruis(t, 0.025, 0.05, 9000); ruis(t + A / 2, 0.025, 0.035, 9000);                        // hihat in zestienden
    if (achtste === 2 || achtste === 6) ruis(t, 0.1, 0.22, 1500);
    if (achtste % 2 === 0) { var k = toon(150, t, 0.1, 'sine', 0.5); k.frequency.exponentialRampToValueAtTime(45, t + 0.09); }
  }

  function planner() {
    while (volgendeTel < ctx.currentTime + 0.12) {
      speelTel(tel, volgendeTel);
      tel++; volgendeTel += duurAchtste();
    }
  }

  function start() {
    if (!aan || speelt || !init()) return;
    if (ctx.state === 'suspended') ctx.resume();
    speelt = true; tel = 0; volgendeTel = ctx.currentTime + 0.05;
    muziekGain.gain.setValueAtTime(0.22, ctx.currentTime);
    timer = setInterval(planner, 25);
  }
  function stop() {
    speelt = false;
    if (timer) { clearInterval(timer); timer = null; }
  }

  var GELUIDEN = {
    juist: function (t) { ['C6', 'E6', 'G6'].forEach(function (n, i) { toon(hz(N[n]), t + i * 0.07, 0.25, 'triangle', 0.25, hoofd); }); },
    fout: function (t) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(110, t + 0.5);
      g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      o.connect(g); g.connect(hoofd); o.start(t); o.stop(t + 0.6);
    },
    leven: function (t) { ['C5', 'E5', 'G5', 'C6', 'E6'].forEach(function (n, i) { toon(hz(N[n]), t + i * 0.08, 0.3, 'square', 0.08, hoofd); }); },
    einde: function (t) {
      ruis(t, 0.6, 0.4, 200, hoofd);
      ['G5', 'E5', 'C5', 'G4', 'C4'].forEach(function (n, i) { toon(hz(N[n]), t + 0.3 + i * 0.18, 0.35, 'square', 0.07, hoofd); });
    },
    tik: function (t) { toon(1500, t, 0.04, 'square', 0.06, hoofd); toon(1000, t + 0.08, 0.03, 'square', 0.04, hoofd); },
    // woesj: ruis die van laag naar hoog filtert (instructie vliegt in beeld)
    woesj: function (t) {
      var len = Math.floor(ctx.sampleRate * 0.35), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / len);
      var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = buf; f.type = 'bandpass'; f.Q.value = 1.2;
      f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(4000, t + 0.3);
      g.gain.value = 0.35; s.connect(f); f.connect(g); g.connect(hoofd); s.start(t);
    },
    pop: function (t) { var o = toon(300, t, 0.12, 'square', 0.12, hoofd); o.frequency.exponentialRampToValueAtTime(900, t + 0.08); },
    tel: function (t) { toon(1800, t, 0.05, 'square', 0.04, hoofd); toon(2400, t + 0.04, 0.06, 'square', 0.035, hoofd); },
    juich: function (t) {
      ['C5', 'E5', 'G5', 'C6'].forEach(function (n, i) { toon(hz(N[n]), t + i * 0.06, 0.16, 'square', 0.07, hoofd); });
      toon(hz(N.G6), t + 0.26, 0.3, 'triangle', 0.15, hoofd);
    },
    // plet: fluit naar beneden, dan een doffe klap met ruis (ligger valt op een figuurtje)
    plet: function (t) {
      var o = toon(1400, t, 0.42, 'square', 0.06, hoofd); o.frequency.exponentialRampToValueAtTime(200, t + 0.4);
      var k = toon(120, t + 0.42, 0.35, 'sine', 0.7, hoofd); k.frequency.exponentialRampToValueAtTime(35, t + 0.7);
      ruis(t + 0.42, 0.3, 0.45, 300, hoofd);
      var b = toon(260, t + 0.6, 0.35, 'triangle', 0.18, hoofd); b.frequency.setValueAtTime(260, t + 0.6); b.frequency.exponentialRampToValueAtTime(130, t + 0.9);
    },
    start: function (t) { ['G4', 'C5', 'E5', 'G5', 'C6'].forEach(function (n, i) { toon(hz(N[n]), t + i * 0.07, 0.14, 'square', 0.07, hoofd); }); },
    // Kleine geluidjes bij de emoties van de figuurtjes (MIDI-nummers)
    verliefd: function (t) { [76, 79, 84].forEach(function (m, i) { var o = toon(hz(m), t + i * 0.1, 0.22, 'sine', 0.16, hoofd); o.frequency.exponentialRampToValueAtTime(hz(m + 2), t + i * 0.1 + 0.18); }); },
    boos: function (t) { var o = toon(140, t, 0.32, 'sawtooth', 0.09, hoofd); o.frequency.linearRampToValueAtTime(110, t + 0.3); ruis(t + 0.05, 0.28, 0.12, 2500, hoofd); },
    verdrietig: function (t) { var o = toon(hz(67), t, 0.55, 'triangle', 0.16, hoofd); o.frequency.exponentialRampToValueAtTime(hz(60), t + 0.5); },
    slaperig: function (t) { var o = toon(180, t, 0.6, 'sine', 0.14, hoofd); o.frequency.linearRampToValueAtTime(120, t + 0.55); },
    duizelig: function (t) { for (var i = 0; i < 6; i++) toon(hz(72 + (i % 2 ? 4 : 0) + i), t + i * 0.05, 0.08, 'square', 0.05, hoofd); },
    lach: function (t) { [0, 1, 2].forEach(function (i) { var o = toon(hz(74 - i * 2), t + i * 0.11, 0.08, 'square', 0.07, hoofd); o.frequency.exponentialRampToValueAtTime(hz(70 - i * 2), t + i * 0.11 + 0.07); }); },
    verrast: function (t) { var o = toon(400, t, 0.18, 'square', 0.08, hoofd); o.frequency.exponentialRampToValueAtTime(1300, t + 0.15); },
    bang: function (t) { for (var i = 0; i < 5; i++) toon(hz(80 + (i % 2)), t + i * 0.04, 0.05, 'square', 0.05, hoofd); },
    // Harp van de reddende engel: snelle opwaartse arpeggio's
    harp: function (t) {
      [60, 64, 67, 72, 76, 79, 84, 88, 91, 96].forEach(function (m, i) { toon(hz(m), t + i * 0.07, 0.9, 'triangle', 0.12, hoofd); toon(hz(m) * 2, t + i * 0.07, 0.4, 'sine', 0.03, hoofd); });
      [72, 76, 79, 84].forEach(function (m) { toon(hz(m), t + 0.95, 1.4, 'sine', 0.06, hoofd); });
    }
  };
  function geluid(naam) {
    if (!aan || !init() || !GELUIDEN[naam]) return;
    if (ctx.state === 'suspended') ctx.resume();
    GELUIDEN[naam](ctx.currentTime + 0.01);
  }

  function zetAan(waarde) {
    aan = waarde;
    try { localStorage.setItem(SLEUTEL, aan ? 'aan' : 'uit'); } catch (e) { /* geen opslag */ }
    if (!aan) stop(); else if (Spel.muziek.inSpel) start();
    knopBijwerken();
  }

  var knop = null;
  function knopBijwerken() {
    if (!knop) return;
    knop.textContent = aan ? '🔊' : '🔇';
    knop.setAttribute('aria-label', aan ? 'Muziek en geluid uitzetten' : 'Muziek en geluid aanzetten');
    knop.classList.toggle('geluid-uit', !aan);
  }
  function maakKnop() {
    if (knop) return;
    knop = document.createElement('button');
    knop.type = 'button'; knop.className = 'geluid-knop';
    knop.addEventListener('click', function () { zetAan(!aan); });
    document.body.appendChild(knop);
    knopBijwerken();
  }
  document.addEventListener('DOMContentLoaded', maakKnop);

  window.Spel = window.Spel || {};
  Spel.muziek = { start: start, stop: stop, aan: zetAan, isAan: function () { return aan; }, inSpel: false,
    tempo: function (f) { factor = Math.max(0.5, Math.min(2, f || 1)); },
    stress: function (aan_) { stress = !!aan_; }, isStress: function () { return stress; } };
  Spel.geluid = geluid;
})();
