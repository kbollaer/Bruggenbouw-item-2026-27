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

  var TYPES = {
    tui: function () {
      var dek = 196, top = 52, s = { dek: dek, achter: '', steun: '', dek_: '' };
      [250, 550].forEach(function (px, k) {
        var kab = '';
        for (var i = 0; i < 9; i++) {
          var ay = top + 10 + i * 5, d = 26 + i * 22;
          kab += lijn([px, ay], [px - d, dek], '#ffffff', 1.6) + lijn([px, ay], [px + d, dek], '#ffffff', 1.6);
        }
        s.achter += grp('b-kabel b-kabel-' + (k ? 'r' : 'l'), kab);
        s.steun += grp('b-pyloon b-pyloon-' + (k ? 'r' : 'l'),
          '<path d="M' + (px - 10) + ' 246 L' + (px - 5) + ' ' + top + ' H' + (px + 5) + ' L' + (px + 10) + ' 246 Z" fill="#eef1f6"/>' +
          '<path d="M' + px + ' 246 L' + px + ' ' + top + ' H' + (px + 5) + ' L' + (px + 10) + ' 246 Z" fill="#c9d0db"/>' +
          '<rect x="' + (px - 22) + '" y="240" width="44" height="10" rx="3" fill="#8a94a6"/>' +
          '<rect class="decor-baken" x="' + (px - 4) + '" y="' + (top - 7) + '" width="8" height="8" rx="2" fill="#ef4b3f"/>', px, 246);
      });
      s.steun += pijler(110, dek + 12, 12) + pijler(690, dek + 12, 12);
      s.dek_ = grp('b-dek b-dek-l', dekband(0, 400, dek) + leuning(0, 400, dek), 250, dek) + grp('b-dek b-dek-r', dekband(400, 800, dek) + leuning(400, 800, dek), 550, dek);
      return s;
    },
    hang: function () {
      var dek = 200, s = { dek: dek, achter: '', steun: '', dek_: '' };
      var T1 = [190, 36], T2 = [610, 36], C = [400, 330], kab = '';
      kab += '<path d="M0 150 Q100 96 190 36 Q400 330 610 36 Q700 96 800 150" fill="none" stroke="#e8453c" stroke-width="4"/>';
      for (var x = 206; x < 600; x += 18) { var t = (x - 190) / 420, y = q(T1, C, T2, t)[1]; kab += lijn([x, y], [x, dek], '#e8453c', 1.2); }
      s.achter = grp('b-kabel', kab);
      [190, 610].forEach(function (px, k) {
        s.steun += grp('b-toren b-toren-' + (k ? 'r' : 'l'),
          '<path d="M' + (px - 11) + ' 248 L' + (px - 7) + ' 30 H' + (px + 7) + ' L' + (px + 11) + ' 248 Z" fill="#e8453c"/>' +
          '<path d="M' + px + ' 248 L' + px + ' 30 H' + (px + 7) + ' L' + (px + 11) + ' 248 Z" fill="#c8362c"/>' +
          '<rect x="' + (px - 10) + '" y="70" width="20" height="6" fill="#ff8a80"/><rect x="' + (px - 10) + '" y="130" width="20" height="6" fill="#ff8a80"/>' +
          '<rect x="' + (px - 24) + '" y="240" width="48" height="10" rx="3" fill="#8a94a6"/>', px, 248);
      });
      // Stalen verstijvingsligger (vakwerk met stijlen en diagonalen) onder een betonnen rijvloer: open, je ziet de lucht erdoor
      function vakwerkband(x0, x1) {
        var o = dek + 7, u = dek + 21, stijl = '', diag = '';
        for (var x = x0, i = 0; x < x1; x += 12, i++) {
          stijl += 'M' + x + ' ' + o + ' V' + u + ' ';
          diag += i % 2 ? 'M' + x + ' ' + o + ' L' + (x + 12) + ' ' + u + ' ' : 'M' + x + ' ' + u + ' L' + (x + 12) + ' ' + o + ' ';
        }
        return '<rect x="' + x0 + '" y="' + dek + '" width="' + (x1 - x0) + '" height="4" fill="' + GRIJS + '"/>' +
          '<rect x="' + x0 + '" y="' + (dek + 4) + '" width="' + (x1 - x0) + '" height="3" fill="#c9ced8"/>' +
          '<path d="' + diag + '" fill="none" stroke="#8a94a6" stroke-width="1.3"/>' +
          '<path d="' + stijl + '" fill="none" stroke="#6b7487" stroke-width="1.5"/>' +
          '<rect x="' + x0 + '" y="' + o + '" width="' + (x1 - x0) + '" height="2" fill="#5d6678"/>' +
          '<rect x="' + x0 + '" y="' + (u - 1) + '" width="' + (x1 - x0) + '" height="2.4" fill="#4a5163"/>';
      }
      s.dek_ = grp('b-dek b-dek-l', vakwerkband(0, 400) + leuning(0, 400, dek), 190, dek) + grp('b-dek b-dek-r', vakwerkband(400, 800) + leuning(400, 800, dek), 610, dek);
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
      var dek = 196, H = 58, s = { dek: dek, achter: '', steun: pijler(270, dek + 12, 22) + pijler(530, dek + 12, 22), dek_: '' };
      function vakwerk(a, b, x0, x1) {   // Warren-vakwerk van a tot b, enkel getekend tussen x0 en x1
        var n = Math.round((b - a) / 40), w = (b - a) / n, z = '';
        function in_(x) { return x >= x0 - 0.1 && x <= x1 + 0.1; }
        for (var i = 0; i < n; i++) {
          var b0 = [a + i * w, dek + 2], b1 = [a + (i + 1) * w, dek + 2], tp = [a + (i + 0.5) * w, dek - H];
          if (in_(tp[0])) { z += lijn(b0, tp, '#2f8f6b', 3) + lijn(tp, b1, '#2f8f6b', 3); if (i < n - 1 && in_(tp[0] + w)) z += lijn(tp, [tp[0] + w, dek - H], '#2f8f6b', 5); }
        }
        return z;
      }
      s.dek_ += grp('b-span b-span-1', dekband(0, 270, dek, '#2f8f6b') + vakwerk(40, 270, 0, 270) + leuning(0, 270, dek), 270, dek);
      s.dek_ += grp('b-span b-span-2l', dekband(270, 400, dek, '#2f8f6b') + vakwerk(270, 530, 270, 400) + leuning(270, 400, dek), 270, dek);
      s.dek_ += grp('b-span b-span-2r', dekband(400, 530, dek, '#2f8f6b') + vakwerk(270, 530, 400, 530) + leuning(400, 530, dek), 530, dek);
      s.dek_ += grp('b-span b-span-3', dekband(530, 800, dek, '#2f8f6b') + vakwerk(530, 760, 530, 800) + leuning(530, 800, dek), 530, dek);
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
        s.dek_ += grp('b-ligger b-ligger-' + i, dekband(a + 1, b - 1, dek, '#c9d0db', 12) + '<rect x="' + (a + 1) + '" y="' + (dek + 13) + '" width="' + (b - a - 2) + '" height="3" fill="#9aa3b2"/>' + leuning(a, b, dek),
          i < 2 ? a : (i > 2 ? b : a), dek);
      }
      return s;
    },
    koker: function () {
      var dek = 176, s = { dek: dek, achter: '', steun: pijler(250, dek + 30, 34) + pijler(550, dek + 30, 34), dek_: '' };
      function helft(x0, x1, p) {
        var pts = [];
        for (var x = x0; x <= x1; x += 10) { var r = Math.max(0, 1 - Math.abs(x - p) / 150); pts.push([x, dek + 4 + 12 + 40 * r * r]); }
        var d = 'M' + x0 + ' ' + (dek + 4) + ' L' + x1 + ' ' + (dek + 4) + ' ' + pts.slice().reverse().map(function (q) { return 'L' + q[0] + ' ' + q[1].toFixed(1); }).join(' ') + ' Z';
        return '<rect x="' + x0 + '" y="' + dek + '" width="' + (x1 - x0) + '" height="4" fill="' + GRIJS + '"/><path d="' + d + '" fill="#d3d8e0"/>' +
          '<path d="' + pts.map(function (q, i) { return (i ? 'L' : 'M') + q[0] + ' ' + (q[1] - 3).toFixed(1); }).join(' ') + '" fill="none" stroke="#aab2bf" stroke-width="2"/>' + leuning(x0, x1, dek);
      }
      s.dek_ = grp('b-dek b-dek-l', helft(0, 400, 250), 250, dek) + grp('b-dek b-dek-r', helft(400, 800, 550), 550, dek);
      return s;
    },
    ophaal: function () {
      var dek = 200, s = { dek: dek, achter: '', steun: '', dek_: '', geenAutos: true };
      s.steun += pijler(150, dek + 12, 14) + pijler(650, dek + 12, 14);
      s.steun += '<rect x="288" y="' + (dek + 10) + '" width="48" height="' + (246 - dek - 10) + '" fill="#b3bbc7"/><rect x="464" y="' + (dek + 10) + '" width="48" height="' + (246 - dek - 10) + '" fill="#b3bbc7"/>';
      s.steun += '<rect x="292" y="' + (dek - 34) + '" width="30" height="27" fill="#ffffff"/><path d="M288 ' + (dek - 34) + ' L307 ' + (dek - 48) + ' L326 ' + (dek - 34) + ' Z" fill="#ef4b3f"/><rect x="298" y="' + (dek - 28) + '" width="18" height="8" fill="#bfe8ff"/>';
      // zeilboot: vaart van achter de brug door de opening naar voor de brug (twee kopieën: achter en voor het dek)
      var boot = '<g transform="translate(-35,-14)"><path d="M0 0 H70 L60 14 H8 Z" fill="#ffffff"/><rect x="18" y="-12" width="26" height="12" fill="#ffc21a"/><line x1="34" y1="-12" x2="34" y2="-78" stroke="#4a5163" stroke-width="2.5"/><path d="M36 -74 L64 -20 H36 Z" fill="#ff7a1a"/></g>';
      s.boot = '<g class="b-boot b-boot-achter">' + boot + '</g>';
      s.bootVoor = '<g class="b-boot b-boot-voor">' + boot + '</g>';
      s.dek_ = grp('b-dek b-dek-l', dekband(0, 336, dek) + leuning(0, 336, dek), 150, dek) + grp('b-dek b-dek-r', dekband(464, 800, dek) + leuning(464, 800, dek), 650, dek) +
        grp('b-klep b-klep-l', dekband(336, 399, dek, '#ffc21a') + leuning(336, 399, dek) + '<rect x="326" y="' + (dek + 4) + '" width="14" height="22" fill="#6b7487"/>', 336, dek + 6) +
        grp('b-klep b-klep-r', dekband(401, 464, dek, '#ffc21a') + leuning(401, 464, dek) + '<rect x="460" y="' + (dek + 4) + '" width="14" height="22" fill="#6b7487"/>', 464, dek + 6);
      return s;
    }
  };

  function brug(type, opties) {
    opties = opties || {};
    if (!TYPES[type]) type = 'tui';
    var b = TYPES[type](), dek = b.dek, s = [];
    s.push('<svg class="decor-brug brug-' + type + (opties.instort ? ' instort' : '') + '" xmlns="' + NS + '" viewBox="' + (opties.uitsnede || '0 0 800 300') + '" preserveAspectRatio="' + (opties.passend || 'xMidYMax slice') + '" style="--dek:' + (dek + 1) + 'px" aria-hidden="true">');
    s.push(landschap());
    s.push(aanloop(dek));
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
    emoties: EMOTIES, engel: engel, vliegtuig: vliegtuig, vliegtuigen: Object.keys(VLIEGTUIGEN), werkman: werkman };
})();
