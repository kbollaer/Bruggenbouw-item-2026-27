/*
 * decor.js – tekeningen voor de lay-out (eigen tekenwerk, vlakke cartoonstijl):
 *   Spel.decor.figuur(naam, stemming, opties)   figuurtje van de bouwploeg
 *        naam: 'balk' | 'bout' | 'pyloon' | 'kegel' | 'beton' | 'kabel'
 *        stemming: 'blij' | 'juich' | 'bang' | 'kapot'
 *   Spel.decor.ploeg                             namen van de drie levens (in volgorde)
 *   Spel.decor.brug(type, opties)                brugtype uit de cursus (tuibrug, hangbrug, boogbrug ...), met auto's of instortend
 *   Spel.decor.brugtypes                         namen van de brugtypes
 *   Spel.decor.vallend(soort)                    vallend object (stalen ligger, betonligger, kokerligger, brugmoot)
 *   Spel.decor.podiumBrug()                      kleine boogbrug waarop de levens staan
 *   Spel.decor.instorting(type)                  instortende brug (eindscherm)
 *   Spel.decor.werkman(vol)                      (oude naam) leven als figuurtje
 * De kleuren en animaties staan in css/thema-dwtd.css.
 */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var INKT = '#1d1d2b';

  function maak(html) {
    var t = document.createElement('div');
    t.innerHTML = html.trim();
    return t.firstChild;
  }

  /* ---------- Figuurtjes ---------- */
  // Elk figuurtje: lijf (vlakke vorm), plaats van de ogen en de mond, aanhechting van armen en benen.
  var FIG = {
    balk: {   // stalen I-profiel
      kleur: '#ef4b3f', donker: '#c8362c',
      lijf: '<path d="M8 14 h44 a3 3 0 0 1 3 3 v6 a3 3 0 0 1 -3 3 h-12 v26 h12 a3 3 0 0 1 3 3 v6 a3 3 0 0 1 -3 3 h-44 a3 3 0 0 1 -3 -3 v-6 a3 3 0 0 1 3 -3 h12 v-26 h-12 a3 3 0 0 1 -3 -3 v-6 a3 3 0 0 1 3 -3 z" fill="K"/>' +
        '<rect x="8" y="16" width="44" height="3" rx="1.5" fill="#ffffff" opacity=".25"/>',
      ogen: [[25, 36], [35, 36]], mond: [30, 45], arm: [[20, 40], [40, 40]], been: [[22, 64], [38, 64]]
    },
    bout: {   // zeskantige moer
      kleur: '#2f80ed', donker: '#1f63bf',
      lijf: '<path d="M30 14 L51 26 V50 L30 62 L9 50 V26 Z" fill="K"/><path d="M30 14 L51 26 L30 38 L9 26 Z" fill="#ffffff" opacity=".18"/>',
      ogen: [[24, 38], [36, 38]], mond: [30, 48], arm: [[10, 42], [50, 42]], been: [[23, 59], [37, 59]]
    },
    pyloon: { // pyloon van een tuibrug met baken
      kleur: '#ffc21a', donker: '#e0a400',
      lijf: '<path d="M17 64 L25 12 H35 L43 64 Z" fill="K"/><rect x="21" y="24" width="18" height="3" fill="#ffffff" opacity=".35"/><circle cx="30" cy="8" r="4" fill="#ff4b3e"/>',
      ogen: [[25, 36], [35, 36]], mond: [30, 46], arm: [[21, 42], [39, 42]], been: [[24, 64], [36, 64]]
    },
    kegel: {  // verkeerskegel
      kleur: '#ff7a1a', donker: '#e05e00',
      lijf: '<path d="M14 60 L26 10 Q30 6 34 10 L46 60 Z" fill="K"/><path d="M19.5 38 L40.5 38 L42.4 46 L17.6 46 Z" fill="#ffffff"/><rect x="9" y="58" width="42" height="7" rx="3" fill="K2"/>',
      ogen: [[25.5, 28], [34.5, 28]], mond: [30, 34], arm: [[22, 40], [38, 40]], been: [[24, 65], [36, 65]]
    },
    beton: {  // betonblok
      kleur: '#3fbf5a', donker: '#2c9a44',
      lijf: '<rect x="9" y="14" width="42" height="48" rx="6" fill="K"/><g fill="#000" opacity=".12"><circle cx="16" cy="54" r="2"/><circle cx="44" cy="22" r="1.6"/><circle cx="42" cy="52" r="2.4"/><circle cx="17" cy="22" r="1.4"/></g>',
      ogen: [[24, 34], [36, 34]], mond: [30, 44], arm: [[9, 40], [51, 40]], been: [[22, 62], [38, 62]]
    },
    kabel: {  // kabelhaspel
      kleur: '#9b6bff', donker: '#7a4be0',
      lijf: '<circle cx="30" cy="38" r="24" fill="K"/><circle cx="30" cy="38" r="18" fill="none" stroke="#ffffff" stroke-opacity=".25" stroke-width="2"/>',
      ogen: [[24, 35], [36, 35]], mond: [30, 46], arm: [[7, 42], [53, 42]], been: [[23, 61], [37, 61]]
    }
  };
  var PLOEG = ['balk', 'bout', 'pyloon'];

  function oog(x, y, stemming, i) {
    if (stemming === 'verliefd') {
      return '<path class="fig-oog" d="M' + x + ' ' + (y + 3) + ' l-3.6 -3.6 a2 2 0 0 1 3.6 -2.2 a2 2 0 0 1 3.6 2.2 z" fill="#ff4f7b"/>';
    }
    if (stemming === 'slaperig') {
      return '<path class="fig-oog" d="M' + (x - 3.5) + ' ' + y + ' q3.5 2.5 7 0" fill="none" stroke="' + INKT + '" stroke-width="2" stroke-linecap="round"/>';
    }
    if (stemming === 'duizelig') {
      return '<path class="fig-oog fig-spiraal" style="transform-box:view-box;transform-origin:' + x + 'px ' + y + 'px" d="M' + x + ' ' + y + ' m0 -1 a1 1 0 1 1 -1 1 a2 2 0 1 1 2 2 a3 3 0 1 1 -3 -3 a4 4 0 1 1 4 4" fill="none" stroke="' + INKT + '" stroke-width="1.3" stroke-linecap="round"/>';
    }
    if (stemming === 'lach') return oog(x, y, 'juich', i);
    if (stemming === 'boos') {
      return '<g class="fig-oog"><ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="3.6" ry="3.4" fill="#fff"/><circle cx="' + x + '" cy="' + (y + 1.6) + '" r="1.9" fill="' + INKT + '"/>' +
        '<path d="M' + (x - 4.5) + ' ' + (y - (i ? 5.5 : 3)) + ' L' + (x + 4.5) + ' ' + (y - (i ? 3 : 5.5)) + '" stroke="' + INKT + '" stroke-width="2.4" stroke-linecap="round"/></g>';
    }
    if (stemming === 'verdrietig') {
      return '<g class="fig-oog"><ellipse cx="' + x + '" cy="' + y + '" rx="4" ry="4.6" fill="#fff"/><circle cx="' + x + '" cy="' + (y + 1.2) + '" r="2" fill="' + INKT + '"/>' +
        '<path d="M' + (x - 4) + ' ' + (y - (i ? 4.5 : 6.5)) + ' L' + (x + 4) + ' ' + (y - (i ? 6.5 : 4.5)) + '" stroke="' + INKT + '" stroke-width="1.8" stroke-linecap="round"/></g>';
    }
    if (stemming === 'verrast') return oog(x, y, 'bang', i);
    if (stemming === 'kapot') {
      return '<path class="fig-oog" d="M' + (x - 3) + ' ' + (y - 3) + ' l6 6 M' + (x + 3) + ' ' + (y - 3) + ' l-6 6" stroke="' + INKT + '" stroke-width="2.2" stroke-linecap="round"/>';
    }
    if (stemming === 'juich') {
      return '<path class="fig-oog" d="M' + (x - 3.5) + ' ' + (y + 1) + ' q3.5 -5 7 0" fill="none" stroke="' + INKT + '" stroke-width="2.2" stroke-linecap="round"/>';
    }
    var groot = stemming === 'bang', rx = groot ? 4.8 : 4, ry = groot ? 5.6 : 4.8, p = groot ? 1.5 : 2.1;
    var dx = i === 0 ? 0.6 : -0.6;
    return '<g class="fig-oog" style="transform-origin:' + x + 'px ' + y + 'px">' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#ffffff"/>' +
      '<circle cx="' + (x + dx) + '" cy="' + (y + (groot ? -0.6 : 0.6)) + '" r="' + p + '" fill="' + INKT + '"/></g>';
  }
  function mond(x, y, stemming) {
    switch (stemming) {
      case 'lach': return '<path d="M' + (x - 6) + ' ' + (y - 1) + ' q6 10 12 0 z" fill="' + INKT + '"/><path d="M' + (x - 3) + ' ' + (y + 3) + ' q3 2.5 6 0" fill="#ff7b8a"/>';
      case 'verliefd': return '<path d="M' + (x - 3.5) + ' ' + y + ' q3.5 3.5 7 0" fill="none" stroke="' + INKT + '" stroke-width="2" stroke-linecap="round"/><circle cx="' + (x - 8) + '" cy="' + (y - 2) + '" r="2.2" fill="#ff8fab" opacity=".7"/><circle cx="' + (x + 8) + '" cy="' + (y - 2) + '" r="2.2" fill="#ff8fab" opacity=".7"/>';
      case 'boos': return '<path d="M' + (x - 4) + ' ' + (y + 2.5) + ' q4 -4 8 0" fill="none" stroke="' + INKT + '" stroke-width="2.2" stroke-linecap="round"/>';
      case 'verdrietig': return '<path d="M' + (x - 4) + ' ' + (y + 3) + ' q4 -3.5 8 0" fill="none" stroke="' + INKT + '" stroke-width="2" stroke-linecap="round"/>';
      case 'slaperig': return '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="1.8" ry="1.4" fill="' + INKT + '"/>';
      case 'duizelig': return '<path d="M' + (x - 5) + ' ' + (y + 1) + ' q2.5 -3 5 0 t5 0" fill="none" stroke="' + INKT + '" stroke-width="1.8" stroke-linecap="round"/>';
      case 'verrast': return '<ellipse cx="' + x + '" cy="' + (y + 1.5) + '" rx="3" ry="4" fill="' + INKT + '"/>';
      case 'juich': return '<path d="M' + (x - 5) + ' ' + y + ' q5 8 10 0 z" fill="' + INKT + '"/><path d="M' + (x - 2.5) + ' ' + (y + 3.2) + ' q2.5 2 5 0" fill="#ff7b8a"/>';
      case 'bang': return '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="2.6" ry="3.4" fill="' + INKT + '"/>';
      case 'kapot': return '<path d="M' + (x - 5) + ' ' + (y + 1) + ' q1.7 -2 3.3 0 t3.3 0 t3.3 0" fill="none" stroke="' + INKT + '" stroke-width="1.8" stroke-linecap="round"/>';
      default: return '<path d="M' + (x - 4) + ' ' + y + ' q4 4.5 8 0" fill="none" stroke="' + INKT + '" stroke-width="2" stroke-linecap="round"/>';
    }
  }
  function arm(a, kant, stemming) {
    // kant: -1 links, 1 rechts. Eindpunt van de hand volgens de stemming.
    var ex, ey, c;
    if (stemming === 'juich' || stemming === 'lach' || stemming === 'verrast') { ex = a[0] + kant * 9; ey = a[1] - 20; }
    else if (stemming === 'boos') { ex = a[0] + kant * 4; ey = a[1] + 9; }
    else if (stemming === 'verliefd') { ex = a[0] - kant * 4; ey = a[1] + 6; }
    else if (stemming === 'verdrietig' || stemming === 'slaperig') { ex = a[0] + kant * 3; ey = a[1] + 14; }
    else if (stemming === 'duizelig') { ex = a[0] + kant * 13; ey = a[1] + (kant < 0 ? -6 : 8); }
    else if (stemming === 'bang') { ex = a[0] + kant * 13; ey = a[1] - 12; }
    else if (stemming === 'kapot') { ex = a[0] + kant * 10; ey = a[1] + 8; }
    else { ex = a[0] + kant * 7; ey = a[1] + 13; }
    c = (a[0] + ex) / 2 + kant * 3;
    return '<g class="fig-arm fig-arm-' + (kant < 0 ? 'l' : 'r') + '" style="transform-origin:' + a[0] + 'px ' + a[1] + 'px">' +
      '<path d="M' + a[0] + ' ' + a[1] + ' Q' + c + ' ' + ((a[1] + ey) / 2) + ' ' + ex + ' ' + ey + '" fill="none" stroke="' + INKT + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="' + ex + '" cy="' + ey + '" r="2.4" fill="' + INKT + '"/></g>';
  }
  function benen(b) {
    return '<g class="fig-benen">' + b.map(function (p, i) {
      var vx = p[0] + (i ? 2 : -2);
      return '<g class="fig-been fig-been-' + i + '" style="transform-origin:' + p[0] + 'px ' + p[1] + 'px">' +
        '<path d="M' + p[0] + ' ' + p[1] + ' L' + vx + ' 76" stroke="' + INKT + '" stroke-width="2.4" stroke-linecap="round"/>' +
        '<ellipse cx="' + (vx + (i ? 2 : -2)) + '" cy="77" rx="4" ry="2.2" fill="' + INKT + '"/></g>';
    }).join('') + '</g>';
  }
  function figuur(naam, stemming, opties) {
    var f = FIG[naam] || FIG.balk; stemming = stemming || 'blij'; opties = opties || {};
    var lijf = f.lijf.replace(/fill="K"/g, 'fill="' + f.kleur + '" class="fig-vorm"').replace(/fill="K2"/g, 'fill="' + f.donker + '" class="fig-vorm"');
    var barst = stemming === 'kapot' ? '<path d="M34 16 l-4 9 l5 4 l-6 10" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>' : '';
    return maak(
      '<svg class="fig fig-' + naam + ' fig-' + stemming + (opties.klasse ? ' ' + opties.klasse : '') + '" xmlns="' + NS + '" viewBox="0 0 60 80" aria-hidden="true">' + effect(stemming) +
      '<ellipse class="fig-schaduw" cx="30" cy="78.5" rx="16" ry="2.4" fill="#000" opacity=".18"/>' +
      '<g class="fig-hupje">' + benen(f.been) + arm(f.arm[0], -1, stemming) + arm(f.arm[1], 1, stemming) +
      '<g class="fig-lijf">' + lijf + barst + oog(f.ogen[0][0], f.ogen[0][1], stemming, 0) + oog(f.ogen[1][0], f.ogen[1][1], stemming, 1) + mond(f.mond[0], f.mond[1], stemming) + '</g>' +
      '</g></svg>');
  }

  // Visueel effect boven het hoofd bij een emotie (hartjes, stoom, tranen, Zzz, sterretjes, haha, uitroepteken)
  function effect(stemming) {
    switch (stemming) {
      case 'verliefd': return '<g class="eff eff-hart">' + [[14, 6, 1], [44, 2, .8], [30, -4, 1.2]].map(function (h, i) {
        return '<path style="--i:' + i + '" d="M' + h[0] + ' ' + h[1] + ' l-4 -4 a2.3 2.3 0 0 1 4 -2.6 a2.3 2.3 0 0 1 4 2.6 z" fill="#ff4f7b" transform="scale(' + h[2] + ')" transform-origin="' + h[0] + ' ' + h[1] + '"/>'; }).join('') + '</g>';
      case 'boos': return '<g class="eff eff-stoom" fill="#e9eef3">' + [[10, 8], [50, 8]].map(function (p, i) {
        return '<g style="--i:' + i + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="4"/><circle cx="' + (p[0] + (i ? 3 : -3)) + '" cy="' + (p[1] - 5) + '" r="3"/><circle cx="' + (p[0] + (i ? 5 : -5)) + '" cy="' + (p[1] - 10) + '" r="2"/></g>'; }).join('') + '</g>';
      case 'verdrietig': return '<g class="eff eff-traan" fill="#4fb3ff">' + [[22, 42], [38, 42]].map(function (p, i) {
        return '<path style="--i:' + i + '" d="M' + p[0] + ' ' + p[1] + ' q-2.5 4 0 5.5 q2.5 -1.5 0 -5.5 z"/>'; }).join('') + '</g>';
      case 'slaperig': return '<g class="eff eff-zzz" fill="#ffffff" font-weight="900" font-family="system-ui,sans-serif" stroke="' + INKT + '" stroke-width=".6">' +
        '<text style="--i:0" x="40" y="10" font-size="9">Z</text><text style="--i:1" x="47" y="2" font-size="7">z</text><text style="--i:2" x="52" y="-5" font-size="5.5">z</text></g>';
      case 'duizelig': return '<g class="eff eff-sterren" style="transform-origin:30px 6px">' + [0, 120, 240].map(function (h) {
        var x = 30 + 14 * Math.cos(h * Math.PI / 180), y = 6 + 4 * Math.sin(h * Math.PI / 180);
        return '<path d="M' + x + ' ' + (y - 4) + ' l1.2 2.8 3 .3 -2.3 2 .7 3 -2.6 -1.6 -2.6 1.6 .7 -3 -2.3 -2 3 -.3 z" fill="#ffd23f" stroke="' + INKT + '" stroke-width=".5"/>'; }).join('') + '</g>';
      case 'lach': return '<g class="eff eff-haha" fill="#ffffff" font-weight="900" font-family="system-ui,sans-serif" stroke="' + INKT + '" stroke-width=".6" font-size="8">' +
        '<text style="--i:0" x="-6" y="14">HA</text><text style="--i:1" x="46" y="8">HA</text></g>';
      case 'verrast': return '<g class="eff eff-uitroep"><path d="M27 -10 h6 l-1 12 h-4 z" fill="#ffd23f" stroke="' + INKT + '" stroke-width="1"/><circle cx="30" cy="6" r="2.4" fill="#ffd23f" stroke="' + INKT + '" stroke-width="1"/></g>';
      case 'juich': return '';
      default: return '';
    }
  }
  var EMOTIES = ['verliefd', 'boos', 'verdrietig', 'slaperig', 'duizelig', 'lach', 'verrast', 'juich', 'bang'];

  // Feesthoedje (oudejaar en nieuwjaar), bovenop het hoofd van een figuurtje (viewBox 0 0 60 80)
  var HOED_Y = { balk: 14, bout: 14, pyloon: 6, kegel: 7, beton: 14, kabel: 15 };
  function feesthoed(naam) {
    var y = HOED_Y[naam] != null ? HOED_Y[naam] : 6;
    return '<g class="feesthoed"><path d="M21 ' + y + ' L30 ' + (y - 20) + ' L39 ' + y + ' Z" fill="#ff4f7b"/>' +
      '<path d="M24.5 ' + (y - 7) + ' L35.5 ' + (y - 7) + ' M27.3 ' + (y - 14) + ' L32.7 ' + (y - 14) + '" stroke="#ffd23f" stroke-width="2.4"/>' +
      '<circle cx="30" cy="' + (y - 21) + '" r="3" fill="#ffd23f"/><path d="M20 ' + y + ' H40" stroke="#c93a63" stroke-width="2" stroke-linecap="round"/></g>';
  }

  /* ---------- Reddende engel met harp ---------- */
  function engel() {
    return maak('<svg class="engel" xmlns="' + NS + '" viewBox="0 0 120 150" aria-hidden="true">' +
      '<g class="engel-vleugel engel-vleugel-l" style="transform-origin:52px 70px"><path d="M52 70 Q18 40 6 66 Q20 66 14 80 Q28 76 26 92 Q40 82 52 84 Z" fill="#ffffff" stroke="#bfe3fb" stroke-width="2"/></g>' +
      '<g class="engel-vleugel engel-vleugel-r" style="transform-origin:68px 70px"><path d="M68 70 Q102 40 114 66 Q100 66 106 80 Q92 76 94 92 Q80 82 68 84 Z" fill="#ffffff" stroke="#bfe3fb" stroke-width="2"/></g>' +
      '<path d="M44 64 L76 64 L88 128 Q60 136 32 128 Z" fill="#e8f6ff"/><path d="M45 92 H75" stroke="#ffd23f" stroke-width="4"/>' +
      '<circle cx="60" cy="46" r="16" fill="#ffe0bd"/>' +
      '<path d="M53 46 q3 -3 6 0 M61 46 q3 -3 6 0" fill="none" stroke="' + INKT + '" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M54 53 q6 5 12 0" fill="none" stroke="' + INKT + '" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="50" cy="52" r="2.6" fill="#ff9fb3" opacity=".8"/><circle cx="70" cy="52" r="2.6" fill="#ff9fb3" opacity=".8"/>' +
      '<path d="M44 40 Q60 22 76 40 Q70 30 60 30 Q50 30 44 40 Z" fill="#ffd56b"/>' +
      '<ellipse class="engel-halo" cx="60" cy="22" rx="15" ry="4.5" fill="none" stroke="#ffd23f" stroke-width="3.5"/>' +
      '<g class="engel-harp"><path d="M70 74 Q96 70 92 104 L76 112 Q78 92 70 74 Z" fill="none" stroke="#e0a400" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<g stroke="#fff3c4" stroke-width="1.2"><line x1="74" y1="80" x2="77" y2="108"/><line x1="79" y1="77" x2="81" y2="106"/><line x1="84" y1="76" x2="85" y2="104"/><line x1="89" y1="78" x2="89" y2="102"/></g></g>' +
      '<circle cx="74" cy="92" r="4" fill="#ffe0bd"/><circle cx="46" cy="88" r="4" fill="#ffe0bd"/>' +
      '</svg>');
  }

  /* ---------- Kleine vliegtuigjes (startscherm), neus naar rechts ---------- */
  var VLIEGTUIGEN = {
    propeller: '<svg class="vliegtuig" xmlns="' + NS + '" viewBox="0 0 60 26"><path d="M8 13 Q8 9 14 9 H44 Q52 9 54 13 Q52 17 44 17 H14 Q8 17 8 13 Z" fill="#ef4b3f"/><path d="M24 13 L34 2 H38 L34 13 Z" fill="#c8362c"/><path d="M24 13 L34 24 H38 L34 13 Z" fill="#c8362c"/><path d="M6 13 L2 5 H7 L12 11 Z" fill="#c8362c"/><circle cx="46" cy="12" r="2" fill="#bfe8ff"/><rect class="prop" x="54" y="5" width="2.2" height="16" rx="1" fill="#4a5163"/></svg>',
    lijnvliegtuig: '<svg class="vliegtuig" xmlns="' + NS + '" viewBox="0 0 80 26"><path d="M6 13 Q6 9 12 9 H66 Q76 10 78 13 Q76 16 66 17 H12 Q6 17 6 13 Z" fill="#ffffff"/><path d="M6 13 L2 2 H9 L18 10 Z" fill="#2f80ed"/><path d="M34 14 L46 24 H52 L46 14 Z" fill="#c9d0db"/><path d="M34 12 L46 4 H50 L44 12 Z" fill="#dfe4ea"/><g fill="#7fb8e8">' +
      [22, 28, 34, 40, 46, 52, 58].map(function (x) { return '<rect x="' + x + '" y="11" width="3" height="2.4" rx="1"/>'; }).join('') + '</g><path d="M68 11 Q74 11 76 13 H68 Z" fill="#7fb8e8"/><rect x="6" y="15" width="60" height="2" fill="#2f80ed"/></svg>',
    zakenjet: '<svg class="vliegtuig" xmlns="' + NS + '" viewBox="0 0 64 22"><path d="M8 11 Q8 8 13 8 H50 Q60 9 62 11 Q60 13 50 14 H13 Q8 14 8 11 Z" fill="#f4f4f6"/><path d="M8 11 L3 2 H8 L16 9 Z" fill="#4a5163"/><path d="M28 12 L38 20 H43 L37 12 Z" fill="#9aa3b2"/><ellipse cx="18" cy="8" rx="6" ry="2.6" fill="#9aa3b2"/><path d="M52 9.5 Q58 10 60 11 H52 Z" fill="#7fb8e8"/><path d="M8 13 H50" stroke="#ffc21a" stroke-width="1.6"/></svg>',
    dubbeldekker: '<svg class="vliegtuig" xmlns="' + NS + '" viewBox="0 0 56 30"><rect x="18" y="4" width="20" height="3" rx="1.5" fill="#ffc21a"/><rect x="16" y="20" width="24" height="3" rx="1.5" fill="#ffc21a"/><path d="M24 7 L22 20 M32 7 L34 20" stroke="#6b4423" stroke-width="1.4"/><path d="M8 15 Q8 11 14 11 H40 Q46 11 48 15 Q46 18 40 18 H14 Q8 18 8 15 Z" fill="#3fbf5a"/><path d="M8 15 L3 8 H8 L13 13 Z" fill="#2c9a44"/><circle cx="30" cy="11" r="2.4" fill="#4a5163"/><rect class="prop" x="48" y="7" width="2.2" height="16" rx="1" fill="#4a5163"/></svg>'
  };
  function vliegtuig(soort) { return maak(VLIEGTUIGEN[soort] || VLIEGTUIGEN.propeller); }

  /* ---------- Auto's (vlak, zonder omlijning) ---------- */
  var KLEUREN = ['#ef4b3f', '#ffffff', '#2f80ed', '#ffc21a', '#3fbf5a', '#9b6bff', '#ff7a1a'];
  function auto(kleur, type) {
    if (type === 'vracht') {
      return '<g><rect x="0" y="-20" width="42" height="15" rx="2" fill="#f4f4f6"/>' +
        '<path d="M43 -5 V-15 Q43 -17 45 -17 H51 L56 -11 V-5 Z" fill="' + kleur + '"/><path d="M50 -15.5 L54.5 -11 H50 Z" fill="#bfe8ff"/>' +
        '<circle cx="8" cy="-3.5" r="3.4" fill="' + INKT + '"/><circle cx="34" cy="-3.5" r="3.4" fill="' + INKT + '"/><circle cx="50" cy="-3.5" r="3.4" fill="' + INKT + '"/></g>';
    }
    return '<g transform="translate(36,0) scale(-1,1)">' +
      '<path d="M1 -5 Q1 -10 5 -10 L10 -10 L14 -15 Q15 -16 17 -16 H25 Q27 -16 28 -15 L31 -10 H33 Q35 -10 35 -7 V-5 Z" fill="' + kleur + '"/>' +
      '<path d="M15 -14.5 H20.5 V-10.5 H11.5 Z M22 -14.5 H25.5 Q26.5 -14.5 27 -13.5 L29 -10.5 H22 Z" fill="#bfe8ff"/>' +
      '<circle cx="9" cy="-4" r="3.3" fill="' + INKT + '"/><circle cx="28" cy="-4" r="3.3" fill="' + INKT + '"/></g>';
  }

  /* ---------- Brugtypes uit de cursus (vlakke cartoonstijl, realistische verhoudingen) ----------
   * Spel.decor.brug(type, opties)  type: 'tui' | 'hang' | 'boog' | 'boogboven' | 'vakwerk' | 'balk' | 'koker' | 'ophaal'
   *   opties.autos: rijdende auto's (startscherm);  opties.instort: onderdelen krijgen een instortanimatie (eindscherm)
   * Elk onderdeel dat apart kan bewegen zit in een eigen groep (b-dek-l, b-boog-r, b-kabel ...) met een draaipunt. */
  var BRUGTYPES = {
    tui: 'Tuibrug', hang: 'Hangbrug', boog: 'Boogbrug', boogboven: 'Boogbrug met hangend dek',
    vakwerk: 'Vakwerkbrug', balk: 'Betonnen balkbrug', koker: 'Kokerliggerbrug', ophaal: 'Ophaalbrug'
  };
  var GRIJS = '#4a5163';
  function grp(cls, inner, ox, oy) {
    return '<g class="' + cls + '"' + (ox != null ? ' style="transform-origin:' + ox + 'px ' + oy + 'px"' : '') + '>' + inner + '</g>';
  }
  function landschap() {
    return '<path d="M-700 200 Q-500 170 -300 196 T0 206 V240 H-700Z M800 176 Q1000 160 1200 192 T1500 200 V240 H800Z" fill="#7fd6a4"/>' +
      '<path d="M0 206 Q100 160 200 196 T420 186 T620 194 T800 176 V240 H0Z" fill="#7fd6a4"/>' +
      '<rect x="-700" y="222" width="2200" height="18" fill="#5cc48a"/>' +
      '<rect x="-700" y="232" width="2200" height="68" fill="#2a9fd8"/>' +
      '<path d="M0 220 Q160 196 320 214 T640 208 T800 214 V240 H0Z" fill="#5cc48a"/>' +
      '<rect x="0" y="232" width="800" height="68" fill="#2a9fd8"/>' +
      '<g class="decor-golven" stroke="#ffffff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round">' +
      '<path d="M40 252 h28 M150 266 h40 M300 256 h22 M430 274 h34 M600 254 h26 M700 270 h38 M90 288 h30 M520 290 h28"/></g>';
  }
  function aanloop(dek) {   // aanloopdek en oever buiten het beeld, zodat de brug nergens 'ophoudt'
    return '<rect x="-700" y="' + (dek + 8) + '" width="700" height="' + (240 - dek - 8) + '" fill="#8a94a6"/><rect x="800" y="' + (dek + 8) + '" width="700" height="' + (240 - dek - 8) + '" fill="#8a94a6"/>' +
      '<rect x="-700" y="' + dek + '" width="700" height="4" fill="' + GRIJS + '"/><rect x="-700" y="' + (dek + 4) + '" width="700" height="4" fill="#6b7487"/>' +
      '<rect x="800" y="' + dek + '" width="700" height="4" fill="' + GRIJS + '"/><rect x="800" y="' + (dek + 4) + '" width="700" height="4" fill="#6b7487"/>';
  }
  function oevers(dek) {
    return '<path d="M0 ' + (dek + 8) + ' H64 L96 240 H0Z" fill="#8a94a6"/><path d="M800 ' + (dek + 8) + ' H736 L704 240 H800Z" fill="#8a94a6"/>' +
      '<path d="M0 ' + (dek + 8) + ' H64 L68 ' + (dek + 22) + ' H0Z" fill="#6b7487"/><path d="M800 ' + (dek + 8) + ' H736 L732 ' + (dek + 22) + ' H800Z" fill="#6b7487"/>';
  }
  function dekband(x0, x1, dek, kleur, dikte) {
    return '<rect x="' + x0 + '" y="' + dek + '" width="' + (x1 - x0) + '" height="4" fill="' + GRIJS + '"/>' +
      '<rect x="' + x0 + '" y="' + (dek + 4) + '" width="' + (x1 - x0) + '" height="' + (dikte || 9) + '" fill="' + (kleur || '#ef4b3f') + '"/>';
  }
  function leuning(x0, x1, dek) {
    var d = '';
    for (var x = x0; x <= x1; x += 12) d += 'M' + x + ' ' + (dek - 7) + ' V' + dek + ' ';
    return '<path d="' + d + '" stroke="#ffffff" stroke-width="1.4"/><line x1="' + x0 + '" y1="' + (dek - 7) + '" x2="' + x1 + '" y2="' + (dek - 7) + '" stroke="#ffffff" stroke-width="2"/>';
  }
  function pijler(x, top, b, kleur) {
    return '<rect x="' + (x - b / 2) + '" y="' + top + '" width="' + b + '" height="' + (246 - top) + '" fill="' + (kleur || '#c9d0db') + '"/>' +
      '<rect x="' + x + '" y="' + top + '" width="' + (b / 2) + '" height="' + (246 - top) + '" fill="#000" opacity=".1"/>';
  }
  function q(p0, c, p2, t) { var u = 1 - t; return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p2[1]]; }
  function lijn(a, b, kleur, w) { return '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="' + kleur + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }

  // Straatlantaarn op het dek (cartoon: paal, arm en lichtgevende kop)
  var LICHTEN = null;   // [x, y, soort] van alles wat 's avonds en 's nachts brandt; gevuld tijdens brug()
  function licht(x, y, soort) { if (LICHTEN) LICHTEN.push([x, y, soort]); }
  function lantaarn(x, dek, kant) {
    var k = kant || 1;
    licht(x + 7 * k, dek - 25, 'lamp');
    return '<path d="M' + x + ' ' + (dek - 7) + ' V' + (dek - 24) + ' q0 -3 ' + (3 * k) + ' -3 h' + (4 * k) + '" fill="none" stroke="#5d6678" stroke-width="1.6" stroke-linecap="round"/>' +
      '<ellipse cx="' + (x + 7 * k) + '" cy="' + (dek - 26.2) + '" rx="3.4" ry="1.6" fill="#5d6678"/><ellipse cx="' + (x + 7 * k) + '" cy="' + (dek - 25) + '" rx="2.6" ry="1.1" fill="#fff3b0"/>';
  }
  // Lantaarns op een vast raster (om de LAMP_STAP, ook op de aanloopwegen), zodat ze over de hele weg gelijk verdeeld staan
  var LAMP_STAP = 80;
  function lantaarns(x0, x1, dek, stap, behalve) {
    var z = '', k0 = Math.ceil((x0 - 40) / LAMP_STAP);
    for (var k = k0, x = 40 + k * LAMP_STAP; x <= x1; k++, x += LAMP_STAP) {
      if (!behalve || behalve.every(function (b) { return Math.abs(x - b) > 20; })) z += lantaarn(x, dek, k % 2 ? 1 : -1);
    }
    return z;
  }
  // Funderingsblok met stootrand in het water
  function sokkel(x, b) {
    return '<rect x="' + (x - b / 2) + '" y="236" width="' + b + '" height="14" rx="4" fill="#8a94a6"/><rect x="' + (x - b / 2) + '" y="236" width="' + b + '" height="3" rx="1.5" fill="#a9b2c1"/>';
  }

  var TYPES = {
    tui: function () {
      // Tuibrug: slanke naaldpylonen (hoogte boven het dek ≈ 0,3 × hoofdoverspanning, met spits), semi-waaier van 12 tuien per kant
      // die elkaar nooit kruisen, stalen kokerdek met lantaarns.
      var dek = 186, top = 96, spits = 70, s = { dek: dek, achter: '', steun: '', dek_: '' };
      [245, 555].forEach(function (px, k) {
        var kab = '', n = 12, binnen = k ? -1 : 1;
        for (var i = 0; i < n; i++) {
          var ay = top + 4 + (n - 1 - i) * 3.6;
          var dm = 16 + i * (136 / (n - 1)), dz = 14 + i * (112 / (n - 1));
          kab += lijn([px, ay], [px + binnen * dm, dek], '#ffffff', 1.3) + lijn([px, ay], [px - binnen * dz, dek], '#ffffff', 1.3);
        }
        s.achter += grp('b-kabel b-kabel-' + (k ? 'r' : 'l'), kab);
        s.steun += grp('b-pyloon b-pyloon-' + (k ? 'r' : 'l'),
          '<path d="M' + (px - 11) + ' 238 L' + (px - 8) + ' ' + (dek + 12) + ' L' + (px - 6) + ' ' + top + ' L' + (px - 1.6) + ' ' + spits + ' H' + (px + 1.6) + ' L' + (px + 6) + ' ' + top + ' L' + (px + 8) + ' ' + (dek + 12) + ' L' + (px + 11) + ' 238 Z" fill="#f2f4f8"/>' +
          '<path d="M' + px + ' 238 V' + spits + ' H' + (px + 1.6) + ' L' + (px + 6) + ' ' + top + ' L' + (px + 8) + ' ' + (dek + 12) + ' L' + (px + 11) + ' 238 Z" fill="#d3d9e3"/>' +
          '<rect x="' + (px - 5.5) + '" y="' + (top + 2) + '" width="11" height="44" rx="2" fill="#c3cad6"/>' +                       // verankeringszone van de tuien
          '<rect x="' + (px - 18) + '" y="' + (dek + 6) + '" width="36" height="6" rx="1" fill="#b3bbc7"/>' +
          (licht(px, spits - 2, 'baken'), '') + '<circle class="decor-baken" cx="' + px + '" cy="' + (spits - 2) + '" r="2.6" fill="#ef4b3f"/><circle class="decor-baken" cx="' + px + '" cy="' + (top + 20) + '" r="1.8" fill="#ef4b3f"/>' + sokkel(px, 50), px, 246);
      });
      s.steun += pijler(117, dek + 12, 16) + pijler(683, dek + 12, 16) + pijler(172, dek + 12, 10) + pijler(628, dek + 12, 10);
      function dekdeel(x0, x1) {
        return '<rect x="' + x0 + '" y="' + dek + '" width="' + (x1 - x0) + '" height="4" fill="' + GRIJS + '"/>' +
          '<rect x="' + x0 + '" y="' + (dek + 4) + '" width="' + (x1 - x0) + '" height="7" fill="#eef1f6"/>' +
          '<rect x="' + x0 + '" y="' + (dek + 6) + '" width="' + (x1 - x0) + '" height="1.6" fill="#2f80ed"/>' +
          '<rect x="' + x0 + '" y="' + (dek + 11) + '" width="' + (x1 - x0) + '" height="3" fill="#a9b2c1"/>';
      }
      s.dek_ = grp('b-dek b-dek-l', dekdeel(0, 400) + leuning(0, 400, dek) + lantaarns(20, 399, dek, 46, [245]), 245, dek) +
        grp('b-dek b-dek-r', dekdeel(400, 800) + leuning(400, 800, dek) + lantaarns(434, 800, dek, 46, [555]), 555, dek);
      return s;
    },
    hang: function () {
      // Hangbrug in art-deco-stijl: getrapte torens met verticale groeven en luchtvaartlichten, hoofdkabel met een (voor het cartoon-effect overdreven) pijl ≈ 1/5 van de overspanning,
      // opgehangen zijoverspanningen, massieve verankeringsblokken, oranje stalen verstijvingsligger met lantaarns, hoog boven het water voor de scheepvaart.
      var dek = 150, s = { dek: dek, achter: '', steun: '', dek_: '' };
      var ROOD = '#e2482f', SCHADUW = '#bb3a25', DONKER = '#93301f';
      var TL = [245, 80], TR = [555, 80], C = [400, 208], AL = [56, dek - 6], AR = [744, dek - 6], CL = [160, dek - 8], CR = [640, dek - 8];
      var pad = 'M' + AL[0] + ' ' + AL[1] + ' Q' + CL[0] + ' ' + CL[1] + ' ' + TL[0] + ' ' + TL[1] + ' Q' + C[0] + ' ' + C[1] + ' ' + TR[0] + ' ' + TR[1] + ' Q' + CR[0] + ' ' + CR[1] + ' ' + AR[0] + ' ' + AR[1];
      function hangers(p0, c, p2, x0, x1, stap) {
        var h = '';
        for (var t = 0; t <= 1.0001; t += 0.004) {
          var p = q(p0, c, p2, t);
          if (p[0] >= x0 && p[0] <= x1 && Math.abs((p[0] - x0) % stap) < 2.2 && p[1] < dek - 3) { h += lijn(p, [p[0], dek], SCHADUW, 1); x0 = p[0] + stap - 2.2; }
        }
        return h;
      }
      var kab = hangers(TL, C, TR, 254, 546, 9) + hangers(AL, CL, TL, 74, 236, 9) + hangers(TR, CR, AR, 564, 726, 9) +
        '<path d="' + pad + '" fill="none" stroke="' + ROOD + '" stroke-width="4.5"/><path d="' + pad + '" fill="none" stroke="#ff8a6e" stroke-width="1.2" transform="translate(0,-1.2)"/>';
      s.achter = grp('b-kabel', kab);
      [245, 555].forEach(function (px, k) {
        var trap = [[237, dek + 26, 22], [dek + 26, dek - 22, 18], [dek - 22, 96, 15], [96, 76, 12]], z = '';
        trap.forEach(function (t) {
          z += '<rect x="' + (px - t[2] / 2) + '" y="' + t[1] + '" width="' + t[2] + '" height="' + (t[0] - t[1]) + '" fill="' + ROOD + '"/>' +
            '<rect x="' + px + '" y="' + t[1] + '" width="' + (t[2] / 2) + '" height="' + (t[0] - t[1]) + '" fill="' + SCHADUW + '"/>' +
            '<rect x="' + (px - t[2] / 2 - 1) + '" y="' + t[1] + '" width="' + (t[2] + 2) + '" height="2.4" fill="' + DONKER + '"/>';
        });
        z += '<path d="M' + (px - 4) + ' ' + (dek - 4) + ' V98 M' + (px - 7) + ' ' + (dek - 4) + ' V' + (dek - 24) + '" stroke="#ff8a6e" stroke-width="1" opacity=".8"/>' +   // art-deco-groeven
          '<rect x="' + (px - 9) + '" y="' + (dek - 30) + '" width="18" height="3" fill="' + DONKER + '"/><rect x="' + (px - 8) + '" y="' + (dek - 60) + '" width="16" height="3" fill="' + DONKER + '"/>' +
          '<rect x="' + (px - 7) + '" y="72" width="14" height="5" rx="2" fill="' + DONKER + '"/>' +                                   // zadel
          '<circle class="decor-baken" cx="' + px + '" cy="69" r="2.6" fill="#ef4b3f"/>' + sokkel(px, 52);
        licht(px, 69, 'baken');
        s.steun += grp('b-toren b-toren-' + (k ? 'r' : 'l'), z, px, 248);
      });
      // verankeringsblokken bovenop de landhoofden: daar verdwijnen de hoofdkabels in de grond
      s.steun += '<path d="M22 ' + (dek + 8) + ' V' + (dek - 12) + ' L34 ' + (dek - 16) + ' H62 V' + (dek + 8) + ' Z" fill="#c9ced8"/><path d="M48 ' + (dek + 8) + ' V' + (dek - 16) + ' H62 V' + (dek + 8) + ' Z" fill="#000" opacity=".08"/>' +
        '<path d="M778 ' + (dek + 8) + ' V' + (dek - 12) + ' L766 ' + (dek - 16) + ' H738 V' + (dek + 8) + ' Z" fill="#c9ced8"/><path d="M752 ' + (dek + 8) + ' V' + (dek - 16) + ' H738 V' + (dek + 8) + ' Z" fill="#000" opacity=".08"/>';
      function vakwerkband(x0, x1) {
        var o = dek + 7, u = dek + 20, stijl = '', diag = '';
        for (var x = x0, i = 0; x < x1; x += 11, i++) {
          stijl += 'M' + x + ' ' + o + ' V' + u + ' ';
          diag += i % 2 ? 'M' + x + ' ' + o + ' L' + (x + 11) + ' ' + u + ' ' : 'M' + x + ' ' + u + ' L' + (x + 11) + ' ' + o + ' ';
        }
        return '<rect x="' + x0 + '" y="' + dek + '" width="' + (x1 - x0) + '" height="4" fill="' + GRIJS + '"/>' +
          '<rect x="' + x0 + '" y="' + (dek + 4) + '" width="' + (x1 - x0) + '" height="3" fill="#c9ced8"/>' +
          '<path d="' + diag + '" fill="none" stroke="' + SCHADUW + '" stroke-width="1.3"/><path d="' + stijl + '" fill="none" stroke="' + ROOD + '" stroke-width="1.5"/>' +
          '<rect x="' + x0 + '" y="' + o + '" width="' + (x1 - x0) + '" height="2" fill="' + ROOD + '"/><rect x="' + x0 + '" y="' + (u - 1) + '" width="' + (x1 - x0) + '" height="2.6" fill="' + DONKER + '"/>';
      }
      s.dek_ = grp('b-dek b-dek-l', vakwerkband(0, 400) + leuning(0, 400, dek) + lantaarns(30, 399, dek, 38, [245]), 245, dek) +
        grp('b-dek b-dek-r', vakwerkband(400, 800) + leuning(400, 800, dek) + lantaarns(420, 800, dek, 38, [555]), 555, dek);
      return s;
    },
    boog: function () {
      var dek = 150, s = { dek: dek, achter: '', steun: '', dek_: '', geenOevers: true };
      var P0 = [175, 238], C = [400, 98], P2 = [625, 238];
      s.steun += '<path d="M0 ' + (dek + 8) + ' H150 Q160 200 182 242 H0Z" fill="#9a8f80"/><path d="M800 ' + (dek + 8) + ' H650 Q640 200 618 242 H800Z" fill="#9a8f80"/>';
      function helft(t0, t1, cls, ox) {
        var d = '', kol = '';
        for (var i = 0; i <= 12; i++) { var p = q(P0, C, P2, t0 + (t1 - t0) * i / 12); d += (i ? ' L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
        for (var x = 200; x < 600; x += 36) {
          var t = (x - 175) / 450; if (t < t0 || t > t1) continue;
          var y = q(P0, C, P2, t)[1]; if (y - dek < 26) continue;
          kol += '<rect x="' + (x - 4) + '" y="' + (dek + 12) + '" width="8" height="' + (y - dek - 14) + '" fill="#d8dce3"/>';
        }
        return grp('b-boog ' + cls, kol + '<path d="' + d + '" fill="none" stroke="#c9ced8" stroke-width="18" stroke-linejoin="round"/>' +
          '<path d="' + d + '" fill="none" stroke="#e7eaf0" stroke-width="7" stroke-linejoin="round" transform="translate(0,-4)"/>', ox, 238);
      }
      s.steun += helft(0, 0.5, 'b-boog-l', 175) + helft(0.5, 1, 'b-boog-r', 625);
      s.dek_ = grp('b-dek b-dek-l', dekband(0, 400, dek, '#c9ced8', 12) + leuning(0, 400, dek), 150, dek) + grp('b-dek b-dek-r', dekband(400, 800, dek, '#c9ced8', 12) + leuning(400, 800, dek), 650, dek);
      return s;
    },
    boogboven: function () {
      var dek = 196, s = { dek: dek, achter: '', steun: '', dek_: '' };
      var L0 = [130, 212], LC = [400, -56], L2 = [670, 212], U0 = [130, 150], UC = [400, -58], U2 = [670, 150];
      function helft(t0, t1, cls, ox) {
        var z = '', n = 9;
        for (var i = 0; i < n; i++) {
          var ta = t0 + (t1 - t0) * i / n, tb = t0 + (t1 - t0) * (i + 1) / n;
          var la = q(L0, LC, L2, ta), lb = q(L0, LC, L2, tb), ua = q(U0, UC, U2, ta), ub = q(U0, UC, U2, tb);
          z += lijn(la, lb, '#6b7487', 5) + lijn(ua, ub, '#6b7487', 5) + lijn(la, ua, '#8a94a6', 2.4) + lijn(i % 2 ? la : ua, i % 2 ? ub : lb, '#8a94a6', 2.4);
        }
        var u = q(U0, UC, U2, t1), l = q(L0, LC, L2, t1);
        z += lijn(l, u, '#8a94a6', 2.4);
        return grp('b-boog ' + cls, z, ox, 212);
      }
      var hang = '';
      for (var t = 0.08; t < 0.93; t += 0.0625) { var p = q(L0, LC, L2, t); if (p[1] < dek - 6) hang += lijn(p, [p[0], dek], '#8a94a6', 1.6); }
      s.achter = grp('b-hangers', hang);
      s.steun += helft(0, 0.5, 'b-boog-l', 130) + helft(0.5, 1, 'b-boog-r', 670);
      [100, 700].forEach(function (x) {
        s.steun += '<rect x="' + (x - 26) + '" y="112" width="52" height="134" fill="#d9c7a3"/><rect x="' + x + '" y="112" width="26" height="134" fill="#000" opacity=".08"/>' +
          '<rect x="' + (x - 30) + '" y="104" width="60" height="12" fill="#c4b08a"/>';
      });
      s.dek_ = grp('b-dek b-dek-l', dekband(0, 400, dek, '#8a94a6', 9) + leuning(0, 400, dek), 130, dek) + grp('b-dek b-dek-r', dekband(400, 800, dek, '#8a94a6', 9) + leuning(400, 800, dek), 670, dek);
      return s;
    },
    vakwerk: function () {
      // Drie Parker-vakwerkliggers (veelhoekige bovenrand, hoger in het midden) met knoopplaten, schuine eindportalen
      // en opleggingen op natuurstenen pijlers met ijsbrekers.
      var dek = 190, Hr = 24, Hm = 50, S = [60, 286, 514, 740];
      var s = { dek: dek, achter: '', steun: '', dek_: '' };
      var GROEN = '#2f9a72', DONKER = '#1f6e51', PLAAT = '#175640';
      function steenpijler(x) {
        var z = '<path d="M' + (x - 15) + ' ' + (dek + 14) + ' H' + (x + 15) + ' V244 H' + (x - 15) + ' Z" fill="#d9c9a3"/><path d="M' + x + ' ' + (dek + 14) + ' H' + (x + 15) + ' V244 H' + x + ' Z" fill="#c4b289"/>' +
          '<rect x="' + (x - 18) + '" y="' + (dek + 11) + '" width="36" height="5" fill="#bfae86"/>';
        for (var y = dek + 22; y < 244; y += 8) z += '<line x1="' + (x - 15) + '" y1="' + y + '" x2="' + (x + 15) + '" y2="' + y + '" stroke="#b09d74" stroke-width=".8"/>';
        return z + sokkel(x, 40);
      }
      function oplegging(x) { return '<path d="M' + (x - 5) + ' ' + (dek + 13) + ' L' + x + ' ' + (dek + 8) + ' L' + (x + 5) + ' ' + (dek + 13) + ' Z" fill="#4a5163"/>'; }
      s.steun = steenpijler(286) + steenpijler(514) + oplegging(64) + oplegging(280) + oplegging(292) + oplegging(508) + oplegging(520) + oplegging(736);
      function vakwerk(a, b, x0, x1) {
        var n = 8, w = (b - a) / n, o = dek + 8, z = '', knopen = '';
        function hoog(i) { var r = (i * w) / (b - a) * 2 - 1; return dek - (Hr + (Hm - Hr) * (1 - r * r)); }   // parabolische bovenrand
        function in_(p, r) { return Math.min(p[0], r[0]) >= x0 - 0.1 && Math.max(p[0], r[0]) <= x1 + 0.1; }
        function m(p, r, k, d) { if (in_(p, r)) z += lijn(p, r, k, d); }
        function knoop(p) { if (p[0] >= x0 - 0.1 && p[0] <= x1 + 0.1) knopen += '<rect x="' + (p[0] - 3) + '" y="' + (p[1] - 3) + '" width="6" height="6" rx="1" fill="' + PLAAT + '"/>'; }
        for (var i = 1; i < n; i++) m([a + i * w, o], [a + i * w, hoog(i)], GROEN, 2.4);                                      // stijlen
        for (i = 1; i < n - 1; i++) {                                                                                         // diagonalen (Pratt)
          if (i < n / 2) m([a + i * w, hoog(i)], [a + (i + 1) * w, o], GROEN, 2.2); else m([a + (i + 1) * w, hoog(i + 1)], [a + i * w, o], GROEN, 2.2);
        }
        for (i = 0; i < n; i++) m([a + i * w, o], [a + (i + 1) * w, o], DONKER, 4.5);                                        // onderrand
        for (i = 1; i < n - 1; i++) m([a + i * w, hoog(i)], [a + (i + 1) * w, hoog(i + 1)], DONKER, 5);                      // bovenrand
        m([a, o], [a + w, hoog(1)], DONKER, 5.5); m([b, o], [b - w, hoog(n - 1)], DONKER, 5.5);                              // eindportalen
        for (i = 1; i < n; i++) { knoop([a + i * w, hoog(i)]); knoop([a + i * w, o]); }
        return z + knopen;
      }
      function rijvloer(x0, x1) { return '<rect x="' + x0 + '" y="' + dek + '" width="' + (x1 - x0) + '" height="4" fill="' + GRIJS + '"/><rect x="' + x0 + '" y="' + (dek + 4) + '" width="' + (x1 - x0) + '" height="5" fill="#9aa3b2"/>'; }
      s.dek_ += grp('b-span b-span-1', rijvloer(0, 284) + vakwerk(S[0], S[1] - 6, 0, 284) + leuning(0, 284, dek), 286, dek);
      s.dek_ += grp('b-span b-span-2l', rijvloer(288, 400) + vakwerk(S[1] + 6, S[2] - 6, 288, 400) + leuning(288, 400, dek), 288, dek);
      s.dek_ += grp('b-span b-span-2r', rijvloer(400, 512) + vakwerk(S[1] + 6, S[2] - 6, 400, 512) + leuning(400, 512, dek), 512, dek);
      s.dek_ += grp('b-span b-span-3', rijvloer(516, 800) + vakwerk(S[2] + 6, S[3], 516, 800) + leuning(516, 800, dek), 514, dek);
      return s;
    },
    balk: function () {
      var dek = 190, s = { dek: dek, achter: '', steun: '', dek_: '' }, P = [160, 320, 480, 640];
      P.forEach(function (x, i) {
        s.steun += grp('b-pijler b-pijler-' + i, pijler(x, dek + 24, 20) + '<rect x="' + (x - 30) + '" y="' + (dek + 16) + '" width="60" height="10" rx="2" fill="#b3bbc7"/>', x, 246);
      });
      var grenzen = [0, 160, 320, 480, 640, 800];
      for (var i = 0; i < 5; i++) {
        var a = grenzen[i], b = grenzen[i + 1];
        s.dek_ += grp('b-ligger b-ligger-' + i, dekband(a + 1, b - 1, dek, '#c9d0db', 12) + '<rect x="' + (a + 1) + '" y="' + (dek + 13) + '" width="' + (b - a - 2) + '" height="3" fill="#9aa3b2"/>' + leuning(a, b, dek) + lantaarns(a + 1, b - 1, dek),
          i < 2 ? a : (i > 2 ? b : a), dek);
      }
      return s;
    },
    koker: function () {
      // Hoge viaductbrug: voorgespannen kokerligger in vrije uitbouw (L/17 boven de pijlers, L/40 in het midden),
      // overstekende dekplaat met schaduw, ranke taps toelopende dubbele pijlerwanden, lantaarns.
      var dek = 158, s = { dek: dek, achter: '', steun: '', dek_: '' };
      [250, 550].forEach(function (x) {
        s.steun += '<path d="M' + (x - 13) + ' ' + (dek + 22) + ' H' + (x - 5) + ' L' + (x - 4) + ' 238 H' + (x - 16) + ' Z" fill="#dfe3ea"/>' +
          '<path d="M' + (x + 5) + ' ' + (dek + 22) + ' H' + (x + 13) + ' L' + (x + 16) + ' 238 H' + (x + 4) + ' Z" fill="#b8c0cc"/>' +
          '<rect x="' + (x - 15) + '" y="' + (dek + 22) + '" width="30" height="3" fill="#a9b2c1"/>' + sokkel(x, 46);
      });
      [124, 676].forEach(function (x) {
        s.steun += '<path d="M' + (x - 5) + ' ' + (dek + 13) + ' H' + (x + 5) + ' L' + (x + 7) + ' 238 H' + (x - 7) + ' Z" fill="#d3d8e0"/><path d="M' + x + ' ' + (dek + 13) + ' H' + (x + 5) + ' L' + (x + 7) + ' 238 H' + x + ' Z" fill="#b8c0cc"/>';
      });
      function helft(x0, x1, p) {
        var pts = [];
        for (var x = x0; x <= x1; x += 5) { var r = Math.max(0, 1 - Math.abs(x - p) / 150); pts.push([x, dek + 9 + 7 + 14 * r * r]); }
        var d = 'M' + x0 + ' ' + (dek + 9) + ' L' + x1 + ' ' + (dek + 9) + ' ' + pts.slice().reverse().map(function (q) { return 'L' + q[0] + ' ' + q[1].toFixed(1); }).join(' ') + ' Z';
        return '<rect x="' + x0 + '" y="' + dek + '" width="' + (x1 - x0) + '" height="4" fill="' + GRIJS + '"/>' +
          '<rect x="' + x0 + '" y="' + (dek + 4) + '" width="' + (x1 - x0) + '" height="4" fill="#f4f6f9"/>' +                                    // witte randbalk
          '<rect x="' + x0 + '" y="' + (dek + 8) + '" width="' + (x1 - x0) + '" height="2" fill="#8a94a6"/>' +                                    // schaduw onder de overstekende dekplaat
          '<path d="' + d + '" fill="#d3d8e0"/>' +
          '<path d="' + pts.map(function (q, i) { return (i ? 'L' : 'M') + q[0] + ' ' + (q[1] - 1.5).toFixed(1); }).join(' ') + '" fill="none" stroke="#aab2bf" stroke-width="3"/>' +
          leuning(x0, x1, dek);
      }
      s.dek_ = grp('b-dek b-dek-l', helft(0, 400, 250) + lantaarns(26, 399, dek, 50), 250, dek) + grp('b-dek b-dek-r', helft(400, 800, 550) + lantaarns(426, 800, dek, 50), 550, dek);
      return s;
    },
    ophaal: function () {
      // Dubbele basculebrug: stalen kleppen (dieper bij de draaias) met rood-witte waarschuwingsstrepen aan de punt, tegengewicht dat in de kelder
      // zakt, brede basculepijlers met een hoge bedieningstoren en een machinehuis, slagbomen, verkeerslichten en lantaarns.
      var dek = 196, s = { dek: dek, achter: '', steun: '', dek_: '', geenAutos: true };
      s.steun += pijler(150, dek + 12, 14) + pijler(650, dek + 12, 14);
      [[274, 336], [464, 526]].forEach(function (k) {
        s.steun += '<rect x="' + k[0] + '" y="' + (dek + 8) + '" width="' + (k[1] - k[0]) + '" height="' + (240 - dek - 8) + '" fill="#d3d8e0"/>' +
          '<rect x="' + ((k[0] + k[1]) / 2) + '" y="' + (dek + 8) + '" width="' + ((k[1] - k[0]) / 2) + '" height="' + (240 - dek - 8) + '" fill="#000" opacity=".07"/>' +
          '<rect x="' + (k[0] + (k[0] < 400 ? 36 : 4)) + '" y="' + (dek + 12) + '" width="22" height="24" fill="#8a94a6"/>' + sokkel((k[0] + k[1]) / 2, 70);
      });
      // bedieningstoren (links) en machinehuis (rechts): staan vóór het dek op een console die uit de basculepijler steekt
      var D = '#9c5640', B = '#b5654a';
      licht(292, dek - 61.5, 'raam'); licht(501, dek - 13, 'raam-klein'); licht(292, dek - 98, 'baken');
      var toren = '<path d="M272 ' + (dek + 12) + ' H312 V' + (dek + 17) + ' H300 L292 ' + (dek + 30) + ' H286 L282 ' + (dek + 17) + ' H272 Z" fill="#8a94a6"/>' +
        '<rect x="278" y="' + (dek - 52) + '" width="28" height="64" fill="' + B + '"/><rect x="292" y="' + (dek - 52) + '" width="14" height="64" fill="' + D + '"/>' +
        '<g fill="#e9d7c9">' + [0, 1, 2, 3, 4, 5].map(function (r) { return '<rect x="278" y="' + (dek - 46 + r * 10) + '" width="28" height="1"/>'; }).join('') + '</g>' +
        '<rect x="287" y="' + (dek - 4) + '" width="10" height="16" rx="1" fill="#5d3a2c"/>' +
        '<rect x="275" y="' + (dek - 70) + '" width="34" height="18" rx="2" fill="#f4f1ea"/><rect x="278" y="' + (dek - 66) + '" width="28" height="9" fill="#7fc8f0"/>' +
        '<path d="M272 ' + (dek - 70) + ' L292 ' + (dek - 84) + ' L312 ' + (dek - 70) + ' Z" fill="#3d5a80"/>' +
        '<line x1="292" y1="' + (dek - 84) + '" x2="292" y2="' + (dek - 98) + '" stroke="#4a5163" stroke-width="1.4"/><path d="M292 ' + (dek - 98) + ' l12 3 l-12 3 z" fill="#ef4b3f"/>';
      var machinehuis = '<path d="M488 ' + (dek + 12) + ' H526 V' + (dek + 17) + ' H516 L508 ' + (dek + 28) + ' H502 L498 ' + (dek + 17) + ' H488 Z" fill="#8a94a6"/>' +
        '<rect x="493" y="' + (dek - 22) + '" width="28" height="34" fill="' + B + '"/><rect x="507" y="' + (dek - 22) + '" width="14" height="34" fill="' + D + '"/>' +
        '<path d="M490 ' + (dek - 22) + ' L507 ' + (dek - 33) + ' L524 ' + (dek - 22) + ' Z" fill="#3d5a80"/><rect x="497" y="' + (dek - 16) + '" width="8" height="6" fill="#7fc8f0"/>' +
        '<rect x="509" y="' + (dek - 2) + '" width="8" height="14" rx="1" fill="#5d3a2c"/>';
      // slagbomen en verkeerslichten
      [[262, 1], [538, -1]].forEach(function (b) {
        var x = b[0];
        s.steun += '<rect x="' + (x - 1.5) + '" y="' + (dek - 20) + '" width="3" height="20" fill="#4a5163"/><rect x="' + (x - 3) + '" y="' + (dek - 30) + '" width="6" height="11" rx="1.5" fill="#2b3040"/>' +
          '<circle class="decor-baken" cx="' + x + '" cy="' + (dek - 27) + '" r="1.8" fill="#ef4b3f"/><circle class="decor-baken" cx="' + x + '" cy="' + (dek - 22) + '" r="1.8" fill="#ef4b3f" style="animation-delay:.5s"/>' +
          '<rect x="' + (x + (b[1] > 0 ? 3 : -27)) + '" y="' + (dek - 10) + '" width="24" height="2.6" fill="#ffffff"/>' +
          [0, 8, 16].map(function (o) { return '<rect x="' + (x + (b[1] > 0 ? 5 + o : -25 + o)) + '" y="' + (dek - 10) + '" width="4" height="2.6" fill="#ef4b3f"/>'; }).join('');
      });
      // Zeilboot die door de opening op ons af vaart: vooraanzicht (boeg naar de kijker), waterlijn op y = 0.
      // Zeilen gestreken (varen op de motor door de brug); V-vormig kielzog achter de boot, boeggolf, schuim en zachte weerspiegeling.
      var schip = '<path d="M-21 -13 H21 Q20 -3 0 1 Q-20 -3 -21 -13 Z" fill="#ffffff"/>' +
        '<path d="M-20.6 -10 H20.6 Q20.2 -7.6 19.4 -6.6 H-19.4 Q-20.2 -7.6 -20.6 -10 Z" fill="#ef4b3f"/>' +
        '<path d="M-14 -2.4 Q0 2 14 -2.4 Q8 0.6 0 1 Q-8 0.6 -14 -2.4 Z" fill="#2f5f8f"/>' +
        '<path d="M0 -13 V0.8" stroke="#d3d9e3" stroke-width="1.2"/>' +                                                  // boeg
        '<rect x="-21.5" y="-14.5" width="43" height="2" rx="1" fill="#c9ced8"/>' +                                    // reling
        '<rect x="-10" y="-22" width="20" height="8" rx="2" fill="#f4f1ea"/><path d="M-8 -20 H8 V-17 H-8 Z" fill="#7fc8f0"/><path d="M-11 -22 H11 L9 -24 H-9 Z" fill="#c9ced8"/>' +
        // gesloten zeilen: zoals echte zeilboten door een ophaalbrug varen (op de motor): want, zalingen, opgerolde fok en grootzeil onder een huik op de giek
        '<path d="M-19 -14 L-13 -62 M19 -14 L13 -62 M-19 -14 L0 -90 M19 -14 L0 -90" stroke="#9aa3b2" stroke-width=".8" fill="none"/>' +      // want
        '<line x1="0" y1="-22" x2="0" y2="-90" stroke="#4a5163" stroke-width="2.4"/>' +
        '<line x1="-13" y1="-62" x2="13" y2="-62" stroke="#4a5163" stroke-width="1.6"/>' +                                                     // zalingen
        '<path d="M-2.4 -84 Q-4.2 -50 -3 -16 H-0.6 Q-1.4 -50 -0.8 -84 Z" fill="#ffffff"/>' +                                                  // opgerolde fok
        '<path d="M-3.9 -76 l3 -2 M-4.1 -66 l3 -2 M-4.2 -56 l3 -2 M-4.2 -46 l3 -2 M-4 -36 l3 -2 M-3.7 -26 l3 -2" stroke="#ff9f1c" stroke-width="1.4"/>' +
        '<path d="M-7 -30 Q0 -34 7 -30 Q8 -24 0 -23 Q-8 -24 -7 -30 Z" fill="#2f5f8f"/><path d="M-6 -27.5 H6" stroke="#244c73" stroke-width="1"/>' +   // grootzeil onder de huik
        '<circle cx="0" cy="-48" r="1.6" fill="#ffffff"/><circle cx="0" cy="-92" r="1.6" fill="#ef4b3f" class="decor-baken"/>' +                  // stoom- en toplicht
        '<path class="boot-wimpel" d="M0 -88 l11 3 l-11 3 z" fill="#ef4b3f"/>';
      var boot = '<g class="boot-zog" fill="none" stroke="#ffffff" stroke-linecap="round">' +                            // kielzog: V achter de boot (naar de horizon)
        '<path d="M-17 -3 L-64 -15" stroke-width="2.2" opacity=".8"/><path d="M17 -3 L64 -15" stroke-width="2.2" opacity=".8"/>' +
        '<path style="--i:0" d="M-30 -7 q5 -2 10 0" stroke-width="1.6"/><path style="--i:1" d="M20 -7 q5 -2 10 0" stroke-width="1.6"/>' +
        '<path style="--i:2" d="M-48 -12 q5 -2 10 0" stroke-width="1.3"/><path style="--i:3" d="M38 -12 q5 -2 10 0" stroke-width="1.3"/></g>' +
        '<g class="boot-spiegel" opacity=".22" transform="scale(1,-0.75)">' + schip.replace(/ class="[^"]*"/g, '') + '</g>' +
        schip +
        '<g class="boot-schuim" fill="#ffffff"><path d="M-24 -1 Q-12 4 0 2 Q12 4 24 -1 Q14 5 0 4.6 Q-14 5 -24 -1 Z"/>' +       // boeggolf
        '<ellipse cx="-24" cy="-0.5" rx="5" ry="2"/><ellipse cx="24" cy="-0.5" rx="5" ry="2"/></g>';
      s.boot = '<g class="b-boot b-boot-achter">' + boot + '</g>';
      s.bootVoor = '<g class="b-boot b-boot-voor">' + boot + '</g>';
      function vast(x0, x1) { return '<rect x="' + x0 + '" y="' + dek + '" width="' + (x1 - x0) + '" height="4" fill="' + GRIJS + '"/><rect x="' + x0 + '" y="' + (dek + 4) + '" width="' + (x1 - x0) + '" height="8" fill="#d3d8e0"/>'; }
      function klep(x0, x1, as) {
        var l = as === x0, punt = l ? x1 : x0, achter = l ? as - 20 : as, strepen = '';
        for (var i = 0; i < 4; i++) strepen += '<rect x="' + (l ? punt - 4 - i * 4 : punt + i * 4) + '" y="' + (dek + 4) + '" width="2" height="5" fill="' + (i % 2 ? '#ffffff' : '#ef4b3f') + '"/>';
        return '<rect x="' + x0 + '" y="' + dek + '" width="' + (x1 - x0) + '" height="4" fill="' + GRIJS + '"/>' +
          '<path d="M' + as + ' ' + (dek + 4) + ' L' + punt + ' ' + (dek + 4) + ' L' + punt + ' ' + (dek + 9) + ' L' + as + ' ' + (dek + 15) + ' Z" fill="#3f6ea3"/>' +
          '<path d="M' + as + ' ' + (dek + 12) + ' L' + punt + ' ' + (dek + 8) + '" stroke="#2c5482" stroke-width="1.4"/>' + strepen +
          '<rect x="' + achter + '" y="' + (dek + 4) + '" width="20" height="20" fill="#6b7487"/>' +
          '<circle cx="' + as + '" cy="' + (dek + 8) + '" r="3.2" fill="#2b3040"/>' +
          '<circle class="decor-baken" cx="' + punt + '" cy="' + (dek - 8) + '" r="1.6" fill="#ef4b3f"/>';
      }
      s.dek_ = grp('b-dek b-dek-l', vast(0, 336) + leuning(0, 336, dek) + lantaarns(40, 250, dek, 52) + toren, 150, dek) +
        grp('b-dek b-dek-r', vast(464, 800) + leuning(464, 800, dek) + lantaarns(552, 790, dek, 52) + machinehuis, 650, dek) +
        grp('b-klep b-klep-l', klep(336, 399, 336) + leuning(336, 399, dek), 336, dek + 8) +
        grp('b-klep b-klep-r', klep(401, 464, 464) + leuning(401, 464, dek), 464, dek + 8);
      return s;
    }
  };

  var KADERS = { tui: [195, 605], hang: [195, 605], boog: [150, 650], boogboven: [60, 740], vakwerk: [250, 550], koker: [205, 595], ophaal: [240, 560], balk: [140, 660] };
  function brug(type, opties) {
    opties = opties || {};
    if (!TYPES[type]) type = 'tui';
    LICHTEN = [];
    var b = TYPES[type](), dek = b.dek, s = [];
    var aanloopLampen = leuning(-700, 0, dek) + leuning(800, 1500, dek) + lantaarns(-700, -1, dek) + lantaarns(801, 1500, dek);
    var lichten = LICHTEN;
    LICHTEN = null;
    var startscherm = !opties.instort && !opties.uitsnede;
    // Zonder eigen uitsnede (startscherm): kader rond de hele brug, zodat pylonen en torens ook op een smalle gsm volledig in beeld staan;
    // op een breed scherm komt er gewoon meer landschap naast.
    var kader = KADERS[type] || [0, 800];
    var vb = opties.uitsnede || (kader[0] + ' 30 ' + (kader[1] - kader[0]) + ' 270');
    s.push('<svg class="decor-brug brug-' + type + (opties.instort ? ' instort' : '') + '" xmlns="' + NS + '" viewBox="' + vb + '" preserveAspectRatio="' + (opties.passend || 'xMidYMax meet') + '" style="--dek:' + (dek + 1) + 'px" aria-hidden="true">');
    s.push(landschap());
    // sneeuw op de heuvelkammen (december, startscherm), achter de brug
    if (opties.sneeuw && !opties.instort && !opties.uitsnede) s.push('<g fill="none" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M-700 200 Q-500 170 -300 196 T0 206" stroke-width="6"/><path d="M0 206 Q100 160 200 196 T420 186 T620 194 T800 176" stroke-width="6"/><path d="M800 176 Q1000 160 1200 192 T1500 200" stroke-width="6"/>' +
      '<path d="M-700 222 H1500" stroke-width="2" opacity=".7"/></g>');
    // weerspiegeling: direct na het water getekend, zodat pijlers, sokkels, oevers en het dek ze afdekken (enkel zichtbaar op het water)
    if (!opties.instort) s.push('<g class="b-spiegel" opacity=".16" clip-path="url(#water-' + type + ')" transform="matrix(1 0 0 -1 0 466)">' + (b.achter + b.steun + b.dek_).replace(/class="[^"]*"/g, '') + '</g>' +
      '<clipPath id="water-' + type + '"><rect x="-700" y="0" width="2200" height="232"/></clipPath>');
    s.push(aanloop(dek));
    s.push(aanloopLampen);
    if (!b.geenOevers) s.push(oevers(dek));
    s.push(b.achter);
    var autos = opties.autos && !b.geenAutos;
    if (autos) {
      s.push('<g class="decor-rijbaan decor-terug">');
      for (var a = 0; a < 4; a++) s.push('<g class="decor-auto" style="--duur:' + (13 + a * 2.7) + 's; --wacht:-' + (a * 4.1) + 's">' + auto(KLEUREN[(a + 3) % KLEUREN.length], a === 2 ? 'vracht' : '') + '</g>');
      s.push('</g>');
    }
    if (b.boot && opties.autos) s.push(b.boot);
    s.push(b.steun);
    s.push(b.dek_);
    if (b.bootVoor && opties.autos) s.push(b.bootVoor);
    s.push('<rect class="b-dekmarker" x="390" y="' + dek + '" width="20" height="1" fill="none"/>');
    if (autos) {
      s.push('<g class="decor-rijbaan decor-heen">');
      for (var c = 0; c < 5; c++) s.push('<g class="decor-auto" style="--duur:' + (10 + c * 2.3) + 's; --wacht:-' + (c * 3.3) + 's">' + auto(KLEUREN[c % KLEUREN.length], c === 3 ? 'vracht' : '') + '</g>');
      s.push('</g>');
    }
    if (startscherm) {
      // Sneeuw (december): witte kammen op de heuvels en een sneeuwrandje op de leuning (niet op de kleppen van de ophaalbrug)
      if (opties.sneeuw) {
        var leuningSneeuw = type === 'ophaal' ? 'M-700 ' + (dek - 8) + ' H336 M464 ' + (dek - 8) + ' H1500' : 'M-700 ' + (dek - 8) + ' H1500';
        s.push('<path class="b-sneeuw" d="' + leuningSneeuw + '" fill="none" stroke="#ffffff" stroke-linecap="round" stroke-width="2.6"/>');
      }
      // Avond en nacht: een donkere (of warme) laag over het landschap, met de lichten die er bovenuit gloeien
      s.push('<defs><radialGradient id="gloed-' + type + '"><stop offset="0" stop-color="#fff4b8" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd76a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="rood-' + type + '"><stop offset="0" stop-color="#ff6b5b" stop-opacity=".9"/><stop offset="1" stop-color="#ff6b5b" stop-opacity="0"/></radialGradient></defs>');
      s.push('<rect class="b-nacht" x="-700" y="-200" width="2200" height="600"/>');
      s.push('<g class="b-lichten">' + lichten.map(function (l) {
        if (l[2] === 'lamp') return '<circle class="b-gloed" cx="' + l[0] + '" cy="' + (l[1] + 4) + '" r="11" fill="url(#gloed-' + type + ')"/><ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="2.6" ry="1.2" fill="#fff6c8"/>';
        if (l[2] === 'baken') return '<circle class="b-gloed decor-baken" cx="' + l[0] + '" cy="' + l[1] + '" r="7" fill="url(#rood-' + type + ')"/>';
        if (l[2] === 'raam') return '<rect x="' + (l[0] - 14) + '" y="' + (l[1] - 4.5) + '" width="28" height="9" fill="#ffe38a"/><circle class="b-gloed" cx="' + l[0] + '" cy="' + l[1] + '" r="22" fill="url(#gloed-' + type + ')"/>';
        return '<rect x="' + (l[0] - 4) + '" y="' + (l[1] - 3) + '" width="8" height="6" fill="#ffe38a"/><circle class="b-gloed" cx="' + l[0] + '" cy="' + l[1] + '" r="10" fill="url(#gloed-' + type + ')"/>';
      }).join('') + '</g>');
    }
    if (opties.instort) {
      s.push('<g class="b-plons" fill="#ffffff">' + [300, 360, 420, 480, 540].map(function (x, i) {
        return '<circle style="--i:' + i + '" cx="' + x + '" cy="236" r="14"/>';
      }).join('') + '</g>');
    }
    s.push('</svg>');
    return maak(s.join(''));
  }

  /* ---------- Vallende objecten uit de bruggenbouw (verlies van een leven) ---------- */
  var VALLERS = {
    staal: { naam: 'stalen I-ligger', svg: '<svg class="valobject val-staal" xmlns="' + NS + '" viewBox="0 0 200 46" aria-hidden="true">' +
      '<rect x="0" y="0" width="200" height="10" rx="2" fill="#8a94a6"/><rect x="0" y="36" width="200" height="10" rx="2" fill="#8a94a6"/>' +
      '<rect x="0" y="10" width="200" height="26" fill="#6b7487"/>' +
      '<g fill="#c9d0db">' + [20, 60, 100, 140, 180].map(function (x) { return '<circle cx="' + x + '" cy="5" r="2"/><circle cx="' + x + '" cy="41" r="2"/>'; }).join('') + '</g></svg>' },
    beton: { naam: 'betonnen voorgespannen ligger', svg: '<svg class="valobject val-beton" xmlns="' + NS + '" viewBox="0 0 200 52" aria-hidden="true">' +
      '<path d="M0 0 H200 V12 H0Z" fill="#d6dae1"/><rect x="0" y="12" width="200" height="22" fill="#c2c8d1"/><path d="M0 34 H200 V52 H0Z" fill="#aab1bc"/>' +
      '<path d="M40 0 q6 -10 12 0 M148 0 q6 -10 12 0" fill="none" stroke="#6b7487" stroke-width="2.5"/>' +
      '<g fill="#6b7487">' + [6, 14, 22].map(function (x) { return '<circle cx="' + x + '" cy="44" r="1.6"/><circle cx="' + (200 - x) + '" cy="44" r="1.6"/>'; }).join('') + '</g></svg>' },
    koker: { naam: 'stalen kokerligger', svg: '<svg class="valobject val-koker" xmlns="' + NS + '" viewBox="0 0 200 50" aria-hidden="true">' +
      '<rect x="0" y="0" width="200" height="8" fill="#2a6fd0"/><rect x="10" y="8" width="180" height="42" fill="#2f80ed"/>' +
      '<g stroke="#1f63bf" stroke-width="2">' + [30, 60, 90, 120, 150, 180].map(function (x) { return '<line x1="' + x + '" y1="8" x2="' + x + '" y2="50"/>'; }).join('') + '</g></svg>' },
    moot: { naam: 'prefab brugmoot', svg: '<svg class="valobject val-moot" xmlns="' + NS + '" viewBox="0 0 160 70" aria-hidden="true">' +
      '<path d="M0 0 H160 V10 H128 L112 70 H48 L32 10 H0 Z" fill="#c9ced8"/><path d="M50 18 H110 L100 58 H60 Z" fill="#8a94a6"/>' +
      '<rect x="0" y="0" width="160" height="4" fill="#4a5163"/></svg>' }
  };
  function vallend(soort) { var v = VALLERS[soort] || VALLERS.staal; var e = maak(v.svg); e.dataset.naam = v.naam; return e; }

  /* ---------- Kleine brug waarop de levens staan ---------- */
  function podiumBrug() {
    var bogen = '';
    for (var i = 0; i < 4; i++) { var x = 30 + i * 100; bogen += '<path d="M' + x + ' 80 V44 Q' + (x + 40) + ' 26 ' + (x + 80) + ' 44 V80 Z" fill="#2a9fd8"/>'; }
    var leun = '';
    for (var x2 = 4; x2 < 440; x2 += 10) leun += 'M' + x2 + ' 6 V14 ';
    return maak('<svg class="podium-brug" xmlns="' + NS + '" viewBox="0 0 440 80" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' +
      '<rect x="0" y="14" width="440" height="66" fill="#d8c7a3"/><rect x="0" y="14" width="440" height="5" fill="' + GRIJS + '"/><rect x="0" y="19" width="440" height="7" fill="#c4b08a"/>' +
      bogen + '<g stroke="#ffffff" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round"><path d="M50 70 h14 M150 74 h18 M262 70 h12 M352 74 h16"/></g>' +
      '<path d="' + leun + '" stroke="#ffffff" stroke-width="1.6"/><line x1="0" y1="6" x2="440" y2="6" stroke="#ffffff" stroke-width="2.4"/></svg>');
  }

  // Oude naam: vallende stalen ligger
  function balk() { return vallend('staal'); }
  // Instortende brug (eindscherm): de brug van het opgegeven type stort in
  function instorting(type) { return brug(type || 'balk', { instort: true, passend: 'xMidYMax meet', uitsnede: '60 0 680 300' }); }

  /* ---------- Wolken (startscherm) ---------- */
  function wolk() {
    return maak('<svg class="wolk" xmlns="' + NS + '" viewBox="0 0 120 50" aria-hidden="true">' +
      '<path d="M14 46 Q0 46 2 34 Q4 24 16 25 Q18 10 34 11 Q42 0 58 4 Q70 -2 80 10 Q96 8 98 22 Q114 22 116 34 Q118 46 104 46 Z" fill="#ffffff"/>' +
      '<path d="M14 46 Q6 46 5 40 H115 Q114 46 104 46 Z" fill="#e3f4fd"/></svg>');
  }

  // Oude naam (compatibel): leven als figuurtje
  function werkman(vol, i, naam) { return figuur(naam || PLOEG[(i || 0) % 3], vol ? 'blij' : 'kapot', { klasse: 'fig-mini' }); }

  window.Spel = window.Spel || {};
  Spel.decor = { figuur: figuur, ploeg: PLOEG, cast: Object.keys(FIG), brug: brug, brugtypes: BRUGTYPES, balk: balk, vallend: vallend,
    vallers: Object.keys(VALLERS), podiumBrug: podiumBrug, instorting: instorting, wolk: wolk,
    emoties: EMOTIES, engel: engel, feesthoed: feesthoed, vliegtuig: vliegtuig, vliegtuigen: Object.keys(VLIEGTUIGEN), werkman: werkman };
})();
