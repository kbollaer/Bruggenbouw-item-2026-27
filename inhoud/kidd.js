/*
 * Inhoud van Kidd – H XIV tot H XIX: vakwerkbrug, boogbrug, hangbrug, brugdekken,
 * beweegbare bruggen en staal-beton (140 spelletjes), plus de 4 oorspronkelijke voorbeelden over H IV.
 * Figuren uit de cursus Bruggenbouw (prof. W. De Corte), met zijn toestemming gebruikt.
 * Vragen opgesteld met hulp van AI (Claude) en nagekeken aan de syllabus; inzichtsvragen naar
 * het voorbeeld van vorige examens. Elk getal blijft de verantwoordelijkheid van de groep.
 * Testen: index.html?auteur=Kidd
 */
/* ---------- Eigen minigames van Kidd (type 'custom') ----------
 * Elke functie heeft de vorm start(item, veld, klaar) zoals de README vraagt.
 * Ze gebruiken de kleuren en knoppen van het thema (var(--primair), .knop, .optie ...);
 * enkel water, asfalt en de roulette hebben een eigen kleur omdat die iets voorstellen.
 */
var KiddSpel = (function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';

  function h(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'style') e.style.cssText = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) e.appendChild(arguments[i]);
    return e;
  }
  function s(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(e);
    return e;
  }
  function svgVeld(vb, stijl) { return s('svg', { viewBox: vb, style: 'width:100%;height:auto;display:block;touch-action:none;user-select:none;-webkit-user-select:none;' + (stijl || '') }); }
  function vraag(item, veld) { var v = Spel.vraagEl(item); if (v) veld.appendChild(v); }
  function knop(tekst, tweede) { return h('button', { class: 'knop' + (tweede ? ' knop-tweede' : ''), type: 'button', text: tekst, style: 'padding:0.6rem 1.2rem;margin:0.5rem auto 0;display:block' }); }
  function getal(x, d) { return Spel.getal(x, d === undefined ? 0 : d); }
  function dec(x) { var t = String(x); return t.indexOf('.') < 0 ? 0 : t.length - t.indexOf('.') - 1; }
  function eenmaal(klaar) { var gedaan = false; return function (ok, info) { if (gedaan) return; gedaan = true; klaar(ok, info); }; }
  function svgPunt(svg, ev) {
    var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY;
    return p.matrixTransform(svg.getScreenCTM().inverse());
  }
  function schuif(item, onInput) {
    // horizontale schuifregelaar met waarde, in de stijl van het type 'schuifregelaar'
    var d = Math.max(dec(item.stap), dec(item.juist));
    var uit = h('div', { style: 'font-size:1.8rem;font-weight:bold;text-align:center;margin:0.4rem 0' });
    var r = h('input', { type: 'range', min: item.min, max: item.max, step: item.stap, value: item.startwaarde !== undefined ? item.startwaarde : item.min, style: 'width:100%' });
    function zet() { uit.textContent = getal(+r.value, d) + (item.eenheid ? ' ' + item.eenheid : ''); if (onInput) onInput(+r.value); }
    r.addEventListener('input', zet);
    var grenzen = h('div', { style: 'display:flex;justify-content:space-between;color:var(--tekst-zacht);font-size:0.9rem' },
      h('span', { text: getal(item.min, d) }), h('span', { text: getal(item.max, d) }));
    return { el: h('div', null, uit, r, grenzen), waarde: function () { return +r.value; }, zet: zet, input: r };
  }
  function binnen(item, v) { return Math.abs(v - item.juist) <= (item.tolerantie || 0) + 1e-9; }
  function juistTekstSchuif(item) {
    var d = Math.max(dec(item.stap), dec(item.juist)), e = item.eenheid ? ' ' + item.eenheid : '';
    if (!item.tolerantie) return getal(item.juist, d) + e;
    return getal(item.juist, d) + e + ' (aanvaard: ' + getal(item.juist - item.tolerantie, d) + ' tot ' + getal(item.juist + item.tolerantie, d) + e + ')';
  }

  /* 1. Vakwerk dat meegroeit met de liggerhoogte */
  function vakwerkHoogte(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var svg = svgVeld('0 0 600 175'), g = s('g', null, svg);
    var px = 540 / item.overspanning, y0 = 140, n = 10;
    function teken(hm) {
      g.innerHTML = '';
      var hp = hm * px, x0 = 30, w = 540 / n;
      s('rect', { x: 20, y: y0, width: 560, height: 8, fill: 'var(--rand)' }, g);
      var pad = 'M' + x0 + ' ' + y0;
      for (var i = 0; i < n; i++) pad += ' L' + (x0 + (i + 0.5) * w) + ' ' + (y0 - hp) + ' L' + (x0 + (i + 1) * w) + ' ' + y0;
      s('path', { d: pad, fill: 'none', stroke: 'var(--primair)', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
      s('line', { x1: x0 + 0.5 * w, y1: y0 - hp, x2: x0 + (n - 0.5) * w, y2: y0 - hp, stroke: 'var(--primair)', 'stroke-width': 5 }, g);
      s('path', { d: 'M24 ' + (y0 + 20) + ' l6 -12 l6 12 z M564 ' + (y0 + 20) + ' l6 -12 l6 12 z', fill: 'var(--tekst-zacht)' }, g);
      s('text', { x: 300, y: 172, 'text-anchor': 'middle', 'font-size': 13, fill: 'var(--tekst-zacht)', text: 'L = ' + item.overspanning + ' m' }, g);
      if (hp > 4) {
        s('line', { x1: 590, y1: y0, x2: 590, y2: y0 - hp, stroke: 'var(--tekst)', 'stroke-width': 1.5 }, g);
        s('text', { x: 586, y: y0 - hp / 2 + 4, 'text-anchor': 'end', 'font-size': 13, fill: 'var(--tekst)', text: 'h' }, g);
      }
    }
    var r = schuif(item, teken); veld.appendChild(svg); veld.appendChild(r.el); r.zet();
    var b = knop('Bevestig'); veld.appendChild(b);
    b.addEventListener('click', function () { klaar(binnen(item, r.waarde()), { juist: juistTekstSchuif(item) }); });
  }

  /* 2. Kies een hoekbereik op een kwartcirkel */
  function hoekBereik(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var svg = svgVeld('0 0 340 215', 'max-width:420px;margin:0 auto'), cx = 40, cy = 190, R = 150;
    s('line', { x1: 10, y1: cy, x2: 330, y2: cy, stroke: 'var(--rand)', 'stroke-width': 6 }, svg);
    s('path', { d: 'M' + (cx + R) + ' ' + cy + ' A' + R + ' ' + R + ' 0 0 0 ' + cx + ' ' + (cy - R), fill: 'none', stroke: 'var(--rand)', 'stroke-width': 2 }, svg);
    for (var a = 0; a <= 90; a += 10) {
      var rad = a * Math.PI / 180;
      s('line', { x1: cx + (R - 6) * Math.cos(rad), y1: cy - (R - 6) * Math.sin(rad), x2: cx + (R + 6) * Math.cos(rad), y2: cy - (R + 6) * Math.sin(rad), stroke: 'var(--tekst-zacht)', 'stroke-width': 1.5 }, svg);
      s('text', { x: cx + (R + 20) * Math.cos(rad), y: cy - (R + 20) * Math.sin(rad) + 4, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--tekst-zacht)', text: a + '°' }, svg);
    }
    var wig = s('path', { fill: 'var(--hover)', stroke: 'var(--primair)', 'stroke-width': 2 }, svg);
    var l1 = s('line', { stroke: 'var(--primair)', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
    var l2 = s('line', { stroke: 'var(--primair)', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
    s('rect', { x: 0, y: 0, width: 340, height: 215, fill: 'transparent' }, svg);
    var uit = h('p', { style: 'text-align:center;font-weight:bold;font-size:1.2rem;margin:0.3rem 0;min-height:1.5em;white-space:nowrap', text: 'Sleep over de boog' });
    var b = knop('Bevestig'); b.disabled = true;
    var van = null, tot = null, bezig = false;
    function hoek(ev) { var p = svgPunt(svg, ev); var a = Math.atan2(cy - p.y, p.x - cx) * 180 / Math.PI; return Math.round(Math.max(0, Math.min(90, a))); }
    function lijn(l, a) { var r = a * Math.PI / 180; l.setAttribute('x1', cx); l.setAttribute('y1', cy); l.setAttribute('x2', cx + R * Math.cos(r)); l.setAttribute('y2', cy - R * Math.sin(r)); }
    function teken() {
      var lo = Math.min(van, tot), hi = Math.max(van, tot), r1 = lo * Math.PI / 180, r2 = hi * Math.PI / 180;
      wig.setAttribute('d', 'M' + cx + ' ' + cy + ' L' + (cx + R * Math.cos(r1)) + ' ' + (cy - R * Math.sin(r1)) + ' A' + R + ' ' + R + ' 0 0 0 ' + (cx + R * Math.cos(r2)) + ' ' + (cy - R * Math.sin(r2)) + ' Z');
      lijn(l1, lo); lijn(l2, hi);
      uit.textContent = 'Gekozen: ' + lo + '° tot ' + hi + '°';
      b.disabled = hi - lo < 1;
    }
    svg.addEventListener('pointerdown', function (ev) { bezig = true; van = tot = hoek(ev); svg.setPointerCapture(ev.pointerId); teken(); });
    svg.addEventListener('pointermove', function (ev) { if (bezig) { tot = hoek(ev); teken(); } });
    svg.addEventListener('pointerup', function () { bezig = false; });
    veld.appendChild(svg); veld.appendChild(uit); veld.appendChild(b);
    b.addEventListener('click', function () {
      var lo = Math.min(van, tot), hi = Math.max(van, tot), m = item.marge;
      klaar(Math.abs(lo - item.bereik[0]) <= m && Math.abs(hi - item.bereik[1]) <= m,
        { juist: item.antwoord, bericht: 'Jouw keuze: ' + lo + '° tot ' + hi + '°.' });
    });
  }

  /* 3. Woorden typen met een schermtoetsenbord */
  function toetsenbord(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var woorden = Spel.schud(item.woorden.slice()), inhoud = woorden.map(function () { return ''; }), actief = 0;
    var rijen = woorden.map(function (w, i) {
      var r = h('button', { type: 'button', class: 'optie', style: 'display:flex;gap:0.25rem;justify-content:center;flex-wrap:wrap;padding:0.5rem;margin:0.3rem 0' });
      r.addEventListener('click', function () { actief = i; teken(); });
      return r;
    });
    function teken() {
      rijen.forEach(function (r, i) {
        r.innerHTML = '';
        r.style.borderColor = i === actief ? 'var(--primair)' : 'var(--rand)';
        r.style.boxShadow = i === actief ? '0 0 0 3px var(--hover)' : 'none';
        for (var k = 0; k < woorden[i].length; k++) {
          r.appendChild(h('span', { text: inhoud[i][k] ? inhoud[i][k].toUpperCase() : '_', style: 'display:inline-block;min-width:1.3rem;font-size:1.3rem;font-weight:bold;text-align:center' }));
        }
      });
      klaarKnop.disabled = inhoud.some(function (w, i) { return w.length < woorden[i].length; });
    }
    function typ(c) {
      var nW = woorden.length;
      if (c === 'enter' || c === 'neer') { actief = (actief + 1) % nW; teken(); return; }
      if (c === 'op') { actief = (actief + nW - 1) % nW; teken(); return; }
      if (c === '⌫') { inhoud[actief] = inhoud[actief].slice(0, -1); teken(); return; }
      if (inhoud[actief].length >= woorden[actief].length) return;
      inhoud[actief] += c;
      if (inhoud[actief].length === woorden[actief].length) {
        var vrij = inhoud.findIndex(function (w, i) { return w.length < woorden[i].length; });
        if (vrij >= 0) actief = vrij;
      }
      teken();
    }
    // laptoptoetsenbord (Belgisch AZERTY): zwarte toetsen op een aluminium onderkant
    if (!document.getElementById('kidd-laptop-css2')) {
      var css = document.createElement('style'); css.id = 'kidd-laptop-css2';
      css.textContent = '.kidd-laptop{background:#ffd34d;border:3px solid #1d1f24;border-radius:22px;padding:9px 7px 11px;box-shadow:0 6px 0 #1d1f24;display:grid;gap:5px;margin-top:0.7rem;user-select:none;-webkit-user-select:none;transform:rotate(-1deg)}' +
        '.kidd-laptop .rij{display:flex;gap:4px}' +
        '.kidd-laptop button{flex:1 1 0;min-width:0;height:34px;padding:0 1px;border:2.5px solid #1d1f24;border-radius:10px;background:#fffdf5;color:#1d1f24;font:900 13px/1 "Comic Sans MS","Chalkboard SE","Baloo 2",system-ui,sans-serif;box-shadow:0 3px 0 #1d1f24;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:0;touch-action:manipulation;transition:transform 0.06s}' +
        '.kidd-laptop button:nth-child(3n){transform:rotate(1.5deg)}.kidd-laptop button:nth-child(4n){transform:rotate(-1.5deg)}' +
        '.kidd-laptop button:active,.kidd-laptop button.in{transform:translateY(3px) scale(0.95);box-shadow:0 0 0 #1d1f24;background:#ff8a65}' +
        '.kidd-laptop button.dood{background:#8fd3ff;color:#1d1f24;cursor:default}' +
        '.kidd-laptop button small{font-size:8px;opacity:0.7}' +
        '.kidd-laptop .rij.f button{height:20px;font-size:8px;background:#ff8fb1;border-width:2px;box-shadow:0 2px 0 #1d1f24}' +
        '.kidd-laptop .pijlen{display:flex;flex-direction:column;gap:2px}.kidd-laptop .pijlen button{height:15px;font-size:8px;border-width:2px;box-shadow:0 1px 0 #1d1f24;background:#a5e887}';
      document.head.appendChild(css);
    }
    var bord = h('div', { class: 'kidd-laptop' });
    var toetsEls = {};
    // [label, functie, breedte]; functie: letter, '⌫', 'enter', 'op', 'neer' of null (enkel decor)
    var lay = [
      [['esc', null, 1.3], ['F1', null], ['F2', null], ['F3', null], ['F4', null], ['F5', null], ['F6', null], ['F7', null], ['F8', null], ['F9', null], ['F10', null], ['F11', null], ['F12', null], ['⏻', null]],
      [['²', null], ['&|1', null], ['é|2', null], ['"|3', null], ["'|4", null], ['(|5', null], ['§|6', null], ['è|7', null], ['!|8', null], ['ç|9', null], ['à|0', null], [')|°', null], ['-|_', null], ['⌫', '⌫', 1.7]],
      [['⇥', null, 1.5], ['A', 'a'], ['Z', 'z'], ['E', 'e'], ['R', 'r'], ['T', 't'], ['Y', 'y'], ['U', 'u'], ['I', 'i'], ['O', 'o'], ['P', 'p'], ['^', null], ['$', null], ['↵', 'enter', 1.2]],
      [['⇪', null, 1.8], ['Q', 'q'], ['S', 's'], ['D', 'd'], ['F', 'f'], ['G', 'g'], ['H', 'h'], ['J', 'j'], ['K', 'k'], ['L', 'l'], ['M', 'm'], ['ù', null], ['µ', null], ['↵', 'enter', 0.9]],
      [['⇧', null, 1.3], ['<', null], ['W', 'w'], ['X', 'x'], ['C', 'c'], ['V', 'v'], ['B', 'b'], ['N', 'n'], [',', null], [';', null], [':', null], ['=', null], ['⇧', null, 2.1]],
      [['fn', null], ['ctrl', null, 1.2], ['⌘', null, 1.2], ['alt', null, 1.2], [' ', null, 5.4], ['alt gr', null, 1.2], ['ctrl', null], ['pijlen', null, 2.6]]
    ];
    lay.forEach(function (rij, ri) {
      var r = h('div', { class: 'rij' + (ri === 0 ? ' f' : '') });
      rij.forEach(function (k) {
        var lab = k[0], fn = k[1], br = k[2] || 1;
        if (lab === 'pijlen') {
          var p = h('div', { style: 'flex:' + br + ' 1 0;display:flex;gap:3px;align-items:flex-end' });
          var links = h('button', { type: 'button', class: 'dood', text: '◀', style: 'height:16px;font-size:8px' });
          var mid = h('div', { class: 'pijlen', style: 'flex:1 1 0' });
          var op = h('button', { type: 'button', text: '▲' }), neer = h('button', { type: 'button', text: '▼' });
          op.addEventListener('click', function () { typ('op'); }); neer.addEventListener('click', function () { typ('neer'); });
          mid.appendChild(op); mid.appendChild(neer);
          var rechts = h('button', { type: 'button', class: 'dood', text: '▶', style: 'height:16px;font-size:8px' });
          p.appendChild(links); p.appendChild(mid); p.appendChild(rechts); r.appendChild(p); return;
        }
        var t = h('button', { type: 'button', class: fn ? '' : 'dood', style: 'flex:' + br + ' 1 0' + (fn && fn.length > 1 ? ';background:#a5e887' : '') });
        if (lab.indexOf('|') > 0) { var d = lab.split('|'); t.appendChild(h('small', { text: d[1] })); t.appendChild(h('span', { text: d[0] })); }
        else t.textContent = lab;
        if (fn) { t.addEventListener('click', function () { typ(fn); }); if (fn.length === 1) toetsEls[fn] = t; }
        r.appendChild(t);
      });
      bord.appendChild(r);
    });
    var klaarKnop = knop('Klaar');
    rijen.forEach(function (r) { veld.appendChild(r); });
    veld.appendChild(bord); veld.appendChild(klaarKnop); teken();
    function toets(ev) {
      var c = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
      if (/^[a-z]$/.test(c)) { typ(c); if (toetsEls[c]) { toetsEls[c].classList.add('in'); setTimeout(function () { toetsEls[c].classList.remove('in'); }, 120); } }
      else if (c === 'Backspace') { typ('⌫'); ev.preventDefault(); }
      else if (c === 'Enter' || c === 'ArrowDown') { typ(c === 'Enter' ? 'enter' : 'neer'); ev.preventDefault(); }
      else if (c === 'ArrowUp') { typ('op'); ev.preventDefault(); }
    }
    document.addEventListener('keydown', toets);
    klaarKnop.addEventListener('click', function () {
      var a = inhoud.slice().sort().join('|'), b = item.woorden.slice().sort().join('|');
      klaar(a === b, { juist: item.antwoord, bericht: 'Jij typte: ' + inhoud.join(', ') + '.' });
    });
    return function () { document.removeEventListener('keydown', toets); };
  }

  /* hulp: tween met requestAnimationFrame */
  function tween(ms, f, klaarF) {
    var t0 = performance.now(), id = { raf: 0 };
    function stap(nu) {
      var t = Math.min(1, (nu - t0) / ms); f(t);
      if (t < 1) id.raf = requestAnimationFrame(stap); else if (klaarF) klaarF();
    }
    id.raf = requestAnimationFrame(stap);
    return id;
  }

  /* 4a. Schutter: modern artilleriestuk schiet foute uitspraken van een groot brugdek;
   *     isometrie 45° gedraaid zodat de as van de weg horizontaal loopt en de tekst leesbaar blijft */
  function schutter(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var F = 0.68, G = 0.73;   // verkorting van de diepte-as en van de hoogte
    var kaarten = Spel.schud(item.uitspraken.slice()), n = kaarten.length;
    var nogFout = kaarten.filter(function (u) { return !u.klopt; }).length, af = false, bezig = false, anims = [];
    var kol = n === 1 ? 1 : 2, GAP = 10, MX = 10, MY = 12, T = 12;
    var TW = kol === 1 ? 390 : 190;
    // tegelhoogte volgens de langste uitspraak (ongeveer 7,6 eenheden per letter bij 14 px)
    var langst = Math.max.apply(null, kaarten.map(function (u) { return u.tekst.length; }));
    var regels = Math.ceil(langst * 7.6 / (TW - 12)), TD = Math.max(64, Math.round(regels * 15.6 + 12));
    var rijen = Math.ceil(n / kol);
    var VBW = kol * TW + (kol - 1) * GAP + 2 * MX;
    var Dd = rijen * TD + (rijen - 1) * GAP + 2 * MY;
    var ox = 0, oy = 22;
    var dekOnder = oy + Dd * F + T * G;
    var VBH = dekOnder + 118;
    function P(x, y, z) { return [ox + x, oy + y * F - (z || 0) * G]; }
    function pts(a) { return a.map(function (p) { var q = P(p[0], p[1], p[2]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
    var svg = svgVeld('0 0 ' + VBW + ' ' + VBH.toFixed(0), 'border-radius:var(--radius);overflow:hidden');
    var defs = s('defs', null, svg);
    var lg = s('linearGradient', { id: 'kiddWater2', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    s('stop', { offset: 0, 'stop-color': '#2c7cb8' }, lg); s('stop', { offset: 1, 'stop-color': '#3f9ad6' }, lg);
    s('rect', { x: 0, y: 0, width: VBW, height: VBH, fill: 'url(#kiddWater2)' }, svg);
    // de rivier stroomt naar de kijker toe: golfjes en oevers links en rechts
    var golven = s('g', { opacity: 0.4, stroke: '#d6eefc', 'stroke-width': 1.5, fill: 'none' }, svg);
    for (var gy = 8; gy < VBH + 40; gy += 30) for (var gx = 20; gx < VBW; gx += 70) s('path', { d: 'M' + (gx + (gy % 60 ? 30 : 0)) + ',' + gy + ' q7,-4 14,0 t14,0' }, golven);
    s('animateTransform', { attributeName: 'transform', type: 'translate', from: '0 -30', to: '0 30', dur: '3s', repeatCount: 'indefinite' }, golven);
    s('path', { d: 'M0,0 L26,0 Q14,' + (VBH * 0.5) + ' 34,' + VBH + ' L0,' + VBH + ' Z', fill: '#d8c48f' }, svg);
    s('path', { d: 'M0,0 L18,0 Q6,' + (VBH * 0.5) + ' 24,' + VBH + ' L0,' + VBH + ' Z', fill: '#7fb069' }, svg);
    // dichtbije rechteroever met het artilleriestuk, ver genoeg van de brug
    var oeverY = dekOnder + 62;
    s('path', { d: 'M' + VBW + ',' + (oeverY - 30) + ' Q' + (VBW - 150) + ',' + (oeverY - 10) + ' ' + (VBW - 230) + ',' + VBH + ' L' + VBW + ',' + VBH + ' Z', fill: '#d8c48f' }, svg);
    s('path', { d: 'M' + VBW + ',' + (oeverY - 18) + ' Q' + (VBW - 140) + ',' + oeverY + ' ' + (VBW - 216) + ',' + VBH + ' L' + VBW + ',' + VBH + ' Z', fill: '#7fb069' }, svg);
    // schaduw en pijlers
    s('rect', { x: 0, y: oy + 22, width: VBW, height: Dd * F, fill: 'rgba(0,0,0,0.22)' }, svg);
    [VBW * 0.2, VBW * 0.8].forEach(function (xp) {
      s('rect', { x: xp - 10, y: P(0, Dd, -T)[1], width: 20, height: 30, fill: '#b8bcc0', stroke: '#8d9196', 'stroke-width': 1 }, svg);
    });
    // brugdek: loopt over de volle breedte (en buiten beeld verder)
    s('polygon', { points: pts([[-5, Dd, 0], [VBW + 5, Dd, 0], [VBW + 5, Dd, -T], [-5, Dd, -T]]), fill: '#c4c8cc' }, svg);
    s('polygon', { points: pts([[-5, 0], [VBW + 5, 0], [VBW + 5, Dd], [-5, Dd]]), fill: '#4c5058' }, svg);
    [5, Dd - 5].forEach(function (y) { var a = P(-5, y), b = P(VBW + 5, y); s('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#e8e8e8', 'stroke-width': 2 }, svg); });
    function leuning(y) {
      var g = s('g', { stroke: '#d0d4d8', 'stroke-width': 2 }, svg);
      for (var x = 4; x < VBW; x += 22) { var a = P(x, y, 0), b = P(x, y, 14); s('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, g); }
      var c1 = P(-5, y, 14), c2 = P(VBW + 5, y, 14); s('line', { x1: c1[0], y1: c1[1], x2: c2[0], y2: c2[1], 'stroke-width': 3 }, g);
    }
    leuning(1);
    var tegels = s('g', null, svg);
    kaarten.forEach(function (u, i) {
      var r = Math.floor(i / kol), k = i % kol, inRij = Math.min(kol, n - r * kol);
      var x0 = MX + k * (TW + GAP) + (kol - inRij) * (TW + GAP) / 2, y0 = MY + r * (TD + GAP);
      var buiten = s('g', { style: 'cursor:pointer' }, tegels);
      var vlak = s('g', { transform: 'matrix(1,0,0,' + F + ',' + ox + ',' + oy + ')' }, buiten);
      s('rect', { x: x0, y: y0, width: TW, height: TD, rx: 8, fill: '#f6f2e6', stroke: '#2b2e33', 'stroke-width': 2 }, vlak);
      var fo = s('foreignObject', { x: x0, y: y0, width: TW, height: TD }, vlak);
      var d = document.createElement('div');
      d.setAttribute('style', 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;text-align:center;padding:3px 5px;box-sizing:border-box;overflow-wrap:anywhere;letter-spacing:-0.3px;font:bold 14px/1.1 system-ui,sans-serif;color:#1d1f24');
      d.textContent = u.tekst; fo.appendChild(d);
      var mid = P(x0 + TW / 2, y0 + TD / 2);
      buiten.addEventListener('click', function () { schiet(u, buiten, mid); });
    });
    leuning(Dd - 1);
    // modern artilleriestuk (gemechaniseerde houwitser) op de rechteroever
    var K = [VBW - 70, VBH - 38];
    var kanon = s('g', { transform: 'translate(' + K[0] + ',' + K[1] + ') scale(0.62)' }, svg);
    s('ellipse', { cx: 0, cy: 34, rx: 82, ry: 10, fill: 'rgba(0,0,0,0.25)' }, kanon);
    // rupsband en loopwielen
    s('rect', { x: -74, y: 14, width: 148, height: 22, rx: 11, fill: '#2a2b2e' }, kanon);
    for (var w = -60; w <= 60; w += 24) { s('circle', { cx: w, cy: 25, r: 8, fill: '#55585e', stroke: '#1b1c1e', 'stroke-width': 2 }, kanon); s('circle', { cx: w, cy: 25, r: 2.5, fill: '#1b1c1e' }, kanon); }
    // romp en koepel in camouflage
    s('path', { d: 'M-78,14 L-70,-4 L68,-4 L80,14 Z', fill: '#5d6b3c', stroke: '#2f3620', 'stroke-width': 2 }, kanon);
    s('path', { d: 'M-40,-4 L-34,-34 L34,-34 L46,-4 Z', fill: '#6b7a45', stroke: '#2f3620', 'stroke-width': 2 }, kanon);
    s('path', { d: 'M-30,-26 q14,-6 22,2 q-10,8 -22,-2 Z M10,-14 q12,-6 20,4 q-12,6 -20,-4 Z M-62,2 q12,-6 20,2 q-10,6 -20,-2 Z', fill: '#3f4a2a', opacity: 0.8 }, kanon);
    s('rect', { x: 18, y: -42, width: 14, height: 8, rx: 2, fill: '#2f3620' }, kanon);
    s('line', { x1: 26, y1: -42, x2: 30, y2: -60, stroke: '#2f3620', 'stroke-width': 2 }, kanon);
    var loopG = s('g', { transform: 'translate(-26,-24)' }, kanon), loopRot = s('g', null, loopG), loopIn = s('g', null, loopRot);
    s('rect', { x: -6, y: -7, width: 34, height: 14, rx: 3, fill: '#4f5c32', stroke: '#2f3620', 'stroke-width': 1.5 }, loopIn);
    s('rect', { x: 26, y: -3.5, width: 92, height: 7, fill: '#56643a', stroke: '#2f3620', 'stroke-width': 1.5 }, loopIn);
    s('rect', { x: 112, y: -6, width: 16, height: 12, rx: 2, fill: '#3f4a2a', stroke: '#2f3620', 'stroke-width': 1.5 }, loopIn);
    s('rect', { x: 116, y: -6, width: 3, height: 12, fill: '#2f3620' }, loopIn);
    s('rect', { x: 122, y: -6, width: 3, height: 12, fill: '#2f3620' }, loopIn);
    function richt(a) { loopRot.setAttribute('transform', 'rotate(' + a + ')'); }
    richt(-150);
    var fx = s('g', null, svg);
    function rook(x, y) {
      for (var k = 0; k < 6; k++) (function (k) {
        var c = s('circle', { cx: x, cy: y, r: 5, fill: '#ececec', opacity: 0.85 }, fx);
        var dx = (Math.random() - 0.5) * 34, dy = -12 - Math.random() * 22;
        anims.push(tween(750 + k * 80, function (t) { c.setAttribute('r', 5 + 18 * t); c.setAttribute('cx', x + dx * t); c.setAttribute('cy', y + dy * t); c.setAttribute('opacity', 0.85 * (1 - t)); }, function () { c.remove(); }));
      })(k);
    }
    function ontploffing(x, y) {
      ['#fff3b0', '#ffc145', '#ff7b25', '#d6451b'].forEach(function (kl, k) {
        var c = s('circle', { cx: x, cy: y, r: 2, fill: kl, opacity: 0.95 }, fx);
        anims.push(tween(420 + k * 60, function (t) { c.setAttribute('r', 6 + (36 - k * 6) * t); c.setAttribute('opacity', 0.95 * (1 - t)); }, function () { c.remove(); }));
      });
      for (var k = 0; k < 8; k++) (function (a) {
        var c = s('circle', { cx: x, cy: y, r: 2.5, fill: '#5a4a3a' }, fx);
        anims.push(tween(500, function (t) { c.setAttribute('cx', x + Math.cos(a) * 42 * t); c.setAttribute('cy', y + Math.sin(a) * 30 * t + 30 * t * t); c.setAttribute('opacity', 1 - t); }, function () { c.remove(); }));
      })(k * Math.PI / 4 + Math.random() * 0.4);
    }
    function plons(x, y) {
      for (var k = 0; k < 3; k++) (function (k) {
        var e = s('ellipse', { cx: x, cy: y, rx: 2, ry: 1, fill: 'none', stroke: '#e6f4ff', 'stroke-width': 2 }, fx);
        anims.push(tween(800, function (t) { var tt = Math.max(0, t - k * 0.15) / (1 - k * 0.15); e.setAttribute('rx', 4 + 44 * tt); e.setAttribute('ry', 2 + 14 * tt); e.setAttribute('opacity', 1 - tt); }, function () { e.remove(); }));
      })(k);
    }
    function schiet(u, el, doel) {
      if (af || bezig || el.getAttribute('data-weg')) return;
      bezig = true;
      var px = K[0] - 26 * 0.62, py = K[1] - 24 * 0.62;
      var a = Math.atan2(doel[1] - py, doel[0] - px) * 180 / Math.PI;
      richt(a);
      var r = a * Math.PI / 180, M = [px + 80 * Math.cos(r), py + 80 * Math.sin(r)];
      anims.push(tween(300, function (t) { loopIn.setAttribute('transform', 'translate(' + (-14 * Math.sin(Math.PI * t)) + ',0)'); }));
      var flits = s('polygon', { points: [0, -11, 28, 0, 0, 11, 8, 0].join(','), fill: '#ffd34d', transform: 'translate(' + M[0] + ',' + M[1] + ') rotate(' + a + ')' }, fx);
      setTimeout(function () { flits.remove(); }, 90);
      rook(M[0], M[1]);
      var granaat = s('ellipse', { rx: 6, ry: 3, fill: '#2b2e33' }, fx);
      var top = [(M[0] + doel[0]) / 2, Math.min(M[1], doel[1]) - 60];
      anims.push(tween(450, function (t) {
        var x = (1 - t) * (1 - t) * M[0] + 2 * t * (1 - t) * top[0] + t * t * doel[0];
        var y = (1 - t) * (1 - t) * M[1] + 2 * t * (1 - t) * top[1] + t * t * doel[1];
        var vx = 2 * (1 - t) * (top[0] - M[0]) + 2 * t * (doel[0] - top[0]), vy = 2 * (1 - t) * (top[1] - M[1]) + 2 * t * (doel[1] - top[1]);
        granaat.setAttribute('transform', 'translate(' + x + ',' + y + ') rotate(' + (Math.atan2(vy, vx) * 180 / Math.PI) + ')');
      }, function () {
        granaat.remove(); ontploffing(doel[0], doel[1]); bezig = false;
        el.setAttribute('data-weg', '1');
        if (!u.klopt) {
          var val = dekOnder + 40 - doel[1];
          anims.push(tween(750, function (t) { el.setAttribute('transform', 'translate(0,' + (val * t * t) + ')'); el.setAttribute('opacity', 1 - t); }, function () { el.style.display = 'none'; plons(doel[0], doel[1] + val); }));
          if (--nogFout === 0) { af = true; setTimeout(function () { klaar(true); }, 1300); }
        } else {
          af = true;
          var rect = el.querySelector('rect'); rect.setAttribute('fill', '#f3c0b8'); rect.setAttribute('stroke', '#c62828'); rect.setAttribute('stroke-width', 4);
          setTimeout(function () { klaar(false, { juist: item.antwoord, bericht: '“' + u.tekst + '” klopt wel.' }); }, 1100);
        }
      }));
    }
    veld.appendChild(svg);
    // Klaar: voor als alle foute uitspraken weg zijn (of als er geen enkele foute was)
    var klaarKnop = knop('Klaar'); veld.appendChild(klaarKnop);
    klaarKnop.addEventListener('click', function () {
      if (af || bezig) return;
      af = true;
      if (nogFout === 0) klaar(true);
      else klaar(false, { juist: item.antwoord, bericht: 'Er staan nog uitspraken op het brugdek die niet kloppen.' });
    });
    return function () { anims.forEach(function (x) { cancelAnimationFrame(x.raf); }); };
  }

  /* 4b. Vrachtwagens met een uitspraak rijden één voor één de hangbrug op: sparen of in het water gooien */
  function vrachtwagens(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var lijst = Spel.schud(item.uitspraken.slice()), idx = 0, af = false, timers = [], huidig = null;
    function later(f, ms) { timers.push(setTimeout(f, ms)); }
    // met een figuur erbij: lager toneel en kleinere figuur, zodat alles op een gsm-scherm past
    var fig = veld.querySelector('img.illustratie');
    if (fig) fig.style.maxHeight = '20vh';
    var H = fig ? 240 : 300, D0 = fig ? 62 : 92, LB = 58;
    var sc = h('div', { style: 'position:relative;height:' + H + 'px;border-radius:var(--radius);overflow:hidden;background:#2f7fb8' });
    veld.appendChild(sc);
    var W = sc.clientWidth || 340;
    // vaste breedte: als het speelveld later verkleind wordt, schaalt het hele toneel mee (vrachtwagens en pylonen blijven op hun plaats)
    sc.style.width = W + 'px'; sc.style.maxWidth = 'none'; sc.style.marginLeft = sc.style.marginRight = 'auto';
    var bg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, style: 'position:absolute;left:0;top:0;width:100%;height:100%' }, sc);
    var defs = s('defs', null, bg), lg = s('linearGradient', { id: 'kiddRivier', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    s('stop', { offset: 0, 'stop-color': '#2b78b0' }, lg); s('stop', { offset: 0.5, 'stop-color': '#3d93cf' }, lg); s('stop', { offset: 1, 'stop-color': '#2b78b0' }, lg);
    s('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#kiddRivier)' }, bg);
    var golven = s('g', { stroke: '#d6eefc', 'stroke-width': 1.6, fill: 'none', opacity: 0.45 }, bg);
    for (var gy = 14; gy < H; gy += 26) for (var gx = -60; gx < W + 60; gx += 64) {
      var yy = gy + ((gx / 64) % 2 ? 9 : 0);
      if (yy > D0 - 12 && yy < D0 + 2 * LB + 16) continue;
      s('path', { d: 'M' + gx + ',' + yy + ' q8,-5 16,0 t16,0' }, golven);
    }
    s('animateTransform', { attributeName: 'transform', type: 'translate', from: '0 0', to: '64 0', dur: '4s', repeatCount: 'indefinite' }, golven);
    // oevers
    [[0, 1], [W, -1]].forEach(function (o) {
      var x = o[0], r = o[1];
      s('path', { d: 'M' + x + ',0 L' + (x + r * 34) + ',0 Q' + (x + r * 22) + ',' + (H / 2) + ' ' + (x + r * 36) + ',' + H + ' L' + x + ',' + H + ' Z', fill: '#d8c48f' }, bg);
      s('path', { d: 'M' + x + ',0 L' + (x + r * 26) + ',0 Q' + (x + r * 14) + ',' + (H / 2) + ' ' + (x + r * 28) + ',' + H + ' L' + x + ',' + H + ' Z', fill: '#7fb069' }, bg);
    });
    // schaduw, dek, markeringen
    s('rect', { x: 0, y: D0 + 10, width: W, height: 2 * LB, fill: 'rgba(0,0,0,0.25)' }, bg);
    s('rect', { x: 0, y: D0 - 8, width: W, height: 2 * LB + 16, fill: '#c4c8cc' }, bg);
    s('rect', { x: 0, y: D0, width: W, height: 2 * LB, fill: '#4c5058' }, bg);
    s('line', { x1: 0, y1: D0 + LB, x2: W, y2: D0 + LB, stroke: '#f2f2f2', 'stroke-width': 3, 'stroke-dasharray': '22 16' }, bg);
    [D0 + 4, D0 + 2 * LB - 4].forEach(function (y) { s('line', { x1: 0, y1: y, x2: W, y2: y, stroke: '#f2f2f2', 'stroke-width': 2 }, bg); });
    // rijrichtingen (rechts rijden): bovenste rijstrook naar links, onderste naar rechts
    s('text', { x: W / 2, y: D0 + LB / 2 + 5, 'text-anchor': 'middle', 'font-size': 15, fill: 'rgba(255,255,255,0.35)', 'font-weight': 'bold', text: '◀◀' }, bg);
    s('text', { x: W / 2, y: D0 + 1.5 * LB + 5, 'text-anchor': 'middle', 'font-size': 15, fill: 'rgba(255,255,255,0.35)', 'font-weight': 'bold', text: '▶▶' }, bg);
    var laag = h('div', { style: 'position:absolute;left:0;top:0;width:100%;height:100%' }); sc.appendChild(laag);
    // bovenlaag: hoofdkabels, hangers en pylonen van de hangbrug
    var top = s('svg', { viewBox: '0 0 ' + W + ' ' + H, style: 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none' }, sc);
    var fx = s('g', null, top);
    var P1 = 44, P2 = W - 44;
    [D0 - 5, D0 + 2 * LB + 5].forEach(function (y) {
      s('line', { x1: 0, y1: y, x2: W, y2: y, stroke: '#b5412f', 'stroke-width': 4 }, top);
      for (var x = P1 + 16; x < P2 - 8; x += 18) s('circle', { cx: x, cy: y, r: 1.8, fill: '#7a2a1f' }, top);
    });
    [P1, P2].forEach(function (x) {
      s('rect', { x: x - 9, y: D0 - 20, width: 18, height: 2 * LB + 40, rx: 3, fill: 'rgba(0,0,0,0.2)', transform: 'translate(6,10)' }, top);
      s('rect', { x: x - 4, y: D0 - 10, width: 8, height: 2 * LB + 20, fill: '#8d939a' }, top);
      s('rect', { x: x - 9, y: D0 - 20, width: 18, height: 18, rx: 3, fill: '#b9bec4', stroke: '#5f656c', 'stroke-width': 1.5 }, top);
      s('rect', { x: x - 9, y: D0 + 2 * LB + 2, width: 18, height: 18, rx: 3, fill: '#b9bec4', stroke: '#5f656c', 'stroke-width': 1.5 }, top);
    });
    var knoppen = h('div', { style: 'display:flex;gap:0.6rem;justify-content:center;margin-top:0.5rem' });
    var spaar = knop('Sparen'), gooi = knop('Gooien', true);
    [spaar, gooi].forEach(function (b) { b.style.margin = '0'; b.disabled = true; knoppen.appendChild(b); });
    var teller = h('p', { style: 'text-align:center;margin:0.3rem 0 0;color:var(--tekst-zacht);font-size:0.9rem' });
    veld.appendChild(knoppen); veld.appendChild(teller);
    var TL = Math.min(270, W - 150), TH = 52, CW = 38, TWt = TL + CW + 6;
    function zet(v, x, y, extra, ms, ease) {
      v.el.style.transition = ms ? 'transform ' + ms + 'ms ' + (ease || 'linear') + ',opacity ' + ms + 'ms' : 'none';
      v.el.style.transform = 'translate(' + x + 'px,' + y + 'px)' + (extra || '');
    }
    function volgende() {
      if (af) return;
      if (idx >= lijst.length) { af = true; later(function () { klaar(true); }, 300); return; }
      var u = lijst[idx++], dir = Math.random() < 0.5 ? 1 : -1;
      teller.textContent = 'Vrachtwagen ' + idx + ' van ' + lijst.length;
      var y = (dir === 1 ? D0 + LB : D0) + (LB - TH) / 2;
      var el = h('div', { style: 'position:absolute;left:0;top:0;display:flex;align-items:center;height:' + TH + 'px;width:' + TWt + 'px;filter:drop-shadow(3px 5px 3px rgba(0,0,0,0.4))' + (dir === 1 ? '' : ';flex-direction:row-reverse') });
      var oplegger = h('div', { style: 'width:' + TL + 'px;height:' + TH + 'px;box-sizing:border-box;background:#f6f2e6;border:2px solid #2b2e33;border-radius:4px;display:flex;align-items:center;justify-content:center;text-align:center;padding:2px 8px;font:bold ' + (u.tekst.length > 105 ? 9.5 : 11) + 'px/1.12 system-ui,sans-serif;color:#1d1f24;background-image:repeating-linear-gradient(90deg,transparent 0 23px,rgba(0,0,0,0.06) 23px 25px)', text: u.tekst });
      var koppeling = h('div', { style: 'width:6px;height:8px;background:#2b2e33' });
      var kleur = ['#d64933', '#2f6fd1', '#e0a92e', '#3f9a4b'][idx % 4];
      var cabine = h('div', { style: 'position:relative;width:' + CW + 'px;height:' + (TH - 4) + 'px;background:' + kleur + ';border:2px solid #2b2e33;border-radius:' + (dir === 1 ? '4px 10px 10px 4px' : '10px 4px 4px 10px') + ';box-sizing:border-box' });
      cabine.appendChild(h('div', { style: 'position:absolute;top:4px;bottom:4px;' + (dir === 1 ? 'right' : 'left') + ':4px;width:9px;border-radius:3px;background:rgba(200,230,255,0.9)' }));
      el.appendChild(oplegger); el.appendChild(koppeling); el.appendChild(cabine);
      laag.appendChild(el);
      var v = { el: el, u: u, dir: dir, y: y };
      var start = dir === 1 ? -TWt - 10 : W + 10, mid = (W - TWt) / 2;
      zet(v, start, y); void el.offsetWidth;
      zet(v, mid, y, '', 1700, 'cubic-bezier(0.2,0.7,0.3,1)');
      huidig = null;
      later(function () { huidig = v; spaar.disabled = gooi.disabled = false; }, 1700);
    }
    function beslis(sparen) {
      var v = huidig; if (!v || af) return;
      huidig = null; spaar.disabled = gooi.disabled = true;
      var ok = sparen === v.u.klopt, mid = (W - TWt) / 2;
      if (sparen) {
        zet(v, v.dir === 1 ? W + 10 : -TWt - 10, v.y, '', 1300, 'cubic-bezier(0.6,0,0.9,0.6)');
        later(function () { v.el.remove(); }, 1350);
      } else {
        var naar = v.dir === 1 ? H - 52 : 6, cx = mid + TWt / 2 + v.dir * 26;
        zet(v, mid + v.dir * 26, naar, ' rotate(' + (v.dir * 24) + 'deg) scale(0.55)', 900, 'cubic-bezier(0.5,0,0.8,0.5)');
        later(function () { v.el.style.opacity = '0'; plons(cx, naar + TH / 2); }, 820);
        later(function () { v.el.remove(); }, 1500);
      }
      if (!ok) {
        af = true;
        later(function () {
          klaar(false, { juist: item.antwoord, bericht: sparen ? '“' + v.u.tekst + '” klopt niet en moest in het water.' : '“' + v.u.tekst + '” klopt wel en mocht blijven.' });
        }, 1500);
      } else later(volgende, sparen ? 900 : 1300);
    }
    function plons(x, y) {
      for (var k = 0; k < 3; k++) (function (k) {
        var e = s('ellipse', { cx: x, cy: y, rx: 4, ry: 2, fill: 'none', stroke: '#eef8ff', 'stroke-width': 2.5 }, fx);
        var t0 = performance.now();
        (function stap(nu) {
          var t = Math.min(1, ((nu || t0) - t0 - k * 140) / 900); if (t < 0) t = 0;
          e.setAttribute('rx', 4 + 46 * t); e.setAttribute('ry', 2 + 18 * t); e.setAttribute('opacity', 1 - t);
          if (t < 1) requestAnimationFrame(stap); else e.remove();
        })();
      })(k);
      for (var k = 0; k < 10; k++) (function (a) {
        var d = s('circle', { cx: x, cy: y, r: 2.5, fill: '#eef8ff' }, fx), t0 = performance.now();
        (function stap(nu) {
          var t = Math.min(1, ((nu || t0) - t0) / 600);
          d.setAttribute('cx', x + Math.cos(a) * 34 * t); d.setAttribute('cy', y + Math.sin(a) * 18 * t - 22 * t * (1 - t)); d.setAttribute('opacity', 1 - t);
          if (t < 1) requestAnimationFrame(stap); else d.remove();
        })();
      })(k * Math.PI / 5);
    }
    spaar.addEventListener('click', function () { beslis(true); });
    gooi.addEventListener('click', function () { beslis(false); });
    later(volgende, 300);
    return function () { af = true; timers.forEach(clearTimeout); };
  }

  /* 5. Auto's met getallen op een boogbrug, onder 45° bekeken met de as van de weg horizontaal:
   *    klik een auto met een getal in het juiste bereik */
  function autos(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var K = Math.SQRT1_2;   // 45°: diepte en hoogte worden allebei met cos 45° verkort
    var L = 300, f = 60, Wd = 60, DZ = 74, DT = 7, XR = 240, XS = 90, XA = 20, AW = 26;
    function Q(x, y, z) { return [x, K * (y - z)]; }
    function pts(a) { return a.map(function (p) { var q = Q(p[0], p[1], p[2]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
    var top = Q(0, -Wd / 2, DZ)[1] - 95, bodem = Q(0, Wd / 2, 0)[1] + 60;
    var svg = svgVeld((-XR) + ' ' + top.toFixed(1) + ' ' + (2 * XR) + ' ' + (bodem - top).toFixed(1), 'border-radius:var(--radius);background:#7aa862');
    function poly(a, fill, par, extra) { var o = { points: pts(a), fill: fill }; for (var k in extra || {}) o[k] = extra[k]; return s('polygon', o, par || svg); }
    function lijn(a, b, stroke, w, par) { var p = Q(a[0], a[1], a[2]), q = Q(b[0], b[1], b[2]); return s('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: stroke, 'stroke-width': w, 'stroke-linecap': 'round' }, par || svg); }
    function boogZ(x) { var u = 2 * x / L; return f * (1 - u * u); }
    function taludZ(x) { var a = Math.abs(x); return a <= L / 2 - 10 ? 0 : Math.min(DZ - DT, (a - (L / 2 - 10)) / XS * (DZ - DT)); }
    var Y0 = -900, Y1 = 900;
    // dalbodem met rivier (stroomt naar de kijker toe)
    poly([[-L / 2 + 10, Y0, 0], [L / 2 - 10, Y0, 0], [L / 2 - 10, Y1, 0], [-L / 2 + 10, Y1, 0]], '#86b46c');
    poly([[-L / 2 + 50, Y0, 0], [L / 2 - 50, Y0, 0], [L / 2 - 40, Y1, 0], [-L / 2 + 40, Y1, 0]], '#3d8fcf');
    var golf = s('g', { stroke: '#d6eefc', 'stroke-width': 1.4, fill: 'none', opacity: 0.55 }, svg);
    for (var gy = -260; gy < 160; gy += 34) for (var gx = -80; gx <= 80; gx += 54) {
      var a = Q(gx + (gy % 68 ? 20 : 0), gy, 0); s('path', { d: 'M' + a[0] + ',' + a[1] + ' q6,-4 12,0 t12,0' }, golf);
    }
    s('animateTransform', { attributeName: 'transform', type: 'translate', from: '0 -24', to: '0 24', dur: '3s', repeatCount: 'indefinite' }, golf);
    // taluds en plateaus aan beide zijden (met arcering zodat de helling leesbaar is)
    [-1, 1].forEach(function (sg) {
      var xa = sg * (L / 2 - 10), xb = sg * (L / 2 - 10 + XS);
      poly([[xa, Y0, 0], [xb, Y0, DZ - DT], [xb, Y1, DZ - DT], [xa, Y1, 0]], '#9a8f72');
      for (var yy = -300; yy < 200; yy += 16) lijn([xa, yy, 0], [xb, yy, DZ - DT], 'rgba(0,0,0,0.1)', 1.2);
      poly([[xb, Y0, DZ - DT], [sg * 2 * XR, Y0, DZ - DT], [sg * 2 * XR, Y1, DZ - DT], [xb, Y1, DZ - DT]], '#7fb069');
    });
    // boogribben met spandrelkolommen en funderingsblokken
    function boogrib(y, kleur, rand) {
      var d = '';
      for (var x = -L / 2; x <= L / 2 + 0.1; x += 10) { var p = Q(x, y, boogZ(x)); d += (d ? ' L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }
      for (var x2 = -L / 2 + 25; x2 < L / 2 - 15; x2 += 25) {
        var z = boogZ(x2); if (DZ - DT - z < 5) continue;
        lijn([x2, y, z], [x2, y, DZ - DT], rand, 7); lijn([x2, y, z], [x2, y, DZ - DT], kleur, 4.5);
      }
      s('path', { d: d, fill: 'none', stroke: rand, 'stroke-width': 12, 'stroke-linejoin': 'round' }, svg);
      s('path', { d: d, fill: 'none', stroke: kleur, 'stroke-width': 8, 'stroke-linejoin': 'round' }, svg);
    }
    boogrib(-Wd / 2 + 8, '#c9c2b2', '#7e776b');
    boogrib(Wd / 2 - 8, '#e4ddcf', '#7e776b');
    [-1, 1].forEach(function (sg) {
      var x0 = sg * L / 2 - 14, x1 = sg * L / 2 + 14;
      poly([[x0, Wd / 2 + 2, 0], [x1, Wd / 2 + 2, 0], [x1, Wd / 2 + 2, 16], [x0, Wd / 2 + 2, 16]], '#b5afa2', null, { stroke: '#7e776b', 'stroke-width': 1 });
      poly([[x0, -Wd / 2 - 2, 16], [x1, -Wd / 2 - 2, 16], [x1, Wd / 2 + 2, 16], [x0, Wd / 2 + 2, 16]], '#cfc9bc', null, { stroke: '#7e776b', 'stroke-width': 1 });
    });
    // landhoofden: betonnen wanden waarop het dek aan beide uiteinden steunt, met vleugelmuren
    [-1, 1].forEach(function (sg) {
      var xi = sg * (L / 2 + XA), xo = sg * (L / 2 + XA + AW), zb = taludZ(xi), yv = Wd / 2 + 3;
      poly([[xi, yv, zb - 4], [xo, yv, taludZ(xo) - 4], [xo, yv, DZ - DT], [xi, yv, DZ - DT]], '#d2ccbf', null, { stroke: '#7e776b', 'stroke-width': 1.5 });
      poly([[xo, yv, DZ - DT], [xo + sg * 30, yv + 14, DZ - DT], [xo + sg * 30, yv + 14, DZ - DT - 8], [xo, yv, DZ - DT - 12]], '#c2bcae', null, { stroke: '#7e776b', 'stroke-width': 1 });
      for (var zz = zb + 6; zz < DZ - DT - 2; zz += 9) lijn([xi, yv, zz], [xo, yv, Math.max(zz, taludZ(xo))], 'rgba(0,0,0,0.12)', 1);
      lijn([xi, yv, DZ - DT - 2], [xi + sg * 6, yv, DZ - DT - 2], '#55524b', 3);
    });
    // brugdek met rijstroken
    poly([[-2 * XR, Wd / 2, DZ], [2 * XR, Wd / 2, DZ], [2 * XR, Wd / 2, DZ - DT], [-2 * XR, Wd / 2, DZ - DT]], '#c9c3b5', null, { stroke: '#8a8377', 'stroke-width': 1 });
    poly([[-2 * XR, -Wd / 2, DZ], [2 * XR, -Wd / 2, DZ], [2 * XR, Wd / 2, DZ], [-2 * XR, Wd / 2, DZ]], '#5b6068');
    for (var x = -XR; x < XR; x += 34) lijn([x, 0, DZ], [x + 18, 0, DZ], '#ffffff', 2.5);
    lijn([-XR, -Wd / 2 + 3, DZ], [XR, -Wd / 2 + 3, DZ], '#ffffff', 1.5);
    lijn([-XR, Wd / 2 - 3, DZ], [XR, Wd / 2 - 3, DZ], '#ffffff', 1.5);
    function leuning(y, par) {
      var g = s('g', null, par || svg);
      for (var x = -XR; x <= XR; x += 16) lijn([x, y, DZ], [x, y, DZ + 9], '#eef0f2', 1.4, g);
      lijn([-XR, y, DZ + 9], [XR, y, DZ + 9], '#eef0f2', 2.2, g);
    }
    leuning(-Wd / 2);
    var verLaag = s('g', null, svg), dichtLaag = s('g', null, svg);
    leuning(Wd / 2);
    veld.appendChild(svg);
    // auto's (rechts rijden: naar rechts op de verre rijstrook, naar links op de dichte)
    var lo = item.bereik[0], hi = item.bereik[1], wagens = [], raf, laatste = 0, teller = 0, gedaan = false;
    var kleuren = ['#e0533d', '#3d7be0', '#f0b429', '#43a047', '#9c5fd1', '#ef7d2a'];
    function tint(hex, k) { var n = parseInt(hex.slice(1), 16); return 'rgb(' + Math.min(255, ((n >> 16) * k) | 0) + ',' + Math.min(255, (((n >> 8) & 255) * k) | 0) + ',' + Math.min(255, ((n & 255) * k) | 0) + ')'; }
    function tekenAuto(c) {
      var g = c.g, d = c.dir, yc = c.y, Z = DZ, yn = yc + 11, yf = yc - 11, kl = c.kleur;
      function X(x) { return d * x; }
      s('ellipse', { cx: 0, cy: Q(0, yc + 4, Z)[1], rx: 30, ry: 9, fill: 'rgba(0,0,0,0.28)' }, g);
      // wielen (verre kant even zichtbaar, dichte kant volledig)
      [-16, 16].forEach(function (x) { var p = Q(X(x), yf, Z + 5); s('ellipse', { cx: p[0], cy: p[1], rx: 6, ry: 4.5, fill: '#1b1c1e' }, g); });
      // carrosserie: bovenvlak en dichte zijkant
      poly([[X(-27), yf, Z + 13], [X(27), yf, Z + 13], [X(27), yn, Z + 13], [X(-27), yn, Z + 13]], tint(kl, 1.12), g);
      var zij = 'M' + Q(X(-27), yn, Z + 4).join(',') + ' L' + Q(X(27), yn, Z + 4).join(',') + ' L' + Q(X(28), yn, Z + 11).join(',') + ' Q' + Q(X(28), yn, Z + 14).join(',') + ' ' + Q(X(24), yn, Z + 14).join(',') +
        ' L' + Q(X(-25), yn, Z + 14).join(',') + ' Q' + Q(X(-28), yn, Z + 14).join(',') + ' ' + Q(X(-28), yn, Z + 10).join(',') + ' Z';
      s('path', { d: zij, fill: kl, stroke: tint(kl, 0.55), 'stroke-width': 1.2 }, g);
      // cabine met ramen
      poly([[X(-12), yn - 2, Z + 14], [X(9), yn - 2, Z + 14], [X(4), yn - 2, Z + 22], [X(-10), yn - 2, Z + 22]], tint(kl, 0.85), g, { stroke: tint(kl, 0.55), 'stroke-width': 1 });
      poly([[X(-10), yn - 2, Z + 15.5], [X(-2), yn - 2, Z + 15.5], [X(-2), yn - 2, Z + 20.5], [X(-9), yn - 2, Z + 20.5]], '#bfe3fb', g);
      poly([[X(0), yn - 2, Z + 15.5], [X(7), yn - 2, Z + 15.5], [X(3.5), yn - 2, Z + 20.5], [X(0), yn - 2, Z + 20.5]], '#bfe3fb', g);
      poly([[X(-10), yf + 2, Z + 22], [X(4), yf + 2, Z + 22], [X(4), yn - 2, Z + 22], [X(-10), yn - 2, Z + 22]], tint(kl, 1.2), g, { stroke: tint(kl, 0.55), 'stroke-width': 1 });
      poly([[X(4), yf + 2, Z + 22], [X(9), yf + 1, Z + 14], [X(9), yn - 1, Z + 14], [X(4), yn - 2, Z + 22]], '#9fd0f2', g);
      // dichte wielen, lichten
      [-16, 16].forEach(function (x) {
        var p = Q(X(x), yn + 0.5, Z + 5);
        s('ellipse', { cx: p[0], cy: p[1], rx: 6.5, ry: 5, fill: '#1b1c1e' }, g);
        s('ellipse', { cx: p[0], cy: p[1], rx: 3, ry: 2.3, fill: '#c3c6cb' }, g);
      });
      var vl = Q(X(26.5), yn, Z + 10), al = Q(X(-27.5), yn, Z + 10);
      s('ellipse', { cx: vl[0], cy: vl[1], rx: 2.2, ry: 2, fill: '#fff3a3' }, g);
      s('ellipse', { cx: al[0], cy: al[1], rx: 2, ry: 2, fill: '#e53935' }, g);
      var m = Q(X(-3), yc, Z + 22);
      s('circle', { cx: 0, cy: m[1] - 6, r: 26, fill: 'transparent' }, g);
      if (c.n !== null) {
        c.badge = s('rect', { x: m[0] - 17, y: m[1] - 20, width: 34, height: 22, rx: 11, fill: '#fff', stroke: '#1d1f24', 'stroke-width': 1.8 }, g);
        s('text', { x: m[0], y: m[1] - 3, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 'bold', fill: '#1d1f24', text: String(c.n) }, g);
      }
    }
    function nieuw() {
      var naarRechts = teller % 2 === 1; teller++;
      var n = null;
      if (Math.random() < 0.75) n = (teller % 3 === 0) ? lo + Math.floor(Math.random() * (hi - lo + 1)) : item.min + Math.floor(Math.random() * (item.max - item.min + 1));
      var g = s('g', { style: 'cursor:pointer' }, naarRechts ? verLaag : dichtLaag);
      var car = { g: g, x: naarRechts ? -XR - 40 : XR + 40, y: naarRechts ? -Wd / 4 : Wd / 4, dir: naarRechts ? 1 : -1, n: n, kleur: kleuren[teller % kleuren.length] };
      car.v = car.dir * (2 * XR + 80) / (4.8 + Math.random() * 1.6);
      g.addEventListener('click', function () {
        if (gedaan || car.n === null) return;
        gedaan = true;
        var ok = car.n >= lo && car.n <= hi;
        car.badge.setAttribute('stroke', ok ? '#1e8e3e' : '#c62828'); car.badge.setAttribute('stroke-width', 4);
        setTimeout(function () { klaar(ok, { juist: item.antwoord, bericht: 'Jij koos f = ' + car.n + ' m.' }); }, 500);
      });
      tekenAuto(car); plaats(car); wagens.push(car);
    }
    function plaats(c) { c.g.setAttribute('transform', 'translate(' + c.x.toFixed(2) + ',0)'); }
    var vorige = performance.now();
    function tik(nu) {
      var dt = Math.min(0.05, (nu - vorige) / 1000); vorige = nu;
      if (!gedaan) {
        if (nu - laatste > 900) { nieuw(); laatste = nu; }
        wagens = wagens.filter(function (c) {
          c.x += c.v * dt;
          if (c.x < -XR - 60 || c.x > XR + 60) { c.g.remove(); return false; }
          plaats(c); return true;
        });
      }
      raf = requestAnimationFrame(tik);
    }
    raf = requestAnimationFrame(tik);
    return function () { cancelAnimationFrame(raf); };
  }

  /* 6. Brede verticale schuifregelaar met maatstreepjes */
  function verticaal(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    // lager als er ook een rekenmachine onder staat, zodat alles op een gsm-scherm past zonder te klein te worden
    var metRm = item.rekenmachine === true || ((window.SPEL_CONFIG || {}).rekenmachine || []).indexOf(item.id) >= 0;
    var H = metRm ? 200 : 280, waarde = item.startwaarde !== undefined ? item.startwaarde : item.min;
    var rij = h('div', { style: 'display:flex;gap:1.5rem;align-items:center;justify-content:center;margin:0.5rem 0' });
    var spoor = h('div', { style: 'position:relative;width:110px;height:' + H + 'px;touch-action:none;cursor:pointer' });
    spoor.appendChild(h('div', { style: 'position:absolute;left:62px;top:0;bottom:0;width:28px;border-radius:14px;background:var(--timer-achtergrond)' }));
    var vul = h('div', { style: 'position:absolute;left:62px;bottom:0;width:28px;border-radius:14px;background:var(--primair)' });
    spoor.appendChild(vul);
    for (var v = item.min; v <= item.max + 1e-9; v += item.stap) {
      var y = H - (v - item.min) / (item.max - item.min) * H, groot = Math.round(v) % 10 === 0;
      spoor.appendChild(h('div', { style: 'position:absolute;left:' + (groot ? 36 : 46) + 'px;width:' + (groot ? 22 : 12) + 'px;height:2px;background:var(--tekst-zacht);top:' + (y - 1) + 'px' }));
      if (groot) spoor.appendChild(h('div', { text: String(Math.round(v)), style: 'position:absolute;left:0;width:32px;text-align:right;font-size:0.8rem;color:var(--tekst-zacht);top:' + (y - 9) + 'px' }));
    }
    var greep = h('div', { style: 'position:absolute;left:52px;width:48px;height:22px;border-radius:11px;background:var(--accent);box-shadow:0 2px 5px rgba(0,0,0,0.35)' });
    spoor.appendChild(greep);
    var uit = h('div', { style: 'font-size:2.2rem;font-weight:bold;min-width:6rem;text-align:center' });
    var balk = h('div', { style: 'width:120px;display:grid;gap:0.3rem;font-size:0.9rem' });
    var bBoog = h('div', { style: 'background:var(--primair);color:var(--primair-tekst);padding:0.3rem;border-radius:0.4rem;text-align:center' });
    var bDek = h('div', { style: 'background:var(--stuk);padding:0.3rem;border-radius:0.4rem;text-align:center' });
    balk.appendChild(bBoog); balk.appendChild(bDek);
    function zet(val) {
      waarde = Math.max(item.min, Math.min(item.max, Math.round((val - item.min) / item.stap) * item.stap + item.min));
      var f = (waarde - item.min) / (item.max - item.min);
      greep.style.top = (H - f * H - 11) + 'px'; vul.style.height = (f * H) + 'px';
      uit.textContent = getal(waarde) + ' ' + item.eenheid;
      bBoog.textContent = 'Boog ' + getal(waarde) + ' %'; bDek.textContent = 'Dek ' + getal(100 - waarde) + ' %';
    }
    function uitY(ev) { var r = spoor.getBoundingClientRect(); zet(item.min + (1 - (ev.clientY - r.top) / H) * (item.max - item.min)); }
    var bezig = false;
    spoor.addEventListener('pointerdown', function (ev) { bezig = true; spoor.setPointerCapture(ev.pointerId); uitY(ev); });
    spoor.addEventListener('pointermove', function (ev) { if (bezig) uitY(ev); });
    spoor.addEventListener('pointerup', function () { bezig = false; });
    rij.appendChild(spoor); rij.appendChild(h('div', { style: 'display:grid;gap:0.8rem;justify-items:center' }, uit, balk));
    veld.appendChild(rij); zet(waarde);
    var b = knop('Bevestig'); veld.appendChild(b);
    b.addEventListener('click', function () { klaar(binnen(item, waarde), { juist: juistTekstSchuif(item) }); });
  }

  /* 7. Roulette: tik om het balletje te gooien; het rolt ongeveer 5 s over het bord en valt in het vakje
   *    dat onder de wijzer stond op het moment van de tik. Het getal wordt pas bekend als de bal stilligt. */
  function roulette(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var N = item.max - item.min + 1, getallen = [];
    for (var i = 0; i < N; i++) getallen.push(item.min + i);
    getallen = Spel.schud(getallen);
    var groen = (getallen.indexOf(item.juist) + 1 + Math.floor(Math.random() * (N - 2))) % N;
    var c = h('canvas', { width: 640, height: 660, style: 'width:min(100%,340px);display:block;margin:0 auto;cursor:pointer;touch-action:manipulation' });
    var uit = h('p', { text: 'Tik op de roulette om het balletje te gooien', style: 'text-align:center;font-weight:bold;margin:0.4rem 0;min-height:1.5em' });
    veld.appendChild(c); veld.appendChild(uit);
    var ctx = c.getContext('2d'), W = 2 * Math.PI / N, CX = 320, CY = 340, theta = Math.random() * 2 * Math.PI;
    var w0 = 2 * Math.PI * item.toeren, wEind = w0 * 0.35, tau = 1.6, RT = 303, RP = 197, T1 = 3.6, T = 5;
    var kleur = function (i) { return i === groen ? '#1e8e3e' : (i % 2 ? '#1d1f24' : '#c62828'); };
    var donker = function (i) { return i === groen ? '#13652b' : (i % 2 ? '#0c0d10' : '#8e1c1c'); };
    function teken(bal) {
      ctx.clearRect(0, 0, 640, 660);
      // vaste houten rand met balbaan
      var g = ctx.createRadialGradient(CX, CY, 285, CX, CY, 322);
      g.addColorStop(0, '#3e2611'); g.addColorStop(0.5, '#8a5a2b'); g.addColorStop(1, '#4a2e15');
      ctx.beginPath(); ctx.arc(CX, CY, 322, 0, 2 * Math.PI); ctx.arc(CX, CY, 290, 0, 2 * Math.PI, true); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); ctx.arc(CX, CY, RT, 0, 2 * Math.PI); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 14; ctx.stroke();
      ctx.save(); ctx.translate(CX, CY); ctx.rotate(theta);
      for (var i = 0; i < N; i++) {
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 290, i * W, (i + 1) * W); ctx.closePath();
        ctx.fillStyle = kleur(i); ctx.fill();
        ctx.strokeStyle = '#d9c38a'; ctx.lineWidth = 2; ctx.stroke();
        ctx.save(); ctx.rotate((i + 0.5) * W); ctx.translate(258, 0); ctx.rotate(Math.PI / 2);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(String(getallen[i]), 0, 8);
        ctx.restore();
        // vakjes waarin de bal valt
        ctx.beginPath(); ctx.arc(0, 0, 222, i * W, (i + 1) * W); ctx.arc(0, 0, 172, (i + 1) * W, i * W, true); ctx.closePath();
        ctx.fillStyle = donker(i); ctx.fill();
        ctx.beginPath(); ctx.moveTo(172 * Math.cos(i * W), 172 * Math.sin(i * W)); ctx.lineTo(222 * Math.cos(i * W), 222 * Math.sin(i * W));
        ctx.strokeStyle = '#e8d49a'; ctx.lineWidth = 3; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(0, 0, 222, 0, 2 * Math.PI); ctx.strokeStyle = '#e8d49a'; ctx.lineWidth = 2; ctx.stroke();
      var kg = ctx.createRadialGradient(0, 0, 20, 0, 0, 172);
      kg.addColorStop(0, '#a87444'); kg.addColorStop(1, '#5e3b1c');
      ctx.beginPath(); ctx.arc(0, 0, 172, 0, 2 * Math.PI); ctx.fillStyle = kg; ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, 40, 0, 2 * Math.PI); ctx.fillStyle = '#d9c38a'; ctx.fill();
      for (var k = 0; k < 4; k++) { ctx.save(); ctx.rotate(k * Math.PI / 2); ctx.fillStyle = '#d9c38a'; ctx.fillRect(-5, -110, 10, 75); ctx.restore(); }
      ctx.restore();
      // wijzer
      ctx.beginPath(); ctx.moveTo(300, 4); ctx.lineTo(340, 4); ctx.lineTo(320, 50); ctx.closePath();
      ctx.fillStyle = '#f2b705'; ctx.fill(); ctx.strokeStyle = '#1d1f24'; ctx.lineWidth = 3; ctx.stroke();
      if (bal) {
        var bx = CX + bal.r * Math.cos(bal.phi), by = CY + bal.r * Math.sin(bal.phi);
        ctx.beginPath(); ctx.arc(bx + 3, by + 4, 11, 0, 2 * Math.PI); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
        var bg = ctx.createRadialGradient(bx - 4, by - 4, 1, bx, by, 12);
        bg.addColorStop(0, '#ffffff'); bg.addColorStop(1, '#b9bcc2');
        ctx.beginPath(); ctx.arc(bx, by, 11, 0, 2 * Math.PI); ctx.fillStyle = bg; ctx.fill();
      }
    }
    function vakOnderWijzer(th) { var phi = ((-Math.PI / 2 - th) % (2 * Math.PI) + 4 * Math.PI) % (2 * Math.PI); return Math.floor(phi / W); }
    function mod(a, m) { return ((a % m) + m) % m; }
    var raf, vorige = performance.now(), worp = null, gemeld = false;
    function thetaOp(t) { return worp.th0 + wEind * t + (w0 - wEind) * tau * (1 - Math.exp(-t / tau)); }
    function tik(nu) {
      var bal = null;
      if (!worp) { theta += w0 * (nu - vorige) / 1000; vorige = nu; }
      else {
        var t = (nu - worp.t0) / 1000;
        theta = thetaOp(t);
        if (t < T1) {
          var sT = t / T1, g = 1 - (1 - sT) * (1 - sT);
          var r = RT - (sT > 0.8 ? 18 * (sT - 0.8) / 0.2 : 0);
          bal = { phi: worp.phi0 - worp.D1 * g, r: r };
        } else if (t < T) {
          var u = (t - T1) / (T - T1);
          var psi = worp.psiT + worp.delta * (1 - u) * Math.exp(-2 * u) * Math.cos(2.5 * Math.PI * u);
          var rr = RP + (RT - 18 - RP) * Math.pow(1 - u, 1.3) * Math.abs(Math.cos(3 * Math.PI * u));
          bal = { phi: theta + psi, r: rr };
        } else {
          bal = { phi: theta + worp.psiT, r: RP };
          if (!gemeld) {
            gemeld = true;
            var n = getallen[worp.vak];
            uit.textContent = 'Het balletje ligt op ' + n + '.';
            setTimeout(function () { klaar(n === item.juist, { juist: item.antwoord, bericht: 'Het balletje viel op ' + n + '.' }); }, 1400);
          }
        }
      }
      teken(bal); raf = requestAnimationFrame(tik);
    }
    c.addEventListener('click', function () {
      if (worp) return;
      var vak = vakOnderWijzer(theta);
      worp = { t0: performance.now(), th0: theta, vak: vak, psiT: (vak + 0.5) * W, delta: 2.2 * W, phi0: -Math.PI / 2 };
      var phi1 = thetaOp(T1) + worp.psiT + worp.delta;
      worp.D1 = mod(worp.phi0 - phi1, 2 * Math.PI) + 3 * 2 * Math.PI;
      uit.textContent = 'Het balletje rolt …';
    });
    raf = requestAnimationFrame(tik);
    return function () { cancelAnimationFrame(raf); };
  }

  /* 8. Hangbrug met een pyloon die meegroeit */
  function pyloon(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var svg = svgVeld('0 0 640 270'), g = s('g', null, svg);
    var yd = 215, xa = 40, xp1 = 170, xp2 = 470, xb = 600, vy = 0.5;
    function teken(hm) {
      g.innerHTML = '';
      var top = yd - hm * vy, laag = Math.min(yd - 6, top + 1);
      s('rect', { x: 0, y: yd + 18, width: 640, height: 52, fill: '#2f7fb8', opacity: 0.35 }, g);
      [xp1, xp2].forEach(function (x) { s('rect', { x: x - 6, y: top, width: 12, height: yd + 40 - top, fill: 'var(--tekst-zacht)' }, g); });
      s('rect', { x: xa - 14, y: yd - 8, width: 28, height: 26, fill: 'var(--rand)' }, g);
      s('rect', { x: xb - 14, y: yd - 8, width: 28, height: 26, fill: 'var(--rand)' }, g);
      var midden = (xp1 + xp2) / 2, sag = laag;
      var kabel = 'M' + xa + ' ' + (yd - 4) + ' Q' + ((xa + xp1) / 2) + ' ' + ((yd - 4 + top) / 2 + (yd - top) * 0.08) + ' ' + xp1 + ' ' + top +
        ' Q' + midden + ' ' + (2 * sag - top) + ' ' + xp2 + ' ' + top +
        ' Q' + ((xp2 + xb) / 2) + ' ' + ((yd - 4 + top) / 2 + (yd - top) * 0.08) + ' ' + xb + ' ' + (yd - 4);
      for (var x = xp1 + 25; x < xp2; x += 25) {
        var t = (x - xp1) / (xp2 - xp1), yk = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * (2 * sag - top) + t * t * top;
        if (yk < yd - 1) s('line', { x1: x, y1: yk, x2: x, y2: yd, stroke: 'var(--tekst-zacht)', 'stroke-width': 1 }, g);
      }
      s('path', { d: kabel, fill: 'none', stroke: 'var(--primair)', 'stroke-width': 3 }, g);
      s('rect', { x: 20, y: yd, width: 600, height: 7, fill: 'var(--tekst)' }, g);
      s('line', { x1: xp1, y1: yd + 14, x2: xp2, y2: yd + 14, stroke: 'var(--tekst)', 'stroke-width': 1 }, g);
      s('text', { x: midden, y: yd + 30, 'text-anchor': 'middle', 'font-size': 13, fill: 'var(--tekst)', text: '1200 m' }, g);
      if (hm > 0) {
        s('line', { x1: xp2 + 22, y1: yd, x2: xp2 + 22, y2: top, stroke: 'var(--tekst)', 'stroke-width': 1.5 }, g);
        s('text', { x: xp2 + 28, y: (yd + top) / 2 + 4, 'font-size': 13, fill: 'var(--tekst)', text: getal(hm) + ' m' }, g);
      }
    }
    var r = schuif(item, teken); veld.appendChild(svg); veld.appendChild(r.el); r.zet();
    var b = knop('Bevestig'); veld.appendChild(b);
    b.addEventListener('click', function () { klaar(binnen(item, r.waarde()), { juist: juistTekstSchuif(item) }); });
  }

  /* 9. Bouwvolgorde van een hangbrug: elke juiste stap bouwt de brug verder */
  function bouwHangbrug(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var svg = svgVeld('0 0 640 230'), yd = 170, xp1 = 170, xp2 = 470, top = 50;
    s('rect', { x: 0, y: yd + 16, width: 640, height: 50, fill: '#2f7fb8', opacity: 0.35 }, svg);
    s('rect', { x: 0, y: yd + 6, width: 40, height: 60, fill: 'var(--rand)' }, svg);
    s('rect', { x: 600, y: yd + 6, width: 40, height: 60, fill: 'var(--rand)' }, svg);
    var fasen = [0, 1, 2, 3, 4].map(function () { return s('g', { style: 'opacity:0;transform:translateY(30px);transition:opacity 0.8s,transform 0.8s' }, svg); });
    [xp1, xp2].forEach(function (x) { s('rect', { x: x - 7, y: top, width: 14, height: yd + 50 - top, fill: 'var(--tekst-zacht)' }, fasen[0]); });
    var sag = yd - 8;
    s('path', { d: 'M30 ' + (yd + 2) + ' L' + xp1 + ' ' + top + ' Q320 ' + (2 * sag - top) + ' ' + xp2 + ' ' + top + ' L610 ' + (yd + 2), fill: 'none', stroke: 'var(--primair)', 'stroke-width': 3 }, fasen[1]);
    for (var x = xp1 + 20; x < xp2; x += 20) {
      var t = (x - xp1) / (xp2 - xp1), yk = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * (2 * sag - top) + t * t * top;
      s('line', { x1: x, y1: yk, x2: x, y2: yd, stroke: 'var(--tekst-zacht)', 'stroke-width': 1.2 }, fasen[2]);
    }
    for (var m = -3; m < 3; m++) s('rect', { x: 320 + m * 36 + 2, y: yd, width: 32, height: 8, fill: 'var(--accent)', transform: 'rotate(' + (m < 0 ? 2 : -2) + ' ' + (320 + m * 36 + 18) + ' ' + yd + ')' }, fasen[3]);
    s('rect', { x: 30, y: yd, width: 580, height: 8, fill: 'var(--tekst)' }, fasen[4]);
    veld.appendChild(svg);
    var n = item.stappen.length, idx = Spel.schud(item.stappen.map(function (_, i) { return i; })), volgende = 0;
    var lijst = h('div', { class: 'opties volgorde' });
    idx.forEach(function (i) {
      var nr = h('span', { class: 'stap-nr' }), b = h('button', { class: 'optie stap', type: 'button' }, nr, h('span', { text: item.stappen[i] }));
      b.addEventListener('click', function () {
        if (b.disabled) return;
        if (i === volgende) {
          b.disabled = true; b.classList.add('is-juist'); nr.textContent = (volgende + 1) + '.';
          var f = fasen[Math.min(volgende, 4)]; f.style.opacity = '1'; f.style.transform = 'translateY(0)';
          volgende++;
          if (volgende === n) setTimeout(function () { klaar(true); }, 900);
        } else { b.classList.add('is-fout'); klaar(false); }
      });
      lijst.appendChild(b);
    });
    veld.appendChild(lijst);
  }

  /* 10. Beton storten op het dek en dan het gewicht instellen */
  function betonStorten(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var R = 2, B = item.breedte * R, L = item.lengte * R, cel = 5;
    var svg = svgVeld('0 0 ' + (L * cel + 20) + ' ' + (B * cel + 34), 'cursor:crosshair');
    s('rect', { x: 10, y: 10, width: L * cel, height: B * cel, fill: 'var(--vlak)', stroke: 'var(--tekst)', 'stroke-width': 2 }, svg);
    for (var k = 0; k <= L; k += 10 * R) s('line', { x1: 10 + k * cel, y1: 10, x2: 10 + k * cel, y2: 10 + B * cel, stroke: 'var(--rand)', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, svg);
    s('text', { x: 10 + L * cel / 2, y: B * cel + 30, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--tekst-zacht)', text: item.lengte + ' m × ' + item.breedte + ' m' }, svg);
    var laag = s('g', null, svg), vol = {}, n = 0;
    var tel = h('p', { style: 'text-align:center;font-weight:bold;margin:0.3rem 0;min-height:1.5em', text: 'Gestort: 0 m² · 0 m³ beton' });
    function stort(ev) {
      var p = svgPunt(svg, ev), ci = Math.floor((p.x - 10) / cel), cj = Math.floor((p.y - 10) / cel);
      for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
        var i = ci + a, j = cj + b, sleutel = i + ',' + j;
        if (i < 0 || j < 0 || i >= L || j >= B || vol[sleutel]) continue;
        vol[sleutel] = 1; n++;
        s('rect', { x: 10 + i * cel, y: 10 + j * cel, width: cel + 0.4, height: cel + 0.4, fill: '#9a9a96', 'shape-rendering': 'crispEdges' }, laag);
      }
      var opp = n / (R * R); tel.textContent = 'Gestort: ' + getal(opp, n % 4 === 0 ? 0 : (n % 2 === 0 ? 1 : 2)) + ' m² · ' + getal(opp * item.dikte, 1) + ' m³ beton';
    }
    svg.addEventListener('pointermove', stort); svg.addEventListener('pointerdown', stort);
    veld.appendChild(svg); veld.appendChild(tel);
    var r = schuif(item); veld.appendChild(r.el); r.zet();
    var knopB = knop('Bevestig'); veld.appendChild(knopB);
    knopB.addEventListener('click', function () { klaar(binnen(item, r.waarde()), { juist: juistTekstSchuif(item) }); });
  }

  /* 11. Woorden naar de open plekken in een zin slepen */
  function woordenSlepen(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var stukken = item.zin.split('___'), plekken = [], gekozen = null;
    var zin = h('p', { style: 'font-size:1.15rem;line-height:2.6;margin:0.4rem 0' });
    stukken.forEach(function (t, i) {
      zin.appendChild(document.createTextNode(t));
      if (i < stukken.length - 1) {
        var p = h('span', { class: 'doel', style: 'display:inline-flex;min-width:7.5rem;min-height:2.2rem;padding:0 0.4rem;vertical-align:middle;align-items:center;justify-content:center;margin:0 0.2rem' });
        p.woord = null; plekken.push(p); zin.appendChild(p);
        p.addEventListener('click', function () {
          if (p.woord) { terug(p); return; }
          if (gekozen) zet(gekozen, p);
        });
      }
    });
    var bank = h('div', { style: 'display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:center;margin:0.6rem 0' });
    var klaarKnop = knop('Klaar'); klaarKnop.disabled = true;
    function maakStuk(w) {
      var st = h('button', { type: 'button', class: 'stuk', text: w, style: 'border:none;padding:0.5rem 0.8rem;font-size:1rem;touch-action:none;cursor:grab' });
      st.woord = w;
      st.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        var r = st.getBoundingClientRect(), dx = ev.clientX - r.left, dy = ev.clientY - r.top, bewogen = false;
        st.setPointerCapture(ev.pointerId);
        function mv(e) {
          if (!bewogen && Math.abs(e.clientX - ev.clientX) + Math.abs(e.clientY - ev.clientY) < 6) return;
          bewogen = true;
          st.style.position = 'fixed'; st.style.left = (e.clientX - dx) + 'px'; st.style.top = (e.clientY - dy) + 'px'; st.style.zIndex = 50;
          st.classList.add('sleept');
          plekken.forEach(function (p) { var q = p.getBoundingClientRect(); p.classList.toggle('hover', e.clientX > q.left && e.clientX < q.right && e.clientY > q.top && e.clientY < q.bottom); });
        }
        function op(e) {
          st.removeEventListener('pointermove', mv); st.removeEventListener('pointerup', op);
          st.style.position = ''; st.style.left = ''; st.style.top = ''; st.style.zIndex = ''; st.classList.remove('sleept');
          plekken.forEach(function (p) { p.classList.remove('hover'); });
          if (!bewogen) { kies(st); return; }
          var doel = plekken.find(function (p) { var q = p.getBoundingClientRect(); return e.clientX > q.left && e.clientX < q.right && e.clientY > q.top && e.clientY < q.bottom; });
          if (doel) zet(st, doel);
        }
        st.addEventListener('pointermove', mv); st.addEventListener('pointerup', op);
      });
      return st;
    }
    function kies(st) { if (gekozen) gekozen.style.outline = ''; gekozen = gekozen === st ? null : st; if (gekozen) gekozen.style.outline = '3px solid var(--primair)'; }
    function zet(st, p) {
      if (p.woord) terug(p);
      st.style.outline = ''; gekozen = null;
      p.woord = st.woord; p.textContent = st.woord; p.style.fontWeight = 'bold'; p.stuk = st; st.remove();
      klaarKnop.disabled = plekken.some(function (q) { return !q.woord; });
    }
    function terug(p) {
      bank.appendChild(p.stuk); p.woord = null; p.stuk = null; p.textContent = ''; klaarKnop.disabled = true;
    }
    Spel.schud(item.woorden.concat(item.extra)).forEach(function (w) { bank.appendChild(maakStuk(w)); });
    veld.appendChild(zin); veld.appendChild(bank); veld.appendChild(klaarKnop);
    klaarKnop.addEventListener('click', function () {
      var ok = plekken.every(function (p, i) { return p.woord === item.woorden[i]; });
      klaar(ok, { juist: item.antwoord, bericht: 'Jouw zin: ' + plekken.map(function (p) { return p.woord; }).join(' / ') + '.' });
    });
  }

  /* 12. Schuifregelaar met de rekenmachine die tegenwerkt (gedeeld: js/rekenmachine.js) */
  function rekenmachine(item, veld, klaar) {
    klaar = eenmaal(klaar); vraag(item, veld);
    var r = schuif(item); veld.appendChild(r.el); r.zet();
    var rm = Spel.rekenmachine(); veld.appendChild(rm.el);
    var b = knop('Bevestig'); veld.appendChild(b);
    b.addEventListener('click', function () { klaar(binnen(item, r.waarde()), { juist: juistTekstSchuif(item) }); });
    return function () { rm.opruim(); };
  }

  return {
    vakwerkHoogte: vakwerkHoogte, hoekBereik: hoekBereik, toetsenbord: toetsenbord,
    schutter: schutter,
    vrachtwagens: vrachtwagens,
    autos: autos, verticaal: verticaal, roulette: roulette, pyloon: pyloon,
    bouwHangbrug: bouwHangbrug, betonStorten: betonStorten, woordenSlepen: woordenSlepen, rekenmachine: rekenmachine
  };
})();

Spel.registreer([
  {
    "id": "kidd-xiv-001-welk-belangrijk-voordeel-heeft",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIV Vakwerkbrug: Welk belangrijk voordeel heeft de stalen vakwerkbrug ondanks het industriële uiterlijk?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "De staven zijn hoofdzakelijk op trek of druk belast, dus het materiaal wordt efficiënt gebruikt.",
    "bron": "Syllabus H XIV, fig. 14.1",
    "illustratie": "img/kidd-fig14-1.png",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Ondanks het industriële uitzicht is de vakwerkbrug vooral interessant omwille van haar economie.",
        "klopt": true
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt: laten staan."
  },
  {
    "id": "kidd-xiv-002-welk-vakwerktype-moderne-bruggen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Welk vakwerktype wordt in moderne bruggen haast uitsluitend gebruikt?",
    "instructie": "Kies!",
    "vraag": "Welk vakwerktype wordt in moderne bruggen haast uitsluitend gebruikt?",
    "opties": [
      "De Warrenligger",
      "De Howeligger",
      "De Prattligger",
      "De Andreaskruisligger"
    ],
    "juist": 0,
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-003-kiest-moderne-vakwerkbruggen-warrenligger",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Waarom kiest men in moderne vakwerkbruggen voor de Warrenligger?",
    "instructie": "Kies!",
    "vraag": "Waarom kiest men in moderne vakwerkbruggen voor de Warrenligger?",
    "opties": [
      "Minimum aan wandstaven en verbindingen",
      "Alle diagonalen zijn op trek belast",
      "Geen secundaire momenten",
      "Geen knikgevaar in de wandstaven"
    ],
    "juist": 0,
    "tijd": 20,
    "afbeelding": "img/kidd-fig14-3.png",
    "bron": "Syllabus H XIV, fig. 14.3"
  },
  {
    "id": "kidd-xiv-004-evolutie-belangrijk-gedrukte-bovenregel",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Welke evolutie is belangrijk voor de gedrukte bovenregel van vakwerkliggers?",
    "instructie": "Vul aan!",
    "vraag": "Voor de gedrukte bovenregel van moderne vakwerkliggers gebruikt men vaak stalen ___- en ___profielen. (in volgorde)",
    "opties": [
      "buis / koker",
      "koker / I",
      "U / I",
      "vakwerk / I"
    ],
    "juist": 0,
    "uitleg": "Welke evolutie is belangrijk voor de gedrukte bovenregel van vakwerkliggers? Stalen buis- en kokerprofielen.",
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-005-vakwerkligger-hooggelegen-rijvloer-doorgaans",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "slepen",
    "onderwerp": "H XIV Vakwerkbrug: Waarom wordt een vakwerkligger met hooggelegen rijvloer doorgaans niet volledig in staal uitgevoerd?",
    "instructie": "Trek of druk?",
    "vraag": "Een vakwerkligger met hooggelegen rijvloer buigt door onder het verkeer. Sleep elke regel naar de kracht die erin zit.",
    "doelen": [
      {
        "id": "druk",
        "label": "Druk"
      },
      {
        "id": "trek",
        "label": "Trek"
      }
    ],
    "stukken": [
      {
        "label": "Bovenregel",
        "doel": "druk"
      },
      {
        "label": "Onderregel",
        "doel": "trek"
      }
    ],
    "uitleg": "De bovenregel is gedrukt: gemengde staal-betonbouw.",
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-006-twee-klassen-bestaan-vakwerkbruggen",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIV Vakwerkbrug: Welke twee klassen bestaan bij vakwerkbruggen met laaggelegen rijvloer?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Het bovenwindverband kan ook om esthetische redenen weggelaten worden.",
    "bron": "Syllabus H XIV",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Bij vakwerkbruggen met laaggelegen rijvloer onderscheidt men bruggen met en zonder bovenwindverband.",
        "klopt": true
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt: sparen."
  },
  {
    "id": "kidd-xiv-007-waar-grijpen-belastingen-theorie",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Waar grijpen de belastingen in de theorie aan in een vakwerk, en welke krachten treden op?",
    "instructie": "Vul aan!",
    "vraag": "In de theorie grijpen in een vakwerkbrug alle belastingen aan in de ___ en zijn de staven enkel onderworpen aan ___ krachten. (in volgorde)",
    "opties": [
      "knopen / axiale",
      "langsverstijvers / normaal",
      "flenzen / moment",
      "dwarsverstijvers / dwars"
    ],
    "juist": 0,
    "uitleg": "Waar grijpen de belastingen in de theorie aan in een vakwerk, en welke krachten treden op? In de knopen; enkel axiale krachten.",
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-008-ontstaan-vakwerk-toch-secundaire",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIV Vakwerkbrug: Waarom ontstaan in een vakwerk toch secundaire momenten?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "Ook dwarsdragers tussen de knopen belasten de onderregel op buiging.",
    "bron": "Syllabus H XIV, fig. 14.7",
    "illustratie": "img/kidd-fig14-7.png",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Secundaire momenten ontstaan omdat de knopen in werkelijkheid geen echte scharnieren zijn.",
        "klopt": true
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt: laten staan."
  },
  {
    "id": "kidd-xiv-009-overspanningen-eenvoudige-vakwerkbruggen-wegverkeer",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "slepen",
    "onderwerp": "H XIV Vakwerkbrug: Voor welke overspanningen zijn eenvoudige vakwerkbruggen voor wegverkeer het meest geschikt?",
    "instructie": "Koppel!",
    "vraag": "Welke overspanning past het best bij de volgende soorten verkeer?",
    "doelen": [
      {
        "id": "d0",
        "label": "Wegverkeer"
      },
      {
        "id": "d1",
        "label": "Spoorverkeer"
      }
    ],
    "stukken": [
      {
        "label": "60 tot 120 m",
        "doel": "d0"
      },
      {
        "label": "30 tot 150 m",
        "doel": "d1"
      }
    ],
    "tijd": 30,
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-010-hlverhouding-enkelvoudige-vakwerkbrug-wegverkeer",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Wat is de h/L-verhouding van een enkelvoudige vakwerkbrug voor wegverkeer?",
    "instructie": "Vul aan!",
    "vraag": "De h/L-verhouding van een enkelvoudige vakwerkbrug is ongeveer ___ voor wegverkeer en ___ voor spoorverkeer. (in volgorde)",
    "opties": [
      "1/15 / 1/10",
      "1/15 / 1/25",
      "1/50 / 1/10",
      "1/25 / 1/10"
    ],
    "juist": 0,
    "uitleg": "Wat is de h/L-verhouding van een enkelvoudige vakwerkbrug voor wegverkeer? Ca. 1/15.",
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-011-wegvakwerkbrug-heeft-overspanning-l",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIV Vakwerkbrug: Een wegvakwerkbrug heeft een overspanning L = 90 m. Wat is de liggerhoogte h in een eerste ontwerp?",
    "instructie": "Stel h in!",
    "vraag": "Een wegvakwerkbrug heeft een overspanning L = 90 m. Wat is de liggerhoogte h in een eerste ontwerp?",
    "min": 0,
    "max": 15,
    "stap": 0.5,
    "juist": 6,
    "tolerantie": 0.5,
    "eenheid": "m",
    "startwaarde": 2,
    "uitleg": "Voor een wegvakwerkbrug is h ≈ L/15: 90 m / 15 = 6 m.",
    "bron": "Syllabus H XIV",
    "start": KiddSpel.vakwerkHoogte,
    "overspanning": 90,
    "antwoord": "6 m (aanvaard: 5,5 tot 6,5 m)",
    "bediening": "Schuif de regelaar: de vakwerkligger groeit mee. Tik daarna op Bevestig."
  },
  {
    "id": "kidd-xiv-012-spoorvakwerkbrug-heeft-overspanning-l",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Een spoorvakwerkbrug heeft een overspanning L = 50 m. Wat is de liggerhoogte h in een eerste ontwerp?",
    "instructie": "Kies!",
    "vraag": "Een spoorvakwerkbrug heeft een overspanning L = 50 m. Wat is de liggerhoogte h in een eerste ontwerp?",
    "opties": [
      "5 m",
      "3,3 m",
      "2,5 m",
      "10 m"
    ],
    "juist": 0,
    "tijd": 20,
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-013-hoek-maken-diagonalen-best",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIV Vakwerkbrug: Welke hoek maken de diagonalen best met de horizontale?",
    "instructie": "Kies het bereik!",
    "vraag": "Welke hoeken maken de diagonalen het best met de horizontale?",
    "bron": "Syllabus H XIV",
    "start": KiddSpel.hoekBereik,
    "bereik": [
      50,
      60
    ],
    "marge": 2,
    "antwoord": "50 à 60°",
    "bediening": "Sleep over de kwartcirkel van de kleinste naar de grootste hoek. Tik daarna op Bevestig."
  },
  {
    "id": "kidd-xiv-014-staalkwaliteit-gewoonlijk-gebruikt-vakwerkbruggen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Welke staalkwaliteit wordt gewoonlijk gebruikt voor vakwerkbruggen (weinig vervormbaar)?",
    "instructie": "Wat past niet?",
    "vraag": "Wat hoort er niet bij? Over de staalkeuze voor vakwerkbruggen.",
    "opties": [
      "Vakwerkbruggen zijn sterk vervormbaar",
      "Vermoeiing kan hogere sterktes uitsluiten",
      "S500 tot S620 bij zeer grote overspanningen",
      "S355 is gebruikelijk"
    ],
    "juist": 0,
    "uitleg": "Vakwerkbruggen zijn sterk vervormbaar hoort er niet bij. Welke staalkwaliteit wordt gewoonlijk gebruikt voor vakwerkbruggen (weinig vervormbaar)? S355.",
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-015-forfaitaire-toeslagen-gelden-onderregel",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Welke forfaitaire toeslagen gelden voor de onderregel (midden / nabij opleggingen) wegens secundaire momenten?",
    "instructie": "Vul aan!",
    "vraag": "Wegens secundaire momenten telt men ___ bij voor staven nabij het midden en ___ voor staven nabij de opleggingen. (in volgorde)",
    "opties": [
      "5% / 10%",
      "5% / 20%",
      "5% / 15%",
      "20% / 10%"
    ],
    "juist": 0,
    "uitleg": "Welke forfaitaire toeslagen gelden voor de onderregel (midden / nabij opleggingen) wegens secundaire momenten? 5% / 10%.",
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-016-kniklengte-geldt-eerste-benadering",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Welke kniklengte geldt in eerste benadering voor de bovenregel (knik in het vlak)?",
    "instructie": "Kies!",
    "vraag": "Welke kniklengte geldt in eerste benadering voor de bovenregel (knik in het vlak)?",
    "opties": [
      "0,9 × de knoopafstand",
      "1,0 × de knoopafstand",
      "0,7 × de knoopafstand",
      "0,5 × de knoopafstand"
    ],
    "juist": 0,
    "afbeelding": "img/kidd-fig14-4.png",
    "bron": "Syllabus H XIV, fig. 14.4"
  },
  {
    "id": "kidd-xiv-018-drie-manieren-kunnen-knooppunten",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIV Vakwerkbrug: Op welke drie manieren kunnen de knooppunten van een vakwerkbrug uitgevoerd worden?",
    "instructie": "Typ de drie manieren!",
    "vraag": "Op welke drie manieren kunnen de knooppunten van een vakwerkbrug uitgevoerd worden? Klik op het tekstvak om te beginnen met typen.",
    "tijd": 60,
    "uitleg": "De knopen worden volledig gelast, gedeeltelijk gebout en gelast, of in gietstaal uitgevoerd (elegant maar duurder, vooral bij tubulaire vakwerken).",
    "bron": "Syllabus H XIV, fig. 14.8",
    "start": KiddSpel.toetsenbord,
    "woorden": [
      "lassen",
      "bouten",
      "gietstaal"
    ],
    "antwoord": "lassen, bouten en gietstaal",
    "bediening": "Tik op een tekstvak en typ het woord op het toetsenbord op het scherm (of je eigen toetsenbord); ↵ of de pijltjes gaan naar het volgende woord. Tik op Klaar als alle woorden ingevuld zijn."
  },
  {
    "id": "kidd-xiv-019-tot-kerfklasse-verlagen-interne",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Tot welke kerfklasse verlagen interne diafragma’s in koker- of buisrandliggers de vermoeiingssterkte?",
    "instructie": "Kies!",
    "vraag": "Tot welke kerfklasse verlagen interne diafragma’s in koker- of buisrandliggers de vermoeiingssterkte?",
    "opties": [
      "Kerfklasse 80",
      "Kerfklasse 160",
      "Kerfklasse 36",
      "Kerfklasse 125"
    ],
    "juist": 0,
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-020-berekent-equivalente-buigstijfheid-vakwerkligger",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Hoe berekent men de equivalente buigstijfheid van een vakwerkligger voor de doorbuiging?",
    "instructie": "Vul aan!",
    "vraag": "De equivalente buigstijfheid volgt uit de stelling van ___, met een reductie van ___ omdat de verbinding tussen de regels niet volledig ___ is. (in volgorde)",
    "opties": [
      "Steiner / 0,85 à 0,95 / schuifvast",
      "Engesser / 0,65 à 0,85 / vormvast",
      "Jourawski / 85% / buigstijf",
      "Ernst / 65% / star"
    ],
    "juist": 0,
    "uitleg": "Hoe berekent men de equivalente buigstijfheid van een vakwerkligger voor de doorbuiging? Met Steiner (Σ A·y²) en een reductie van 0,85 à 0,95.",
    "tijd": 20,
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-021-gebruikt-bovenregels-vakwerkbruggen-doorgaans",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Waarom gebruikt men voor bovenregels van vakwerkbruggen doorgaans koker- of buisprofielen?",
    "instructie": "Kies!",
    "vraag": "Waarom gebruikt men voor bovenregels van vakwerkbruggen doorgaans koker- of buisprofielen?",
    "opties": [
      "Knik kan zowel in als uit het vlak optreden",
      "Ze nemen de trekkracht beter op",
      "Ze zijn minder gevoelig voor vermoeiing",
      "Ze nemen torsie van de dwarsdragers op"
    ],
    "juist": 0,
    "uitleg": "Knik kan in én uit het vlak optreden; een koker of buis heeft in beide richtingen dezelfde stijfheid.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig14-4.png",
    "bron": "Syllabus H XIV, fig. 14.4"
  },
  {
    "id": "kidd-xiv-022-formule-gebruikt-globale-knik",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIV Vakwerkbrug: Welke formule gebruikt men voor de globale knik van een bovenregel zonder bovenwindverband?",
    "instructie": "Schiet de foute weg!",
    "vraag": "Verwijder de uitspraken die niet te maken hebben met de formule van Engesser.",
    "tijd": 35,
    "uitleg": "Juist zijn: Globale knik van een bovenregel zonder bovenwindverband; Werkt met een equivalente beddingsconstante K; Wordt ook gebruikt bij vollewandliggerbruggen.",
    "bron": "Syllabus H XIV, fig. 14.2",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Werkt met een equivalente beddingsconstante K",
        "klopt": true
      },
      {
        "tekst": "Globale knik van een bovenregel zonder bovenwindverband",
        "klopt": true
      },
      {
        "tekst": "Berekening van orthotrope rijvloeren",
        "klopt": false
      },
      {
        "tekst": "Wordt ook gebruikt bij vollewandliggerbruggen",
        "klopt": true
      },
      {
        "tekst": "Optellen van vermoeiingsschade",
        "klopt": false
      }
    ],
    "antwoord": "Wegschieten: Berekening van orthotrope rijvloeren; Optellen van vermoeiingsschade",
    "bediening": "Tik op een uitspraak op het brugdek: de houwitser op de oever schiet ze weg. Schiet alle uitspraken weg die niet over de formule van Engesser gaan; raak je een juiste, dan is het fout."
  },
  {
    "id": "kidd-xiv-024-staven-vakwerkligger-vervullen-rol",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Welke staven van een vakwerkligger vervullen de rol van het lijf van een vollewandligger?",
    "instructie": "Vul aan!",
    "vraag": "In een vakwerkligger nemen de ___ het buigend moment op als een koppel van krachten (N = M/h); de ___ nemen de dwarskracht op, zoals het lijf van een vollewandligger. (in volgorde)",
    "opties": [
      "regels / wandstaven",
      "regels / dwarsdragers",
      "opleggingen / wandstaven",
      "regels / opleggingen"
    ],
    "juist": 0,
    "uitleg": "Welke staven van een vakwerkligger vervullen de rol van het lijf van een vollewandligger? De wandstaven (diagonalen en verticalen): zij nemen de dwarskracht op.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig14-3.png",
    "bron": "Syllabus H XIV, fig. 14.3"
  },
  {
    "id": "kidd-xiv-025-wegvakwerkbrug-h-6-m",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Een wegvakwerkbrug met h = 6 m krijgt in het midden M = 36 000 kNm. Hoe groot is de kracht in de onderregel in eerste benadering, en is die trek of druk?",
    "instructie": "Kies!",
    "vraag": "Een wegvakwerkbrug met h = 6 m krijgt in het midden M = 36 000 kNm. Hoe groot is de kracht in een onderregel in eerste benadering, en is die trek of druk?",
    "opties": [
      "6000 kN trek",
      "6000 kN druk",
      "216 000 kN trek",
      "3000 kN trek"
    ],
    "juist": 0,
    "uitleg": "Vakwerkanalogie: het moment wordt opgenomen als een koppel van regelkrachten, N = M/h = 36 000 kNm / 6 m = 6000 kN. Onder een doorbuigend (positief) moment is de onderregel getrokken en de bovenregel gedrukt.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig14-4.png",
    "bron": "Syllabus H XIV, fig. 14.4"
  },
  {
    "id": "kidd-xiv-026-kan-secundaire-spanningen-vakwerk",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Hoe kan men de secundaire spanningen in een vakwerk grotendeels vermijden?",
    "instructie": "Kies!",
    "vraag": "Hoe kan men de secundaire spanningen in een vakwerk grotendeels vermijden?",
    "opties": [
      "Door de aslijnen van de staven in één punt te laten snijden",
      "Door de knopen volledig te lassen in plaats van te bouten",
      "Door de knoopplaten groter en dikker te maken",
      "Door extra diagonalen aan de knoop toe te voegen"
    ],
    "juist": 0,
    "uitleg": "Door de aslijnen van de samenkomende staven in één punt te laten snijden, horizontaal en verticaal.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig14-7.png",
    "bron": "Syllabus H XIV, fig. 14.7"
  },
  {
    "id": "kidd-xiv-027-gebruikt-spoorvakwerkbruggen-zelden-hogesterktestaal",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIV Vakwerkbrug: Waarom gebruikt men voor spoorvakwerkbruggen zelden hogesterktestaal?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Bij spoorbruggen is vermoeiing vaak bepalend. De kerfklasse van een detail hangt niet af van de staalkwaliteit, dus de hogere sterkte levert dan weinig of niets op.",
    "bron": "Syllabus H XIV",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Voor een spoorvakwerkbrug levert een hogere staalkwaliteit (S500 tot S620) altijd een lichtere brug op.",
        "klopt": false
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt niet: in het water."
  },
  {
    "id": "kidd-xiv-028-interne-diafragmas-nodig-wanneer",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Waarom zijn interne diafragma’s nodig wanneer een dwarsdrager aansluit op een koker- of buisvormige randligger, en wat is het gevolg?",
    "instructie": "Kies!",
    "vraag": "Waarom zijn interne diafragma’s nodig wanneer een dwarsdrager aansluit op een koker- of buisvormige randligger, en wat is het gevolg?",
    "opties": [
      "Om de dwarse kracht in de koker in te leiden; kerfklasse daalt tot 80",
      "Om knik van de onderregel te vermijden; kerfklasse stijgt",
      "Om de koker af te sluiten tegen corrosie; geen gevolg",
      "Om lassen aan de dwarsdrager te vermijden; kerfklasse stijgt"
    ],
    "juist": 0,
    "uitleg": "Een dwarse kracht kan niet op één wand van de koker worden aangebracht; het diafragma leidt ze in, maar verlaagt de vermoeiingssterkte tot kerfklasse 80.",
    "tijd": 20,
    "bron": "Syllabus H XIV"
  },
  {
    "id": "kidd-xiv-029-volstaat-knoopafstand-niet-als",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIV Vakwerkbrug: Waarom volstaat de knoopafstand niet als kniklengte uit het vlak voor een bovenregel zonder bovenwindverband?",
    "instructie": "Kies!",
    "vraag": "Waarom volstaat de knoopafstand niet als kniklengte uit het vlak voor een bovenregel zonder bovenwindverband?",
    "opties": [
      "De knopen zijn zijdelings niet gesteund door een windverband",
      "De diagonalen verhinderen de knik volledig",
      "Secundaire momenten halveren de kniklengte",
      "De kniklengte is altijd de volle overspanning"
    ],
    "juist": 0,
    "uitleg": "De knopen zijn zijdelings niet gesteund: de bovenregel kan als geheel uitknikken, enkel elastisch gesteund door de U-raamwerken (Engesser).",
    "tijd": 20,
    "afbeelding": "img/kidd-fig14-2.png",
    "bron": "Syllabus H XIV, fig. 14.2"
  },
  {
    "id": "kidd-xiv-030-welk-criterium-bepaalt-doorgaans",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "slepen",
    "onderwerp": "H XIV Vakwerkbrug: Welk criterium bepaalt doorgaans de afmetingen van de bovenregel?",
    "instructie": "Koppel!",
    "vraag": "Plaats de juiste beschrijving bij elke staaf.",
    "doelen": [
      {
        "id": "d0",
        "label": "Onderregel"
      },
      {
        "id": "d1",
        "label": "Bovenregel"
      },
      {
        "id": "d2",
        "label": "Gedrukte diagonaal"
      }
    ],
    "stukken": [
      {
        "label": "trek, met toeslag voor secundaire momenten (en vermoeiing)",
        "doel": "d0"
      },
      {
        "label": "knik in en uit het vlak",
        "doel": "d1"
      },
      {
        "label": "knik tussen de knopen",
        "doel": "d2"
      }
    ],
    "tijd": 30,
    "bron": "Syllabus H XIV, fig. 14.3"
  },
  {
    "id": "kidd-xv-032-verbindingen-zwaarder-moeten-omwille",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Welke verbindingen zwaarder moeten zijn omwille van knik: pijlers (hoge rijvloer) of hangers (lage rijvloer)?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "Pijlers zijn gedrukt en knikgevoelig; hangers zijn getrokken.",
    "bron": "Syllabus H XV, fig. 15.1",
    "illustratie": "img/kidd-fig15-1.png",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Hangers moeten zwaarder uitgevoerd worden dan pijlers, omwille van knik.",
        "klopt": false
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt niet: wegschieten."
  },
  {
    "id": "kidd-xv-033-nadeel-eenvoudige-boogbrug-laaggelegen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Wat is het nadeel van een eenvoudige boogbrug met laaggelegen, onafhankelijke rijvloer?",
    "instructie": "Vul aan!",
    "vraag": "Een eenvoudige boogbrug levert aanzienlijke horizontale ___ in de oplegpunten.",
    "opties": [
      "spatkrachten",
      "trekkrachten",
      "torsiemomenten"
    ],
    "juist": 0,
    "uitleg": "Wat is het nadeel van een eenvoudige boogbrug met laaggelegen, onafhankelijke rijvloer? Aanzienlijke horizontale spatkrachten in de oplegpunten.",
    "afbeelding": "img/kidd-fig15-2.png",
    "bron": "Syllabus H XV, fig. 15.2"
  },
  {
    "id": "kidd-xv-034-boogbrug-trekband-bowstring",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Wat is een boogbrug met trekband (bowstring)?",
    "instructie": "Kies!",
    "vraag": "Wat is een boogbrug met trekband (bowstring)?",
    "opties": [
      "Dek verbonden met de boog en werkt als trekker: spatkrachten verdwijnen",
      "Boog met verstijvingsligger die de momenten deelt",
      "Boog met hangers die in de grond verankerd zijn",
      "Boog met kabels die de spatkracht naar de oevers brengen"
    ],
    "juist": 0,
    "afbeelding": "img/kidd-fig15-2.png",
    "bron": "Syllabus H XV, fig. 15.2"
  },
  {
    "id": "kidd-xv-035-boogbrug-verstijvingsligger",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Wat is een boogbrug met verstijvingsligger?",
    "instructie": "Schiet de foute weg!",
    "vraag": "Welke uitspraken hebben betrekking op een boogbrug met verstijvingsligger?",
    "tijd": 35,
    "uitleg": "Juist zijn: De buigstijfheid is verdeeld over boog en dek; De momenten worden verdeeld volgens EI; De verstijvingsligger neemt ook de spatkracht op.",
    "bron": "Syllabus H XV, fig. 15.2",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "De momenten worden verdeeld volgens EI",
        "klopt": true
      },
      {
        "tekst": "De buigstijfheid is verdeeld over boog en dek",
        "klopt": true
      },
      {
        "tekst": "De verstijvingsligger neemt ook de spatkracht op",
        "klopt": true
      },
      {
        "tekst": "De landhoofden krijgen grote horizontale spatkrachten",
        "klopt": false
      },
      {
        "tekst": "De buigstijfheid zit uitsluitend in de boog",
        "klopt": false
      }
    ],
    "bediening": "Tik op een uitspraak die niet klopt: de houwitser op de oever schiet ze van het brugdek. Raak je een juiste, dan is het fout. Tik op Klaar als alle foute weg zijn.",
    "antwoord": "Wegschieten: De landhoofden krijgen grote horizontale spatkrachten; De buigstijfheid zit uitsluitend in de boog"
  },
  {
    "id": "kidd-xv-036-overspanningen-worden-boogbruggen-toegepast",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Voor welke overspanningen worden boogbruggen toegepast?",
    "instructie": "Vul aan!",
    "vraag": "Boogbruggen worden toegepast voor overspanningen van ___ tot ___ m. (in volgorde)",
    "opties": [
      "50 / 500",
      "50 / 1000",
      "40 / 300",
      "30 / 600"
    ],
    "juist": 0,
    "uitleg": "Voor welke overspanningen worden boogbruggen toegepast? 50 tot 500 m.",
    "bron": "Syllabus H XV"
  },
  {
    "id": "kidd-xv-037-welk-type-boogbrug-laaggelegen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Met welk type is een boogbrug met laaggelegen rijvloer tot ca. 150 m concurrentieel?",
    "instructie": "Kies!",
    "vraag": "Met welk type is een boogbrug met laaggelegen rijvloer tot ca. 150 m concurrentieel?",
    "opties": [
      "Vakwerkliggers met laaggelegen rijvloer",
      "Tuibruggen",
      "Hangbruggen",
      "Betonnen koker-liggerbruggen"
    ],
    "juist": 0,
    "bron": "Syllabus H XV"
  },
  {
    "id": "kidd-xv-039-knik-moet-boog-gecontroleerd",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Op welke knik moet de boog gecontroleerd worden?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Knik in én uit het vlak; Annex H van NBN EN 1993-2 geeft de kniklengtes.",
    "bron": "Syllabus H XV",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Een boog moet enkel op knik in zijn eigen vlak gecontroleerd worden.",
        "klopt": false
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt niet: in het water."
  },
  {
    "id": "kidd-xv-040-maatregelen-beperken-knik-uit",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Welke maatregelen beperken de knik uit het vlak van de boog?",
    "instructie": "Wat past niet?",
    "vraag": "Wat hoort er niet bij? De maatregel die de knik uit het vlak van de boog niet beperkt.",
    "opties": [
      "Een dunner brugdek",
      "Bovenwindverbanden",
      "Stijve portalen",
      "Gehelde bogen"
    ],
    "juist": 0,
    "uitleg": "Een dunner brugdek hoort er niet bij. Welke maatregelen beperken de knik uit het vlak van de boog? Stijve portalen, bovenwindverbanden, gehelde bogen.",
    "bron": "Syllabus H XV"
  },
  {
    "id": "kidd-xv-041-basisconfiguratie-hangers-boogbrug",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Wat is de basisconfiguratie van de hangers bij een boogbrug?",
    "instructie": "Wat past niet?",
    "vraag": "Wat is geen hangerconfiguratie van een boogbrug?",
    "opties": [
      "Evenwichtstuien",
      "Netwerkhangers",
      "Schuine hangers",
      "Radiaal convergerende hangers"
    ],
    "juist": 0,
    "uitleg": "Evenwichtstuien hoort er niet bij. Wat is de basisconfiguratie van de hangers bij een boogbrug? Verticale hangers.",
    "afbeelding": "img/kidd-fig15-12.png",
    "bron": "Syllabus H XV, fig. 15.12"
  },
  {
    "id": "kidd-xv-042-boogvorm-veroorzaakt-onder-volledige",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Welke boogvorm veroorzaakt onder volledige gelijkmatig verdeelde belasting geen buigmomenten?",
    "instructie": "Kies!",
    "vraag": "Welke boogvorm veroorzaakt onder volledige gelijkmatig verdeelde belasting geen buigmomenten?",
    "opties": [
      "Een parabool",
      "Een cirkelboog",
      "Een ellips",
      "Een kettinglijn"
    ],
    "juist": 0,
    "bron": "Syllabus H XV"
  },
  {
    "id": "kidd-xv-043-groot-horizontale-spatkracht-h",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Hoe groot is de horizontale spatkracht H van een parabolische boog (overspanning l, pijl f, belasting p)?",
    "instructie": "Vul aan!",
    "vraag": "De spatkracht van een parabolische boog is H = p·l² / (___·f).",
    "opties": [
      "8",
      "4",
      "16",
      "2"
    ],
    "juist": 0,
    "uitleg": "Hoe groot is de horizontale spatkracht H van een parabolische boog (overspanning l, pijl f, belasting p)? H = p·l² / (8·f).",
    "afbeelding": "img/kidd-fig15-3.png",
    "bron": "Syllabus H XV, fig. 15.3"
  },
  {
    "id": "kidd-xv-044-parabolische-boog-heeft-spatkracht",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "schuifregelaar",
    "onderwerp": "H XV Boogbrug: Een parabolische boog heeft een spatkracht H = 3000 kN. De belasting p en de pijl f worden allebei verdubbeld. Hoe groot wordt H?",
    "instructie": "Hoe groot wordt H?",
    "vraag": "Een parabolische boog heeft een spatkracht H = 3000 kN. De belasting p en de pijl f worden allebei verdubbeld. Hoe groot wordt H?",
    "min": 0,
    "max": 12000,
    "stap": 750,
    "juist": 3000,
    "tolerantie": 0,
    "eenheid": "kN",
    "startwaarde": 750,
    "uitleg": "H = p·l² / (8·f): p verdubbelen verdubbelt H, f verdubbelen halveert H. Samen blijft H gelijk: 3000 kN.",
    "bron": "Syllabus H XV, fig. 15.3"
  },
  {
    "id": "kidd-xv-045-parabolische-boog-overspanning-l",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Een parabolische boog met overspanning l = 100 m draagt een volledig verdeelde last p = 50 kN/m. Hoe groot is de verticale oplegreactie R aan elke kant?",
    "instructie": "Kies!",
    "vraag": "Een parabolische boog met overspanning l = 100 m draagt een volledig verdeelde last p = 50 kN/m. Hoe groot is de verticale oplegreactie R aan elke kant?",
    "opties": [
      "2500 kN",
      "5000 kN",
      "1250 kN",
      "3125 kN"
    ],
    "juist": 0,
    "uitleg": "R = p·l/2 = 50 kN/m × 100 m / 2 = 2500 kN: elk steunpunt draagt de helft van de totale last.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig15-3.png",
    "bron": "Syllabus H XV, fig. 15.3"
  },
  {
    "id": "kidd-xv-047-waar-onder-belasting-treedt",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Waar en onder welke belasting treedt het maximale buigmoment in de boog op?",
    "instructie": "Kies!",
    "vraag": "Waar en onder welke belasting treedt het maximale buigmoment in de boog op?",
    "opties": [
      "Op 1/4 van de overspanning, bij halve belasting",
      "In de top, bij volledige belasting",
      "Aan de booggeboorte, bij volledige belasting",
      "Op 1/4 van de overspanning, bij volledige belasting"
    ],
    "juist": 0,
    "uitleg": "Op 1/4 van de overspanning, bij belasting over de halve overspanning.",
    "bron": "Syllabus H XV"
  },
  {
    "id": "kidd-xv-049-kan-maximale-boogmoment-mb",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Kan het maximale boogmoment M_B verkleind worden door de pijl f te vergroten?",
    "instructie": "Kies!",
    "vraag": "Kan het maximale boogmoment M_B verkleind worden door de pijl f te vergroten?",
    "opties": [
      "Nee: M_B is onafhankelijk van f",
      "Ja, omgekeerd evenredig met f",
      "Ja, kwadratisch met f",
      "Enkel in de top"
    ],
    "juist": 0,
    "tijd": 20,
    "afbeelding": "img/kidd-fig15-6.png",
    "bron": "Syllabus H XV, fig. 15.6"
  },
  {
    "id": "kidd-xv-050-gewenste-verhouding-pijl-overspanning",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Wat is de gewenste verhouding pijl / overspanning (f/l) van een boog?",
    "instructie": "Kies!",
    "vraag": "Wat is de gewenste verhouding pijl / overspanning (f/l) van een boog?",
    "opties": [
      "0,18 à 0,20",
      "0,05 à 0,08",
      "0,10 à 0,12",
      "0,35 à 0,40"
    ],
    "juist": 0,
    "afbeelding": "img/kidd-fig15-3.png",
    "bron": "Syllabus H XV, fig. 15.3"
  },
  {
    "id": "kidd-xv-051-boog-heeft-overspanning-l",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Een boog heeft overspanning l = 250 m. Binnen welke grenzen ligt de pijl f in een eerste ontwerp?",
    "instructie": "Klik de juiste pijl!",
    "vraag": "Een boog heeft overspanning l = 250 m. Binnen welke grenzen ligt de pijl f in een eerste ontwerp? Tik op een auto met een geschikte pijl f (in m).",
    "min": 40,
    "max": 100,
    "uitleg": "f/l ≈ 0,18 à 0,20, dus bij l = 250 m is f ≈ 45 à 50 m.",
    "bron": "Syllabus H XV",
    "start": KiddSpel.autos,
    "bereik": [
      45,
      50
    ],
    "antwoord": "45 tot 50 m",
    "bediening": "Auto’s rijden over de brug; sommige dragen een getal. Tik op een auto met een getal dat binnen de juiste grenzen valt."
  },
  {
    "id": "kidd-xv-052-boog-verstijvingsligger-eiboog-3eidek",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Boog met verstijvingsligger: EI_boog = 3·EI_dek. Welk deel van het totale moment neemt de boog op?",
    "instructie": "Verdeel het moment!",
    "vraag": "Boog met verstijvingsligger: EI_boog = 3·EI_dek. Welk deel van het totale moment neemt de boog op?",
    "min": 0,
    "max": 100,
    "stap": 5,
    "juist": 75,
    "tolerantie": 0,
    "eenheid": "%",
    "startwaarde": 50,
    "uitleg": "Het moment wordt verdeeld volgens de stijfheden: EI_boog / (EI_boog + EI_dek) = 3 / (3 + 1) = 75%.",
    "bron": "Syllabus H XV",
    "start": KiddSpel.verticaal,
    "antwoord": "75%",
    "bediening": "Sleep de brede regelaar omhoog of omlaag en tik op Bevestig."
  },
  {
    "id": "kidd-xv-053-groot-normaalkracht-top-c",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Hoe groot is de normaalkracht in de top C van een parabolische boog onder volledige belasting?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "In de top is de raaklijn horizontaal, dus N_C = H = p·l²/(8f).",
    "bron": "Syllabus H XV, fig. 15.4",
    "illustratie": "img/kidd-fig15-4.png",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "In de top van een parabolische boog onder volledige belasting is de normaalkracht gelijk aan de spatkracht H.",
        "klopt": true
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt: laten staan."
  },
  {
    "id": "kidd-xv-054-normaalkrachten-boog-maximaal-onder",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Waarom zijn de normaalkrachten in een boog maximaal onder volledige belasting?",
    "instructie": "Kies!",
    "vraag": "Waarom zijn de normaalkrachten in een boog maximaal onder volledige belasting?",
    "opties": [
      "Invloedslijnen voor normaalkrachten hebben geen nuldoorgang",
      "Omdat de momenten dan nul zijn",
      "Door de trekband",
      "Omdat de hangers dan het zwaarst belast zijn"
    ],
    "juist": 0,
    "tijd": 20,
    "bron": "Syllabus H XV"
  },
  {
    "id": "kidd-xv-055-verkiest-principe-boogbrug-verstijvingsligger",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Wat verkiest men in principe bij een boogbrug met verstijvingsligger?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Een zware boog is niet knikgevoelig in het vlak. Uitzondering: als de boog vanop het dek gebouwd wordt, moet het dek zwaarder.",
    "bron": "Syllabus H XV, fig. 15.2",
    "illustratie": "img/kidd-fig15-2.png",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Bij een boogbrug met verstijvingsligger verkiest men in principe een licht dek en een zware boog.",
        "klopt": true
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt: sparen."
  },
  {
    "id": "kidd-xv-056-kleine-of-grote-pijl",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Waarom is een te kleine of te grote pijl f nadelig?",
    "instructie": "Vul aan!",
    "vraag": "Een te kleine pijl leidt tot onoordeelkundig(e) ___; een te grote pijl leidt tot ___ van de gedrukte boog. (in volgorde)",
    "opties": [
      "materiaalverbruik / instabiliteit",
      "zakkingen / knikvastheid",
      "momentverdelingen / stuik",
      "gedrag / uitbuigingen"
    ],
    "juist": 0,
    "uitleg": "Waarom is een te kleine of te grote pijl f nadelig? Te klein: veel materiaal; te groot: instabiliteit van de gedrukte boog.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig15-3.png",
    "bron": "Syllabus H XV, fig. 15.3"
  },
  {
    "id": "kidd-xv-057-waar-zitten-vermoeiingsgevoelige-punten",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Waar zitten de vermoeiingsgevoelige punten in de verbinding boog-hanger?",
    "instructie": "Sparen of gooien?",
    "vraag": "Welke uitspraken over de verbinding tussen boog en hanger zijn juist?",
    "tijd": 35,
    "uitleg": "Juist zijn: De verbinding is in essentie dezelfde als de geboute vakwerkknoop (figuur 14.8); De lassen zijn vermoeiingsgevoelig; Geometrische overgangen zijn vermoeiingsgevoelig en moeten afgerond worden.",
    "bron": "Syllabus H XV, fig. 14.8; Examen jan. 2022, vraag 5",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Geometrische overgangen zijn vermoeiingsgevoelig en moeten afgerond worden",
        "klopt": true
      },
      {
        "tekst": "Vermoeiing speelt bij hangers geen rol",
        "klopt": false
      },
      {
        "tekst": "De verbinding is in essentie dezelfde als de geboute vakwerkknoop (figuur 14.8)",
        "klopt": true
      },
      {
        "tekst": "Vooral de voorgespannen bouten zelf zijn vermoeiingsgevoelig",
        "klopt": false
      },
      {
        "tekst": "De lassen zijn vermoeiingsgevoelig",
        "klopt": true
      }
    ],
    "bediening": "Vrachtwagens met een uitspraak rijden één voor één de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "In het water: Vermoeiing speelt bij hangers geen rol; Vooral de voorgespannen bouten zelf zijn vermoeiingsgevoelig"
  },
  {
    "id": "kidd-xv-058-welk-voorwerp-werkt-dezelfde",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Welk voorwerp werkt op dezelfde manier als een boogbrug met trekband?",
    "instructie": "Kies!",
    "vraag": "Welk voorwerp werkt op dezelfde manier als een boogbrug met trekband?",
    "opties": [
      "Een handboog met pees",
      "Een hangmat tussen twee bomen",
      "Een plank tussen twee stoelen",
      "Een ladder tegen een muur"
    ],
    "juist": 0,
    "uitleg": "De pees houdt de uiteinden van de boog bij elkaar, net zoals de trekband de spatkracht opneemt. Vandaar de Engelse naam bowstring.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig15-2.png",
    "bron": "Syllabus H XV, fig. 15.2"
  },
  {
    "id": "kidd-xv-059-vlaanderen-bijna-altijd-boog",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Waarom wordt in Vlaanderen bijna altijd een boog met trekband gekozen?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "Met een trekband neemt het dek de spatkracht op en krijgen de landhoofden enkel verticale reacties.",
    "bron": "Syllabus H XV, fig. 15.2",
    "illustratie": "img/kidd-fig15-2.png",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Een eenvoudige boogbrug zonder trekband is in Vlaanderen moeilijk toe te passen omdat de ondergrond de grote horizontale spatkrachten moeilijk kan opnemen.",
        "klopt": true
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt: laten staan."
  },
  {
    "id": "kidd-xv-060-belasting-maatgevend-moment-parabolische",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XV Boogbrug: Welke belasting is maatgevend voor het moment in een parabolische boog?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Volledige belasting geeft de grootste normaalkracht, maar belasting over de halve overspanning geeft het grootste moment (p·l²/64 in B). De doorsnede in B moet de combinatie van N en M aankunnen.",
    "bron": "Syllabus H XV, fig. 15.6",
    "illustratie": "img/kidd-fig15-6.png",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Omdat een parabolische boog onder volledige belasting geen moment heeft, is volledige belasting ook het maatgevende geval voor de dimensionering.",
        "klopt": false
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt niet: in het water."
  },
  {
    "id": "kidd-xv-061-gebeurt-er-spatkracht-als",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "slepen",
    "onderwerp": "H XV Boogbrug: Wat gebeurt er met de spatkracht als je de pijl f van een boog verdubbelt?",
    "instructie": "Koppel!",
    "vraag": "Hoe zal de spatkracht wijzigen bij:",
    "doelen": [
      {
        "id": "d0",
        "label": "Pijl f verdubbelen"
      },
      {
        "id": "d1",
        "label": "Overspanning l verdubbelen"
      },
      {
        "id": "d2",
        "label": "Belasting p verdubbelen"
      }
    ],
    "stukken": [
      {
        "label": "H halveert",
        "doel": "d0"
      },
      {
        "label": "H wordt 4 keer groter",
        "doel": "d1"
      },
      {
        "label": "H verdubbelt",
        "doel": "d2"
      }
    ],
    "tijd": 30,
    "bron": "Syllabus H XV, fig. 15.3"
  },
  {
    "id": "kidd-xv-062-halve-belasting-gesplitst-symmetrisch",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XV Boogbrug: Een halve belasting wordt gesplitst in een symmetrisch en een antimetrisch deel. Waarom levert het antimetrische deel geen spatkracht?",
    "instructie": "Kies!",
    "vraag": "Een halve belasting wordt gesplitst in een symmetrisch en een antimetrisch deel. Waarom levert het antimetrische deel geen spatkracht?",
    "opties": [
      "H moet tegelijk naar binnen en naar buiten wijzen, dus H = 0",
      "De hangers nemen de spatkracht volledig op",
      "De boog werkt dan enkel op trek",
      "De landhoofden zijn als scharnieren uitgevoerd"
    ],
    "juist": 0,
    "uitleg": "Bij spiegelen keert de belasting om terwijl H dezelfde zin houdt: H moet tegelijk naar binnen en naar buiten wijzen, wat enkel kan als H = 0.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig15-5.png",
    "bron": "Syllabus H XV, fig. 15.5"
  },
  {
    "id": "kidd-xvi-063-uit-onderdelen-bestaat-hangbrug",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Uit welke onderdelen bestaat een hangbrug?",
    "instructie": "Wat past niet?",
    "vraag": "Wat hoort er niet bij? Wat geen onderdeel van een hangbrug is.",
    "opties": [
      "Trekband",
      "Hoofddraagkabels",
      "Pylonen",
      "Hangers"
    ],
    "juist": 0,
    "uitleg": "Trekband hoort er niet bij. Uit welke onderdelen bestaat een hangbrug? Verstijvingsligger, hangers, hoofddraagkabels, pylonen en verankeringen.",
    "bron": "Syllabus H XVI"
  },
  {
    "id": "kidd-xvi-064-vorm-heeft-hoofddraagkabel-onder",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVI Hangbrug: Welke vorm heeft de hoofddraagkabel onder eigengewicht en vaste last?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "Tussen de twee pylonen van de hoofdoverspanning.",
    "bron": "Syllabus H XVI, fig. 16.1",
    "illustratie": "img/kidd-fig16-1.png",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "De hoofddraagkabel heeft onder eigengewicht en vaste belasting een paraboolvormig tracé.",
        "klopt": true
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt: laten staan."
  },
  {
    "id": "kidd-xvi-065-was-gebruik-hangbruggen-lang",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Waarom was het gebruik van hangbruggen lang beperkt tot wegbruggen?",
    "instructie": "Vul aan!",
    "vraag": "Hangbruggen waren lang beperkt tot ___bruggen wegens hun grotere ___. (in volgorde)",
    "opties": [
      "weg / vervormbaarheid",
      "spoor / kost",
      "spoor / transportcapaciteit",
      "stalen / massa"
    ],
    "juist": 0,
    "uitleg": "Waarom was het gebruik van hangbruggen lang beperkt tot wegbruggen? Grotere vervormbaarheid dan andere brugtypes.",
    "tijd": 20,
    "bron": "Syllabus H XVI"
  },
  {
    "id": "kidd-xvi-067-was-oorzaak-instorting-tacoma",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Wat was de oorzaak van de instorting van de Tacoma Narrows Bridge (1940)?",
    "instructie": "Kies!",
    "vraag": "Wat was de oorzaak van de instorting van de Tacoma Narrows Bridge (1940)?",
    "opties": [
      "Een aerodynamisch instabiel brugdek",
      "Te zwakke pylonen",
      "Een gebroken verankering",
      "Overbelasting door verkeer"
    ],
    "juist": 0,
    "uitleg": "Vooral de aerodynamisch instabiele vorm van de verstijvingsligger veroorzaakte de instorting.",
    "bron": "Syllabus H XVI"
  },
  {
    "id": "kidd-xvi-068-werd-bronxwhitestone-bridge-duurzaam",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Hoe werd de Bronx-Whitestone Bridge duurzaam gered?",
    "instructie": "Kies!",
    "vraag": "Hoe werd de Bronx-Whitestone Bridge duurzaam gered?",
    "opties": [
      "Een aerodynamische profilering",
      "Een zwaarder verstijvingsvakwerk",
      "Extra tuien naar de pylonen",
      "Zwaardere hoofdkabels"
    ],
    "juist": 0,
    "uitleg": "Aerodynamische profilering in plaats van extra verstijving: zo werd de brug in 2003 duurzaam gered.",
    "afbeelding": "img/kidd-fig16-4.png",
    "bron": "Syllabus H XVI, fig. 16.4"
  },
  {
    "id": "kidd-xvi-069-verschil-tussen-stype-ftype",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "slepen",
    "onderwerp": "H XVI Hangbrug: Wat is het verschil tussen S-type en F-type hangbruggen?",
    "instructie": "Koppel!",
    "vraag": "Het type hangbrug aan zijn kenmerk.",
    "doelen": [
      {
        "id": "d0",
        "label": "S-type"
      },
      {
        "id": "d1",
        "label": "F-type"
      }
    ],
    "stukken": [
      {
        "label": "centrale en zijoverspanningen opgehangen",
        "doel": "d0"
      },
      {
        "label": "enkel de centrale overspanning opgehangen, rechte evenwichtstuien",
        "doel": "d1"
      }
    ],
    "tijd": 30,
    "bron": "Syllabus H XVI"
  },
  {
    "id": "kidd-xvi-070-hoek-maakt-hoofdkabel-ftype",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Welke hoek maakt de hoofdkabel van een F-type in de zijoverspanning (evenwichtstuien)?",
    "instructie": "Vul aan!",
    "vraag": "Bij een F-type loopt de kabel in de zijoverspanning quasi ___ onder een hoek van ___; men noemt ze ___. (in volgorde)",
    "opties": [
      "rechtlijnig / 30 à 45° / evenwichtstuien",
      "hyperbolisch / 30 à 45° / evenwichtstuien",
      "rechtlijnig / 50 à 60° / eindtuien",
      "hyperbolisch / 50 à 60° / laterale tuien"
    ],
    "juist": 0,
    "uitleg": "Welke hoek maakt de hoofdkabel van een F-type in de zijoverspanning (evenwichtstuien)? Quasi rechtlijnig onder 30 à 45°.",
    "afbeelding": "img/kidd-fig16-5.png",
    "bron": "Syllabus H XVI, fig. 16.5"
  },
  {
    "id": "kidd-xvi-071-selfanchored-suspension-bridge",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVI Hangbrug: Wat is een self-anchored suspension bridge?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "De kabel is verankerd in de verstijvingsligger zelf.",
    "bron": "Syllabus H XVI",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Bij een self-anchored suspension bridge is de hoofddraagkabel in de grond verankerd.",
        "klopt": false
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt niet: in het water."
  },
  {
    "id": "kidd-xvi-072-nietlineaire-analyse-nodig-hangbrug",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVI Hangbrug: Waarom is een niet-lineaire analyse nodig voor een hangbrug?",
    "instructie": "Sparen of gooien?",
    "vraag": "Welke uitspraken hebben betrekking op de berekening van een hangbrug?",
    "tijd": 90,
    "uitleg": "Juist zijn: Kabelstructuren gedragen zich niet-lineair; De belasting wordt stapsgewijs op de vervormde structuur aangebracht; Een lineaire berekening overschat de momenten in de verstijvingsligger.",
    "bron": "Syllabus H XVI",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "De belasting wordt stapsgewijs op de vervormde structuur aangebracht",
        "klopt": true
      },
      {
        "tekst": "Een eenvoudige handberekening volstaat",
        "klopt": false
      },
      {
        "tekst": "Kabelstructuren gedragen zich niet-lineair",
        "klopt": true
      },
      {
        "tekst": "Rekenen in de onvervormde toestand is voldoende",
        "klopt": false
      },
      {
        "tekst": "Een lineaire berekening overschat de momenten in de verstijvingsligger",
        "klopt": true
      }
    ],
    "antwoord": "In het water: Een eenvoudige handberekening volstaat; Rekenen in de onvervormde toestand is voldoende",
    "bediening": "Vrachtwagens met een uitspraak rijden één voor één de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water."
  },
  {
    "id": "kidd-xvi-073-uit-hoeveel-strengen-bestaat",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVI Hangbrug: Uit hoeveel strengen bestaat een gebruikelijke hoofddraagkabel (1+6+12+18)?",
    "instructie": "Gooi het balletje!",
    "vraag": "Uit hoeveel strengen bestaat een gebruikelijke hoofddraagkabel?",
    "min": 1,
    "max": 60,
    "juist": 37,
    "uitleg": "De strengen liggen in zeshoekige ringen rond één centrale streng: 1 + 6 + 12 + 18 = 37 strengen.",
    "bron": "Syllabus H XVI",
    "start": KiddSpel.roulette,
    "toeren": 0.1,
    "antwoord": "37 strengen",
    "bediening": "De roulette draait. Tik erop op het moment dat het juiste aantal onder de gele wijzer staat: het balletje rolt over het bord en valt in dat vakje.",
    "tijd": 60
  },
  {
    "id": "kidd-xvi-075-aerial-spinning",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVI Hangbrug: Wat is aerial spinning?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "De kabel wordt ter plaatse draad per draad gesponnen, vooral bij zeer grote overspanningen.",
    "bron": "Syllabus H XVI, fig. 16.7",
    "illustratie": "img/kidd-fig16-7.png",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Bij aerial spinning wordt de kabel in de fabriek gemaakt en in één stuk opgehesen.",
        "klopt": false
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt niet: wegschieten."
  },
  {
    "id": "kidd-xvi-076-welk-pyloonmateriaal-gebruikt-aardbevingsgebieden",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVI Hangbrug: Welk pyloonmateriaal gebruikt men in aardbevingsgebieden, en waarom?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Buiten aardbevingsgebieden gebruikt men meestal betonnen pylonen.",
    "bron": "Syllabus H XVI",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "In aardbevingsgebieden kiest men stalen pylonen wegens hun betere energiedissipatie.",
        "klopt": true
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt: sparen."
  },
  {
    "id": "kidd-xvi-077-optimale-pyloonhoogte-ten-opzichte",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Wat is de optimale pyloonhoogte ten opzichte van de centrale overspanning?",
    "instructie": "Kies!",
    "vraag": "Wat is de optimale pyloonhoogte ten opzichte van de centrale overspanning?",
    "opties": [
      "1/15",
      "1/3",
      "1/5",
      "1/50"
    ],
    "juist": 0,
    "uitleg": "Optimaal is ongeveer 1/15 van de centrale overspanning; om esthetische redenen kiest men vaak 1/10.",
    "afbeelding": "img/kidd-fig16-1.png",
    "bron": "Syllabus H XVI, fig. 16.1"
  },
  {
    "id": "kidd-xvi-078-hangbrug-heeft-centrale-overspanning",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVI Hangbrug: Een hangbrug heeft een centrale overspanning van 1200 m. Hoe hoog is de pyloon in een optimaal ontwerp?",
    "instructie": "Hoe hoog?",
    "vraag": "Een hangbrug heeft een centrale overspanning van 1200 m. Hoe hoog is de pyloon in een optimaal ontwerp?",
    "min": 0,
    "max": 300,
    "stap": 5,
    "juist": 80,
    "tolerantie": 5,
    "eenheid": "m",
    "startwaarde": 150,
    "uitleg": "Optimale pyloonhoogte ≈ 1/15 van de centrale overspanning: 1200 m / 15 = 80 m.",
    "bron": "Syllabus H XVI",
    "start": KiddSpel.pyloon,
    "antwoord": "80 m (aanvaard: 75 tot 85 m)",
    "bediening": "Schuif de regelaar: de pyloon en de kabels passen zich aan. Tik daarna op Bevestig."
  },
  {
    "id": "kidd-xvi-079-hoogte-verstijvingsligger-ten-opzichte",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Wat is de hoogte van de verstijvingsligger ten opzichte van de centrale overspanning?",
    "instructie": "Kies!",
    "vraag": "Wat is de hoogte van de verstijvingsligger ten opzichte van de centrale overspanning?",
    "opties": [
      "1/75 à 1/100",
      "1/10 à 1/15",
      "1/20 à 1/25",
      "1/200 à 1/300"
    ],
    "juist": 0,
    "uitleg": "De verstijvingsligger is ongeveer 1/75 à 1/100 van de centrale overspanning hoog.",
    "afbeelding": "img/kidd-fig16-1.png",
    "bron": "Syllabus H XVI, fig. 16.1"
  },
  {
    "id": "kidd-xvi-080-lopen-kabels-over-pylonen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Hoe lopen de kabels over de pylonen?",
    "instructie": "Vul aan!",
    "vraag": "De kabels lopen ___ door over de pylonen, via een ___. (in volgorde)",
    "opties": [
      "continu / zadel",
      "onderbroken / zadel",
      "continu / scharnier",
      "scharnier / zadel"
    ],
    "juist": 0,
    "uitleg": "Hoe lopen de kabels over de pylonen? Continu, via een zadel.",
    "afbeelding": "img/kidd-fig16-8.png",
    "bron": "Syllabus H XVI, fig. 16.8"
  },
  {
    "id": "kidd-xvi-081-verstijvingsligger-gebouwd-zodat-hij",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Hoe wordt de verstijvingsligger gebouwd zodat hij onder eigengewicht geen buiging krijgt?",
    "instructie": "Kies!",
    "vraag": "Hoe wordt de verstijvingsligger gebouwd zodat hij onder eigengewicht geen buiging krijgt?",
    "opties": [
      "Segmenten aan de hangers hijsen, tijdelijk verbinden; definitief na ca. de helft",
      "Op ondersteuning van onder naar boven",
      "In één stuk hijsen",
      "Van de pylonen naar het midden, meteen definitief verbonden"
    ],
    "juist": 0,
    "afbeelding": "img/kidd-fig16-11.png",
    "bron": "Syllabus H XVI, fig. 16.11"
  },
  {
    "id": "kidd-xvi-082-twee-soorten-verankering-hoofddraagkabel",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Welke twee soorten verankering van de hoofddraagkabel onderscheidt men?",
    "instructie": "Wat past niet?",
    "vraag": "Wat hoort er niet bij? Wat geen manier is om de hoofddraagkabel te verankeren.",
    "opties": [
      "Kleefverankering",
      "Verankering in de verstijvingsligger",
      "Rotsverankering",
      "Gravitaire verankering"
    ],
    "juist": 0,
    "uitleg": "Kleefverankering hoort er niet bij. Welke twee soorten verankering van de hoofddraagkabel onderscheidt men? Rotsverankering en gravitaire verankering.",
    "afbeelding": "img/kidd-fig16-9.png",
    "bron": "Syllabus H XVI, fig. 16.9"
  },
  {
    "id": "kidd-xvi-083-spinwiel-beweegt-aerial-spinning",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Het spinwiel beweegt bij aerial spinning met snelheid v. Met welke snelheid wordt de meelopende draad afgewikkeld?",
    "instructie": "Kies!",
    "vraag": "Het spinwiel beweegt bij aerial spinning met snelheid v. Met welke snelheid wordt de meelopende draad afgewikkeld?",
    "opties": [
      "2·v",
      "v",
      "v/2",
      "4·v"
    ],
    "juist": 0,
    "afbeelding": "img/kidd-fig16-7.png",
    "bron": "Syllabus H XVI, fig. 16.7"
  },
  {
    "id": "kidd-xvi-084-positie-strengen-s-nachts",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Waarom wordt de positie van de strengen ’s nachts bijgeregeld?",
    "instructie": "Kies!",
    "vraag": "Waarom wordt de positie van de strengen ’s nachts bijgeregeld?",
    "opties": [
      "Omdat de temperatuur dan constant is",
      "Omdat er minder wind is",
      "Omdat er geen verkeer is",
      "Omdat de kabel dan niet belast is"
    ],
    "juist": 0,
    "tijd": 20,
    "bron": "Syllabus H XVI"
  },
  {
    "id": "kidd-xvi-085-hogesterktematerialen-pylonen-gerechtvaardigd",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Waarom zijn hogesterktematerialen voor pylonen gerechtvaardigd?",
    "instructie": "Vul aan!",
    "vraag": "Hogesterktemateriaal is in pylonen gerechtvaardigd omdat de krachten vooral ___ gericht zijn en ___ geen rol speelt/spelen. (in volgorde)",
    "opties": [
      "verticaal / vervormingseisen",
      "intern / externe krachten",
      "dwars / lagesterktemateriaal",
      "normaal / vermoeiing"
    ],
    "juist": 0,
    "uitleg": "Waarom zijn hogesterktematerialen voor pylonen gerechtvaardigd? De krachten zijn vooral verticaal; vervormingseisen spelen geen rol.",
    "tijd": 20,
    "bron": "Syllabus H XVI"
  },
  {
    "id": "kidd-xvi-086-hangbrug-aan-zijde-opgehangen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Een hangbrug is aan één zijde opgehangen en heeft een gekromde verstijvingsligger. Welke eigenschap van het dek is hier nog belangrijker dan bij een gewone hangbrug?",
    "instructie": "Kies!",
    "vraag": "Een hangbrug is aan één zijde opgehangen en heeft een gekromde verstijvingsligger. Welke eigenschap van het dek is hier nog belangrijker dan bij een gewone hangbrug?",
    "opties": [
      "Torsiestijfheid",
      "Buigstijfheid in het verticale vlak",
      "Lage massa",
      "Treksterkte van de hangers"
    ],
    "juist": 0,
    "tijd": 20,
    "bron": "Syllabus H XVI; Examen aug. 2025, vraag 3"
  },
  {
    "id": "kidd-xvi-087-hangbrug-ftype-stijver-dan",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Waarom is een hangbrug van het F-type stijver dan een van het S-type?",
    "instructie": "Kies!",
    "vraag": "Waarom is een hangbrug van het F-type stijver dan een van het S-type?",
    "opties": [
      "De rechte evenwichtstuien zijn stijver dan een gebogen kabel",
      "Het F-type heeft twee keer zoveel kabels",
      "De zijoverspanningen zijn ook opgehangen",
      "De verstijvingsligger loopt door over de pylonen"
    ],
    "juist": 0,
    "uitleg": "De rechte evenwichtstuien (30 à 45°) zijn veel stijver dan een gebogen kabel en houden de pyloontop horizontaal beter op zijn plaats.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig16-5.png",
    "bron": "Syllabus H XVI, fig. 16.5"
  },
  {
    "id": "kidd-xvi-088-kracht-krijgt-verstijvingsligger-selfanchored",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVI Hangbrug: Welke kracht krijgt de verstijvingsligger van een self-anchored hangbrug extra te verwerken?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "De horizontale component van de kabelkracht wordt in de ligger zelf verankerd en zet het dek onder druk. Daarom is dit type geschikt waar grondverankeringen moeilijk zijn, maar beperkt tot kleinere overspanningen.",
    "bron": "Syllabus H XVI",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Bij een self-anchored hangbrug krijgt de verstijvingsligger een grote drukkracht.",
        "klopt": true
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt: laten staan."
  },
  {
    "id": "kidd-xvi-089-optimale-draaddiameter-hoofddraagkabel-5",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Waarom is de optimale draaddiameter in een hoofddraagkabel 5 à 6 mm?",
    "instructie": "Kies!",
    "vraag": "Waarom is de optimale draaddiameter in een hoofddraagkabel 5 à 6 mm?",
    "opties": [
      "Dikkere draden maken de kabel te stijf",
      "Dikkere draden passen niet door het spinwiel",
      "Dunnere draden zijn sterker en dus altijd beter",
      "De zadels kunnen geen dikkere draden aan"
    ],
    "juist": 0,
    "uitleg": "Dikkere draden maken de kabel te stijf; dunnere zijn niet nodig en maken het spinproces langer.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig16-6.png",
    "bron": "Syllabus H XVI, fig. 16.6"
  },
  {
    "id": "kidd-xvi-090-wanneer-worden-definitieve-verbindingen",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVI Hangbrug: Wanneer worden de definitieve verbindingen tussen de dekmoten van een hangbrug gemaakt?",
    "instructie": "Juiste volgorde!",
    "vraag": "Zet de bouwstappen van een hangbrug in de juiste volgorde.",
    "stappen": [
      "Pylonen oprichten",
      "Loopbrug en hoofddraagkabels aanbrengen (spinnen)",
      "Hangers plaatsen",
      "Dekmoten hijsen, eerst in het midden, tijdelijk verbonden",
      "Definitieve verbindingen maken na ongeveer de helft van de moten"
    ],
    "tijd": 30,
    "uitleg": "Eerst de pylonen, dan de hoofddraagkabels (spinnen) en de hangers. De dekmoten worden vanaf het midden gehesen en tijdelijk verbonden; de definitieve verbindingen volgen pas als ongeveer de helft van de moten hangt.",
    "bron": "Syllabus H XVI, fig. 16.10",
    "start": KiddSpel.bouwHangbrug,
    "antwoord": "1. Pylonen oprichten\n2. Loopbrug en hoofddraagkabels aanbrengen (spinnen)\n3. Hangers plaatsen\n4. Dekmoten hijsen, eerst in het midden, tijdelijk verbonden\n5. Definitieve verbindingen maken na ongeveer de helft van de moten",
    "bediening": "Tik de stappen in de juiste volgorde aan; bij elke juiste stap wordt de brug verder gebouwd."
  },
  {
    "id": "kidd-xvi-091-vollewandligger-als-verstijvingsligger-werd",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVI Hangbrug: Een vollewandligger als verstijvingsligger werd lang afgewezen. Waarom kan dat vandaag wel?",
    "instructie": "Kies!",
    "vraag": "Een vollewandligger als verstijvingsligger werd lang afgewezen. Waarom kan dat vandaag wel?",
    "opties": [
      "Aerodynamische profilering compenseert de lage torsiestijfheid",
      "Het staal is vandaag veel sterker",
      "Vollewandliggers zijn nu in hogesterktestaal",
      "Vollewandliggers worden nu als koker gebouwd"
    ],
    "juist": 0,
    "uitleg": "Met een aerodynamische profilering is het gebrek aan torsiestijfheid geen beperking meer.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig16-4.png",
    "bron": "Syllabus H XVI, fig. 16.4"
  },
  {
    "id": "kidd-xvii-092-hoeveel-weegt-massieve-betonnen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Hoeveel weegt een massieve betonnen dekplaat van 30 cm dik?",
    "instructie": "Kies!",
    "vraag": "Hoeveel weegt een massieve betonnen dekplaat van 30 cm dik?",
    "opties": [
      "Ca. 7,5 kN/m²",
      "Ca. 0,75 kN/m²",
      "Ca. 25 kN/m²",
      "Ca. 75 kN/m²"
    ],
    "juist": 0,
    "uitleg": "0,30 m × 25 kN/m³ = 7,5 kN/m².",
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-093-betonnen-dek-30-cm",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Een betonnen dek van 30 cm (7,5 kN/m²) is 10 m breed en 40 m lang. Elk blok van 10 m × 10 m weegt 750 kN. Hoeveel weegt het hele dek?",
    "instructie": "Weeg het dek!",
    "vraag": "Een betonnen dek van 30 cm (7,5 kN/m²) is 10 m breed en 40 m lang. Hoeveel weegt het hele dek?",
    "min": 0,
    "max": 7500,
    "stap": 250,
    "juist": 3000,
    "tolerantie": 0,
    "eenheid": "kN",
    "startwaarde": 0,
    "uitleg": "400 m² × 7,5 kN/m² = 3000 kN, of 120 m³ beton × 25 kN/m³ = 3000 kN.",
    "bron": "Syllabus H XVII",
    "start": KiddSpel.betonStorten,
    "breedte": 10,
    "lengte": 40,
    "dikte": 0.3,
    "antwoord": "3000 kN",
    "bediening": "Beweeg over het dek (of sleep met je vinger) om beton te storten; de teller toont het gestorte volume. Stel daarna het gewicht in en tik op Bevestig.",
    "tijd": 60
  },
  {
    "id": "kidd-xvii-094-zoekt-vooral-grote-overspanningen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Waarom zoekt men vooral bij grote overspanningen en beweegbare bruggen een lichter brugdek dan een massieve betonplaat?",
    "instructie": "Kies!",
    "vraag": "Waarom zoekt men vooral bij grote overspanningen en beweegbare bruggen een lichter brugdek dan een massieve betonplaat?",
    "opties": [
      "Het eigengewicht wordt een groot deel van de totale belasting",
      "Beton kan bij grote overspanningen geen druk opnemen",
      "Een lichter dek is minder gevoelig voor vermoeiing",
      "Een lichter dek is altijd goedkoper"
    ],
    "juist": 0,
    "uitleg": "Het eigengewicht van het dek wordt een groot deel van de totale belasting, en bij een beweegbare brug moet het mee bewogen en gebalanceerd worden.",
    "tijd": 20,
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-095-uit-onderdelen-bestaat-orthotrope",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Uit welke onderdelen bestaat een orthotrope rijvloer?",
    "instructie": "Sleep de woorden!",
    "uitleg": "Uit welke onderdelen bestaat een orthotrope rijvloer? Dunne staalplaat, langsverstijvers en dwarsdragers.",
    "bron": "Syllabus H XVII, fig. 17.3",
    "start": KiddSpel.woordenSlepen,
    "zin": "Een orthotrope rijvloer is een dunne ___, in langse richting verstijfd door ___ en in dwarse richting door ___.",
    "woorden": [
      "staalplaat",
      "langsverstijvers",
      "dwarsdragers"
    ],
    "extra": [
      "betonplaat",
      "hoofdliggers"
    ],
    "illustratie": "img/kidd-fig17-3.png",
    "antwoord": "staalplaat / langsverstijvers / dwarsdragers",
    "bediening": "Sleep elk woord naar de juiste open plek (of tik een woord en daarna de plek). Tik op Klaar."
  },
  {
    "id": "kidd-xvii-096-structurele-anisotropie-orthotrope-rijvloer",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Wat is structurele anisotropie bij een orthotrope rijvloer?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Langse en dwarse verstijving staan loodrecht op elkaar en hebben een sterk verschillende stijfheid.",
    "bron": "Syllabus H XVII, fig. 17.3",
    "illustratie": "img/kidd-fig17-3.png",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "“Orthotroop” is een samentrekking van orthogonaal en anisotroop.",
        "klopt": true
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt: sparen."
  },
  {
    "id": "kidd-xvii-097-dikte-heeft-dekplaat-orthotrope",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Welke dikte heeft de dekplaat van een orthotrope rijvloer?",
    "instructie": "Kies!",
    "vraag": "Welke dikte heeft de dekplaat van een orthotrope rijvloer?",
    "opties": [
      "12 à 18 mm",
      "3 à 5 mm",
      "6 à 8 mm",
      "25 à 30 mm"
    ],
    "juist": 0,
    "uitleg": "Volgens de cursus 12 à 18 mm; in de moderne praktijk kiest men wegens vermoeiing minstens 14 à 16 mm.",
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-098-verschil-tussen-open-gesloten",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Wat is het verschil tussen open en gesloten langsverstijvers?",
    "instructie": "Kies!",
    "vraag": "Wat is het verschil tussen open en gesloten langsverstijvers?",
    "opties": [
      "Open: torsieslap; gesloten: torsiestijf",
      "Open: torsiestijf; gesloten: torsieslap",
      "Open: dikker; gesloten: dunner",
      "Geen verschil in torsie"
    ],
    "juist": 0,
    "afbeelding": "img/kidd-fig17-4.png",
    "bron": "Syllabus H XVII, fig. 17.4"
  },
  {
    "id": "kidd-xvii-099-kiest-vermoeiing-doorgaande-langsverstijvers",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Waarom kiest men bij vermoeiing voor doorgaande langsverstijvers?",
    "instructie": "Kies!",
    "vraag": "Waarom kiest men bij vermoeiing voor doorgaande langsverstijvers?",
    "opties": [
      "Een betere vermoeiingssterkte",
      "Ze zijn goedkoper te lassen",
      "Het dek wordt lichter",
      "Er zijn geen uitsparingen nodig"
    ],
    "juist": 0,
    "uitleg": "Een onderbroken verstijver vraagt een kruislas met een slechte kerfklasse; een doorgaande verstijver vermijdt dat.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig17-5.png",
    "bron": "Syllabus H XVII, fig. 17.5"
  },
  {
    "id": "kidd-xvii-100-vorm-hebben-dwarsdragers-doorgaans",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Welke vorm hebben de dwarsdragers doorgaans?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "Het zijn gelaste omgekeerde T-doorsneden die samen met de dekplaat een I-vorm vormen.",
    "bron": "Syllabus H XVII",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "De dwarsdragers van een orthotrope rijvloer zijn doorgaans gewalste I-profielen.",
        "klopt": false
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt niet: wegschieten."
  },
  {
    "id": "kidd-xvii-101-orthotroop-dek-omgekeerde-positie",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Waarom wordt een orthotroop dek in omgekeerde positie gefabriceerd?",
    "instructie": "Kies!",
    "vraag": "Waarom wordt een orthotroop dek in omgekeerde positie gefabriceerd?",
    "opties": [
      "Alle lassen kunnen onder de hand worden uitgevoerd",
      "Om het dek lichter te maken",
      "Om het te kunnen vervoeren",
      "Om de verstijvers tijdens transport te beschermen"
    ],
    "juist": 0,
    "tijd": 20,
    "afbeelding": "img/kidd-fig17-5.png",
    "bron": "Syllabus H XVII, fig. 17.5"
  },
  {
    "id": "kidd-xvii-102-welk-voordeel-hebben-torsiestijve",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Welk voordeel hebben torsiestijve (gesloten) langsverstijvers wat lassen betreft?",
    "instructie": "Vul aan!",
    "vraag": "Bij gelijke afstand tussen de lijfplaten zijn bij kokervormige langsverstijvers maar ___ zoveel lassen nodig.",
    "opties": [
      "half",
      "dubbel",
      "vier keer",
      "even"
    ],
    "juist": 0,
    "uitleg": "Welk voordeel hebben torsiestijve (gesloten) langsverstijvers wat lassen betreft? Slechts half zoveel lassen bij gelijke afstand tussen lijfplaten.",
    "afbeelding": "img/kidd-fig17-4.png",
    "bron": "Syllabus H XVII, fig. 17.4"
  },
  {
    "id": "kidd-xvii-103-bruggen-open-langsverstijvers-nog",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Voor welke bruggen zijn open langsverstijvers nog een goede keuze?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Daar zijn de belastingen meer gespreid.",
    "bron": "Syllabus H XVII, fig. 17.4",
    "illustratie": "img/kidd-fig17-4.png",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Open langsverstijvers kunnen nog een goede keuze zijn voor voetgangers- en fietsersbruggen.",
        "klopt": true
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt: sparen."
  },
  {
    "id": "kidd-xvii-104-afstand-tussen-dwarsdragers-aanbevolen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Welke afstand tussen dwarsdragers is aanbevolen bij een orthotrope rijvloer?",
    "instructie": "Kies!",
    "vraag": "Welke afstand tussen dwarsdragers is aanbevolen bij een orthotrope rijvloer?",
    "opties": [
      "4 à 5 m",
      "0,5 à 1 m",
      "10 à 12 m",
      "20 à 25 m"
    ],
    "juist": 0,
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-106-methode-gebruikt-analytische-berekening",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Welke methode gebruikt men voor de analytische berekening van orthotrope dekken?",
    "instructie": "Wat past niet?",
    "vraag": "Wat hoort er niet bij? Wat niet bij de berekening van orthotrope rijvloeren hoort.",
    "opties": [
      "Engesser",
      "Eindige elementen",
      "Troitsky",
      "Wolchuk"
    ],
    "juist": 0,
    "uitleg": "Engesser hoort er niet bij. Welke methode gebruikt men voor de analytische berekening van orthotrope dekken? De methode van Pelikan en Esslinger.",
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-107-waaraan-schadegevallen-orthotrope-bruggen",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Waaraan zijn schadegevallen bij orthotrope bruggen sinds de jaren 70 te wijten?",
    "instructie": "Schiet de foute weg!",
    "vraag": "Welke uitspraken hebben betrekking op de oorzaak van vermoeiingsschade aan orthotrope rijvloeren sinds de jaren 70?",
    "tijd": 35,
    "uitleg": "Juist zijn: Meer verkeer, dus meer cycli; Zwaardere voertuigen, dus grotere spanningsamplitude; Enkelvoudige breedbanden met kleiner contactoppervlak.",
    "bron": "Syllabus H XVII, fig. 17.8",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Meer verkeer, dus meer cycli",
        "klopt": true
      },
      {
        "tekst": "Zwaardere voertuigen, dus grotere spanningsamplitude",
        "klopt": true
      },
      {
        "tekst": "Te lage staalsterkte",
        "klopt": false
      },
      {
        "tekst": "Enkelvoudige breedbanden met kleiner contactoppervlak",
        "klopt": true
      },
      {
        "tekst": "Corrosie door strooizout",
        "klopt": false
      }
    ],
    "bediening": "Tik op een uitspraak die niet klopt: de houwitser op de oever schiet ze van het brugdek. Raak je een juiste, dan is het fout. Tik op Klaar als alle foute weg zijn.",
    "antwoord": "Wegschieten: Te lage staalsterkte; Corrosie door strooizout"
  },
  {
    "id": "kidd-xvii-108-orthotrope-plaat-ugt-veel",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Waarom is een orthotrope plaat in de UGT veel sterker dan elastisch berekend?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "Door de hoge inwendige onbepaaldheid.",
    "bron": "Syllabus H XVII",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Een orthotrope plaat is in de UGT veel sterker dan elastisch berekend, dankzij membraanwerking en herverdeling van de lasten.",
        "klopt": true
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt: laten staan."
  },
  {
    "id": "kidd-xvii-109-kostprijs-orthotrope-rijvloer-tov",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Wat is de kostprijs van een orthotrope rijvloer t.o.v. een betonnen?",
    "instructie": "Kies!",
    "vraag": "Wat is de kostprijs van een orthotrope rijvloer t.o.v. een betonnen?",
    "opties": [
      "Ca. 4 keer zo hoog",
      "Ca. gelijk",
      "Ca. 4 keer zo laag",
      "Ca. 10 keer zo hoog"
    ],
    "juist": 0,
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-110-gewicht-orthotrope-rijvloer-tov",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Wat is het gewicht van een orthotrope rijvloer t.o.v. een betonnen?",
    "instructie": "Vul aan!",
    "vraag": "In eerste benadering: kostprijs orthotrope rijvloer = kostprijs betonnen rijvloer × ___, en gewicht = gewicht betonnen rijvloer ÷ ___. (in volgorde)",
    "opties": [
      "4 / 4",
      "10 / 4",
      "4 / 2",
      "4 / 10"
    ],
    "juist": 0,
    "uitleg": "Wat is het gewicht van een orthotrope rijvloer t.o.v. een betonnen? Ca. een kwart.",
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-111-waaruit-bestaat-isotrope-sandwichvloer",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Waaruit bestaat de isotrope sandwichvloer?",
    "instructie": "Sparen of gooien?",
    "vraag": "Welke uitspraken hebben betrekking op de isotrope sandwichvloer?",
    "tijd": 35,
    "uitleg": "Juist zijn: Twee dunne stalen platen van 6 à 10 mm; Zelfverdichtend beton tussen de platen; Dwarse ribben maken het dek isotroop; Polystyreenblokken vormen de uitsparingen.",
    "bron": "Syllabus H XVII, fig. 17.9",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Dwarse ribben maken het dek isotroop",
        "klopt": true
      },
      {
        "tekst": "Polystyreenblokken vormen de uitsparingen",
        "klopt": true
      },
      {
        "tekst": "Twee dunne stalen platen van 6 à 10 mm",
        "klopt": true
      },
      {
        "tekst": "Gepultrudeerde glasvezelprofielen",
        "klopt": false
      },
      {
        "tekst": "Torsieslappe open ribben",
        "klopt": false
      },
      {
        "tekst": "Zelfverdichtend beton tussen de platen",
        "klopt": true
      }
    ],
    "bediening": "Vrachtwagens met een uitspraak rijden één voor één de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "In het water: Gepultrudeerde glasvezelprofielen; Torsieslappe open ribben"
  },
  {
    "id": "kidd-xvii-112-zelfverdichtend-beton-zvb-cruciaal",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Waarom is zelfverdichtend beton (ZVB) cruciaal in de sandwichvloer?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "De tussenruimte (200-300 mm) en de ribbreedte (40-50 mm) laten geen verdichting toe; ZVB is nodig.",
    "bron": "Syllabus H XVII, fig. 17.10",
    "illustratie": "img/kidd-fig17-10.png",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "In de sandwichvloer kan gewoon beton gebruikt worden, als het goed getrild wordt.",
        "klopt": false
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt niet: in het water."
  },
  {
    "id": "kidd-xvii-113-kan-bovenplaat-sandwichvloer-30",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Waarom kan de bovenplaat van de sandwichvloer 30 à 40% dunner?",
    "instructie": "Kies!",
    "vraag": "Waarom kan de bovenplaat van de sandwichvloer 30 à 40% dunner?",
    "opties": [
      "Geen lasverbindingen: de toegelaten spanning verdubbelt",
      "Het beton draagt alles",
      "De plaat is voorgespannen",
      "De bovenplaat draagt geen lokale lasten meer"
    ],
    "juist": 0,
    "tijd": 20,
    "afbeelding": "img/kidd-fig17-9.png",
    "bron": "Syllabus H XVII, fig. 17.9"
  },
  {
    "id": "kidd-xvii-114-waaruit-bestaat-vezelversterkt-composiet",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Waaruit bestaat een vezelversterkt composiet?",
    "instructie": "Vul aan!",
    "vraag": "Een vezelversterkt composiet bestaat uit een ___ (bv. polyester) en versterkende ___ (bv. glas). (in volgorde)",
    "opties": [
      "polymeermatrix / vezels",
      "hars / wapening",
      "lijm / polymeren",
      "sterke binder / polymeer vezels"
    ],
    "juist": 0,
    "uitleg": "Waaruit bestaat een vezelversterkt composiet? Polymeermatrix (bv. polyester) met versterkende vezels (bv. glas).",
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-115-nadelen-pultrusie-tov-vacuminfusie",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Wat zijn nadelen van pultrusie t.o.v. vacuüm-infusie?",
    "instructie": "Schiet de foute weg!",
    "vraag": "Welke uitspraken hebben betrekking op pultrusie?",
    "tijd": 35,
    "uitleg": "Juist zijn: Continu proces met in theorie onbeperkte lengte; Relatief goedkoop door automatisering; Vezels lopen in één richting.",
    "bron": "Syllabus H XVII, fig. 17.14",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Veel manuele arbeid",
        "klopt": false
      },
      {
        "tekst": "Veel betere isotropie en 5 keer meer dwarskrachtcapaciteit",
        "klopt": false
      },
      {
        "tekst": "Vezels lopen in één richting",
        "klopt": true
      },
      {
        "tekst": "Relatief goedkoop door automatisering",
        "klopt": true
      },
      {
        "tekst": "Continu proces met in theorie onbeperkte lengte",
        "klopt": true
      }
    ],
    "bediening": "Tik op een uitspraak die niet klopt: de houwitser op de oever schiet ze van het brugdek. Raak je een juiste, dan is het fout. Tik op Klaar als alle foute weg zijn.",
    "antwoord": "Wegschieten: Veel manuele arbeid; Veel betere isotropie en 5 keer meer dwarskrachtcapaciteit"
  },
  {
    "id": "kidd-xvii-116-taken-vervult-dekplaat-orthotrope",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Welke taken vervult de dekplaat van een orthotrope rijvloer?",
    "instructie": "Sparen of gooien?",
    "vraag": "Welke uitspraken hebben betrekking op de taken van de dekplaat van een orthotrope rijvloer?",
    "tijd": 35,
    "uitleg": "Juist zijn: Verdeelt geconcentreerde lasten over naburige verstijvers; Is bovenflens van de langsverstijvers; Is bovenflens van de dwarsdragers; Kan meewerken als flens van de hoofdliggers (shear lag).",
    "bron": "Syllabus H XVII, fig. 17.6",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Kan meewerken als flens van de hoofdliggers (shear lag)",
        "klopt": true
      },
      {
        "tekst": "Is bovenflens van de langsverstijvers",
        "klopt": true
      },
      {
        "tekst": "Is enkel waterdichting zonder structurele functie",
        "klopt": false
      },
      {
        "tekst": "Is bovenflens van de dwarsdragers",
        "klopt": true
      },
      {
        "tekst": "Verdeelt geconcentreerde lasten over naburige verstijvers",
        "klopt": true
      }
    ],
    "bediening": "Vrachtwagens met een uitspraak rijden één voor één de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "In het water: Is enkel waterdichting zonder structurele functie"
  },
  {
    "id": "kidd-xvii-117-verhogen-enkelvoudige-breedbanden-super",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Waarom verhogen enkelvoudige breedbanden (super singles) de vermoeiingsschade?",
    "instructie": "Kies!",
    "vraag": "Waarom verhogen enkelvoudige breedbanden (super singles) de vermoeiingsschade?",
    "opties": [
      "Een kleiner contactoppervlak geeft hogere lokale spanningen",
      "Ze zijn zwaarder dan dubbele banden",
      "Ze hebben meer assen per vrachtwagen",
      "Ze verdelen de last over meer verstijvers"
    ],
    "juist": 0,
    "uitleg": "Kleiner contactoppervlak: hogere lokale spanningen bij gelijke last.",
    "tijd": 20,
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-118-nadeel-thermohardend-composiet",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Wat is een voor- en een nadeel van thermohardend composiet?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "Het heeft weinig kruip maar kan niet gelast worden; thermoplastisch composiet wel.",
    "bron": "Syllabus H XVII",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Thermohardend composiet kan gelast worden.",
        "klopt": false
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt niet: wegschieten."
  },
  {
    "id": "kidd-xvii-119-nuanceer-composiet-10-keer",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Nuanceer: “composiet is 10 keer sterker dan staal”.",
    "instructie": "Schiet de foute weg!",
    "vraag": "Welke uitspraken zijn juist bij de bewering “composiet is 10 keer sterker dan staal”?",
    "tijd": 35,
    "uitleg": "Juist zijn: Per kg kan de sterkte in vezelrichting veel hoger zijn dan die van staal; De stijfheid (E-modulus) van glasvezelcomposiet is veel lager dan die van staal; Dwars op de vezels is de sterkte veel lager; Bij een composietbrug zijn doorbuiging en trillingen meestal bepalend.",
    "bron": "Syllabus H XVII, fig. 17.13; Examen (ander jaar), vraag 6",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Composiet heeft ook een veel hogere stijfheid dan staal",
        "klopt": false
      },
      {
        "tekst": "Een composietbrug wordt daarom op sterkte (UGT) gedimensioneerd",
        "klopt": false
      },
      {
        "tekst": "De stijfheid (E-modulus) van glasvezelcomposiet is veel lager dan die van staal",
        "klopt": true
      },
      {
        "tekst": "Per kg kan de sterkte in vezelrichting veel hoger zijn dan die van staal",
        "klopt": true
      },
      {
        "tekst": "Bij een composietbrug zijn doorbuiging en trillingen meestal bepalend",
        "klopt": true
      },
      {
        "tekst": "Dwars op de vezels is de sterkte veel lager",
        "klopt": true
      }
    ],
    "bediening": "Tik op een uitspraak die niet klopt: de houwitser op de oever schiet ze van het brugdek. Raak je een juiste, dan is het fout. Tik op Klaar als alle foute weg zijn.",
    "antwoord": "Wegschieten: Composiet heeft ook een veel hogere stijfheid dan staal; Een composietbrug wordt daarom op sterkte (UGT) gedimensioneerd"
  },
  {
    "id": "kidd-xvii-120-welk-criterium-bepaalt-meestal",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "slepen",
    "onderwerp": "H XVII Brugdekken: Welk criterium bepaalt meestal het ontwerp van een stalen orthotrope rijvloer?",
    "instructie": "Koppel!",
    "vraag": "Het brugtype aan het criterium dat het voorontwerp meestal bepaalt.",
    "doelen": [
      {
        "id": "d0",
        "label": "Gewapend beton"
      },
      {
        "id": "d1",
        "label": "Voorgespannen beton"
      },
      {
        "id": "d2",
        "label": "Composiet voetgangersbrug"
      },
      {
        "id": "d3",
        "label": "Stalen orthotrope rijvloer"
      }
    ],
    "stukken": [
      {
        "label": "uiterste grenstoestand",
        "doel": "d0"
      },
      {
        "label": "gebruiksgrenstoestand",
        "doel": "d1"
      },
      {
        "label": "vervormingen en trillingen",
        "doel": "d2"
      },
      {
        "label": "vermoeiing",
        "doel": "d3"
      }
    ],
    "tijd": 30,
    "bron": "Syllabus H XVII; Examen jan. 2022, vraag 1"
  },
  {
    "id": "kidd-xvii-121-zware-vrachtwagen-geeft-2",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Een zware vrachtwagen geeft een 2 keer zo grote spanningsvariatie als een lichte. Hoeveel keer meer vermoeiingsschade geeft hij per passage (Wöhler, m = 3)?",
    "instructie": "Kies!",
    "vraag": "Een zware vrachtwagen geeft een 2 keer zo grote spanningsvariatie als een lichte. Hoeveel keer meer vermoeiingsschade geeft hij per passage (Wöhler, m = 3)?",
    "opties": [
      "8 keer",
      "2 keer",
      "4 keer",
      "6 keer"
    ],
    "juist": 0,
    "uitleg": "De schade per cyclus is evenredig met Δσ^m. Met m = 3: 2³ = 8 keer meer schade.",
    "tijd": 20,
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-122-mag-je-volgens-palmgrenminer",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XVII Brugdekken: Wat mag je volgens Palmgren-Miner optellen?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Elke asovergang is een afzonderlijke cyclus. Je berekent de schade van elke cyclus en telt enkel de SCHADE op (Miner), nooit spanningen of assen.",
    "bron": "Syllabus H XVII",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Om de schade van één vrachtwagen met 5 assen te berekenen, mag je de spanningen van de 5 asovergangen optellen tot één grote cyclus.",
        "klopt": false
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt niet: in het water."
  },
  {
    "id": "kidd-xvii-123-telt-halve-cyclus-mee",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Hoe telt een halve cyclus mee in de Miner-som?",
    "instructie": "Vul aan!",
    "vraag": "Een halve cyclus telt in de Miner-som mee als (___) / N. Het aantal cycli tot falen N halveren is fout, want dan ___ je de schade. (in volgorde)",
    "opties": [
      "n/2 / verdubbel",
      "halveer / verdubbel",
      "verdubbel / n/2",
      "2n / verdubbel"
    ],
    "juist": 0,
    "uitleg": "Hoe telt een halve cyclus mee in de Miner-som? (n/2) / N.",
    "tijd": 20,
    "bron": "Syllabus H XVII"
  },
  {
    "id": "kidd-xvii-124-hebben-enkelvoudige-breedbanden-veel",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVII Brugdekken: Waarom hebben enkelvoudige breedbanden veel invloed op de dekplaat en de aansluiting verstijver-dekplaat, maar weinig op de hoofdliggers?",
    "instructie": "Kies!",
    "vraag": "Waarom hebben enkelvoudige breedbanden veel invloed op de dekplaat en de aansluiting verstijver-dekplaat, maar weinig op de hoofdliggers?",
    "opties": [
      "Ze spelen enkel bij een kleine invloedslengte",
      "De hoofdliggers zijn in beton uitgevoerd",
      "Breedbanden zijn lichter dan dubbele banden",
      "De hoofdliggers zijn niet gelast"
    ],
    "juist": 0,
    "uitleg": "Het kleinere contactoppervlak speelt enkel bij een kleine invloedslengte; voor de hoofdliggers telt alleen de totale aslast.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig17-6.png",
    "bron": "Syllabus H XVII, fig. 17.6"
  },
  {
    "id": "kidd-xviii-125-worden-beweegbare-bruggen-ingedeeld",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVIII Beweegbare bruggen: Hoe worden beweegbare bruggen ingedeeld?",
    "instructie": "Vul aan!",
    "vraag": "Beweegbare bruggen deelt men in naar de wijze van bewegen: ___ of ___ om of langs de x-, y- of z-as. (in volgorde)",
    "opties": [
      "rotatie / translatie",
      "translatie / rotatie",
      "rotatie / buiging",
      "rotatie / torsie"
    ],
    "juist": 0,
    "uitleg": "Hoe worden beweegbare bruggen ingedeeld? Naar de wijze van bewegen: rotatie of translatie om/langs x-, y- of z-as.",
    "afbeelding": "img/kidd-fig18-1.png",
    "bron": "Syllabus H XVIII, fig. 18.1"
  },
  {
    "id": "kidd-xviii-126-beweging-maakt-draaibrug",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVIII Beweegbare bruggen: Welke beweging maakt een draaibrug?",
    "instructie": "Kies!",
    "vraag": "Welke beweging maakt een draaibrug?",
    "opties": [
      "Rotatie om de z-as",
      "Rotatie om de x-as",
      "Rotatie om de y-as",
      "Translatie langs de z-as"
    ],
    "juist": 0,
    "uitleg": "Een draaibrug draait om een verticale as (de z-as).",
    "afbeelding": "img/kidd-fig18-8.png",
    "bron": "Syllabus H XVIII, fig. 18.8"
  },
  {
    "id": "kidd-xviii-127-ophaalbrug-nooit-volledig-gebalanceerd",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XVIII Beweegbare bruggen: Waarom is een ophaalbrug nooit volledig gebalanceerd?",
    "instructie": "Kies!",
    "vraag": "Waarom is een ophaalbrug nooit volledig gebalanceerd?",
    "opties": [
      "Anders kan hij vanzelf openen",
      "Om materiaal te besparen in de balans",
      "Wegens thermische uitzetting van het dek",
      "Omdat de aandrijving dat niet aankan"
    ],
    "juist": 0,
    "uitleg": "Een volledig gebalanceerde brug kan door trilling of windzuiging uit zichzelf openen.",
    "tijd": 20,
    "afbeelding": "img/kidd-fig18-5.png",
    "bron": "Syllabus H XVIII, fig. 18.5"
  },
  {
    "id": "kidd-xviii-128-ophaalbrug-t-gdekd-gballastb",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "slepen",
    "onderwerp": "H XVIII Beweegbare bruggen: Ophaalbrug: T = (G_dek·d − G_ballast·b) / t. Wat gebeurt er met de ophaalkracht T bij elke wijziging?",
    "instructie": "Groter of kleiner?",
    "vraag": "Ophaalbrug: T = (G_dek·d − G_ballast·b) / t. Sleep elke wijziging naar wat er met de ophaalkracht T gebeurt.",
    "doelen": [
      {
        "id": "groter",
        "label": "T wordt groter"
      },
      {
        "id": "kleiner",
        "label": "T wordt kleiner"
      }
    ],
    "stukken": [
      {
        "label": "Zwaarder dek (bv. dikkere slijtlaag)",
        "doel": "groter"
      },
      {
        "label": "Zwaardere ballastkist",
        "doel": "kleiner"
      },
      {
        "label": "Ballast verder van het draaipunt (b groter)",
        "doel": "kleiner"
      },
      {
        "label": "Langere balans (t groter)",
        "doel": "kleiner"
      }
    ],
    "uitleg": "Zwaarder dek: T groter; zwaardere ballast, ballast verder van het draaipunt of langere balans: T kleiner.",
    "bron": "Syllabus H XVIII, fig. 18.5"
  },
  {
    "id": "kidd-xix-130-doorsnede-staalbetonbrug-principe-opgebouwd",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "slepen",
    "onderwerp": "H XIX Staal-beton: Hoe is de doorsnede van een staal-betonbrug in principe opgebouwd?",
    "instructie": "Bouw de doorsnede!",
    "vraag": "Een staal-betonligger buigt door. Sleep elk materiaal naar de flens waar het hoort.",
    "doelen": [
      {
        "id": "boven",
        "label": "Bovenflens (druk)"
      },
      {
        "id": "onder",
        "label": "Onderflens (trek)"
      }
    ],
    "stukken": [
      {
        "label": "Beton",
        "doel": "boven"
      },
      {
        "label": "Staal",
        "doel": "onder"
      }
    ],
    "uitleg": "Beton als gedrukte bovenflens, staal als getrokken onderflens.",
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-131-bruggen-gemengde-staalbetonbouw-hoofdzakelijk",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIX Staal-beton: Voor welke bruggen is gemengde staal-betonbouw hoofdzakelijk geschikt?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "Vooral voor bruggen met hooggelegen rijvloer: beton boven in druk, staal onder in trek.",
    "bron": "Syllabus H XIX",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Staal-betonbouw is vooral geschikt voor bruggen met laaggelegen rijvloer.",
        "klopt": false
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt niet: wegschieten."
  },
  {
    "id": "kidd-xix-132-speelt-constructiewijze-betonnen-dek",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Waarom speelt de constructiewijze van het betonnen dek een grote rol?",
    "instructie": "Vul aan!",
    "vraag": "De constructiewijze moet ervoor zorgen dat er geen ___ in de betonnen bovenregel optreedt.",
    "opties": [
      "trek",
      "druk",
      "kruip"
    ],
    "juist": 0,
    "uitleg": "Waarom speelt de constructiewijze van het betonnen dek een grote rol? Er mag geen trek in de betonnen bovenregel optreden (scheuren).",
    "tijd": 20,
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-133-effect-kruip-beton-spanningen",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIX Staal-beton: Wat is het effect van kruip van het beton op de spanningen?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Zo kan ook een beoogde voorspanning in het beton verloren gaan.",
    "bron": "Syllabus H XIX",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Door kruip nemen de spanningen in het beton af en in het staal toe.",
        "klopt": true
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt: sparen."
  },
  {
    "id": "kidd-xix-134-welk-voordeel-heeft-betonnen",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIX Staal-beton: Welk voordeel heeft een betonnen dek t.o.v. een orthotroop dek?",
    "instructie": "Sparen of gooien?",
    "vraag": "Welke uitspraken hebben betrekking op de voordelen van staal-beton t.o.v. een volledig stalen brug?",
    "tijd": 35,
    "uitleg": "Juist zijn: Een betonnen dek is eenvoudiger en goedkoper dan een orthotroop dek; Lager rijgeluid door de grotere massa; Kan een doorgaand ballastbed dragen; Minder invloed van vermoeiing in het staal.",
    "bron": "Syllabus H XIX",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Lager rijgeluid door de grotere massa",
        "klopt": true
      },
      {
        "tekst": "Een betonnen dek is eenvoudiger en goedkoper dan een orthotroop dek",
        "klopt": true
      },
      {
        "tekst": "Kan een doorgaand ballastbed dragen",
        "klopt": true
      },
      {
        "tekst": "Minder invloed van vermoeiing in het staal",
        "klopt": true
      },
      {
        "tekst": "Lichter dan een volledig stalen brug",
        "klopt": false
      }
    ],
    "bediening": "Vrachtwagens met een uitspraak rijden één voor één de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "In het water: Lichter dan een volledig stalen brug"
  },
  {
    "id": "kidd-xix-135-rijgeluid-spoorbruggen-staalbeton-lager",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Waarom is het rijgeluid bij spoorbruggen in staal-beton lager dan bij stalen bruggen?",
    "instructie": "Kies!",
    "vraag": "Waarom is het rijgeluid bij spoorbruggen in staal-beton lager dan bij stalen bruggen?",
    "opties": [
      "Grotere massa",
      "Grotere stijfheid van het staal",
      "Rubberen opleggers",
      "Kortere overspanningen"
    ],
    "juist": 0,
    "tijd": 20,
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-136-welk-voordeel-heeft-staalbetonbrug",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIX Staal-beton: Welk voordeel heeft een staal-betonbrug t.o.v. een betonbrug in de bouwfase?",
    "instructie": "Schiet de foute weg!",
    "vraag": "Welke uitspraken hebben betrekking op de voordelen van staal-beton t.o.v. een betonbrug?",
    "tijd": 35,
    "uitleg": "Juist zijn: De stalen ligger wordt in het werkhuis geprefabriceerd; De stalen ligger draagt het verse beton zonder tijdelijke ondersteuning; De stalen ligger dient als bekisting; Lichter, dus lichtere kolommen, landhoofden en funderingen.",
    "bron": "Syllabus H XIX",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "De stalen ligger wordt in het werkhuis geprefabriceerd",
        "klopt": true
      },
      {
        "tekst": "De stalen ligger dient als bekisting",
        "klopt": true
      },
      {
        "tekst": "Lager rijgeluid",
        "klopt": false
      },
      {
        "tekst": "Lichter, dus lichtere kolommen, landhoofden en funderingen",
        "klopt": true
      },
      {
        "tekst": "De stalen ligger draagt het verse beton zonder tijdelijke ondersteuning",
        "klopt": true
      }
    ],
    "bediening": "Tik op een uitspraak die niet klopt: de houwitser op de oever schiet ze van het brugdek. Raak je een juiste, dan is het fout. Tik op Klaar als alle foute weg zijn.",
    "antwoord": "Wegschieten: Lager rijgeluid"
  },
  {
    "id": "kidd-xix-137-funderingen-landhoofden-staalbetonbruggen-lichter",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Waarom zijn funderingen en landhoofden bij staal-betonbruggen lichter?",
    "instructie": "Kies!",
    "vraag": "Waarom zijn funderingen en landhoofden bij staal-betonbruggen lichter?",
    "opties": [
      "Ze zijn lichter dan betonbruggen",
      "Staal heeft een hogere sterkte",
      "Het beton is voorgespannen",
      "Er zijn minder pijlers nodig"
    ],
    "juist": 0,
    "uitleg": "Staal-betonbruggen zijn lichter dan betonbruggen.",
    "tijd": 20,
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-138-voordeel-staalbeton-tov-volledig",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Wat is een voordeel van staal-beton t.o.v. volledig staal wat vermoeiing betreft?",
    "instructie": "Kies!",
    "vraag": "Wat is een voordeel van staal-beton t.o.v. volledig staal wat vermoeiing betreft?",
    "opties": [
      "De invloed van vermoeiing is kleiner",
      "Vermoeiing speelt geen enkele rol",
      "De lassen zijn sterker",
      "Het beton neemt de cycli op"
    ],
    "juist": 0,
    "uitleg": "De invloed van vermoeiing in het staal is lager.",
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-139-drie-secties-verifieert-staalbetonligger",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "slepen",
    "onderwerp": "H XIX Staal-beton: Welke drie secties verifieert men in een staal-betonligger?",
    "instructie": "Koppel!",
    "vraag": "Wat wordt in de volgende snedes gecontroleerd?",
    "doelen": [
      {
        "id": "d0",
        "label": "Snede 1"
      },
      {
        "id": "d1",
        "label": "Snede 2"
      },
      {
        "id": "d2",
        "label": "Snede 3"
      }
    ],
    "stukken": [
      {
        "label": "maximaal buigmoment",
        "doel": "d0"
      },
      {
        "label": "maximale verticale dwarskracht",
        "doel": "d1"
      },
      {
        "label": "maximale horizontale schuifkracht",
        "doel": "d2"
      }
    ],
    "tijd": 30,
    "bron": "Syllabus H XIX, fig. 19.1",
    "illustratie": "img/kidd-fig19-1.png"
  },
  {
    "id": "kidd-xix-140-schuifvaste-verbinding",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Wat is een schuifvaste verbinding?",
    "instructie": "Kies!",
    "vraag": "Wat is een schuifvaste verbinding?",
    "opties": [
      "Ze brengt de schuifkracht tussen staal en beton over",
      "Ze brengt voorspanning in het beton",
      "Ze is een lasnaad tussen twee flenzen",
      "Ze laat staal en beton vrij glijden"
    ],
    "juist": 0,
    "uitleg": "Verbinding die de horizontale schuifkracht tussen staal en beton overbrengt.",
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-141-connectoren-gebruikt-staalbetonbruggen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Welke connectoren gebruikt men in staal-betonbruggen?",
    "instructie": "Wat past niet?",
    "vraag": "Wat hoort er niet bij? Wat geen verbinding is tussen staal en beton.",
    "opties": [
      "Spanstreng",
      "Blokconnector",
      "Hoekstaal",
      "Stiftdeuvel"
    ],
    "juist": 0,
    "uitleg": "Spanstreng hoort er niet bij. Welke connectoren gebruikt men in staal-betonbruggen? Stiftdeuvels, blokconnectoren, hoekstalen.",
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-142-verhoogt-toevoegen-meer-connectoren",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIX Staal-beton: Verhoogt het toevoegen van meer connectoren dan nodig het opneembare moment in de middendoorsnede?",
    "instructie": "Schieten of laten?",
    "vraag": "Klopt deze uitspraak? Schiet ze weg als ze niet klopt.",
    "uitleg": "Het moment neemt niet toe; te weinig connectoren verlagen het wel.",
    "bron": "Syllabus H XIX",
    "start": KiddSpel.schutter,
    "uitspraken": [
      {
        "tekst": "Meer connectoren dan nodig verhoogt het opneembare moment in de middendoorsnede.",
        "klopt": false
      }
    ],
    "bediening": "Klopt de uitspraak niet? Tik erop en de houwitser schiet ze van het brugdek. Klopt ze wel? Tik dan op Klaar.",
    "antwoord": "Deze uitspraak klopt niet: wegschieten."
  },
  {
    "id": "kidd-xix-143-bijdrage-doorgaans-dwarskrachtcontrole-gebruikt",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Welke bijdrage wordt doorgaans in de dwarskrachtcontrole gebruikt?",
    "instructie": "Kies!",
    "vraag": "Welke bijdrage wordt doorgaans in de dwarskrachtcontrole gebruikt?",
    "opties": [
      "Enkel de lijfplaten van het staal",
      "Staal en beton samen",
      "Enkel de betonplaat",
      "De connectoren"
    ],
    "juist": 0,
    "uitleg": "Enkel de lijfplaten van de stalen ligger.",
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-144-kan-staalbetonbrug-sneller-gebouwd",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Waarom kan een staal-betonbrug sneller gebouwd worden dan een betonbrug?",
    "instructie": "Kies!",
    "vraag": "Waarom kan een staal-betonbrug sneller gebouwd worden dan een betonbrug?",
    "opties": [
      "Prefabricatie van de stalen ligger",
      "Beton hardt sneller uit",
      "Er is minder wapening nodig",
      "Er is geen wapening nodig"
    ],
    "juist": 0,
    "uitleg": "De stalen ligger wordt in het werkhuis geprefabriceerd.",
    "tijd": 20,
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-145-kan-staalbetonspoorbrug-efficient-dragen",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Wat kan een staal-betonspoorbrug efficiënt dragen, in tegenstelling tot een volledig stalen brug?",
    "instructie": "Kies!",
    "vraag": "Wat kan een staal-betonspoorbrug efficiënt dragen, in tegenstelling tot een volledig stalen brug?",
    "opties": [
      "Een doorgaand ballastbed",
      "Een orthotrope rijvloer",
      "Een open roosterdek",
      "Een tweede spoor op de onderregel"
    ],
    "juist": 0,
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-146-gevolgen-gescheurd-beton-bovenflens",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Wat zijn de gevolgen van gescheurd beton in de bovenflens?",
    "instructie": "Vul aan!",
    "vraag": "Gescheurd beton vertoont een vermindering van de ___- en ___stijfheid. (in volgorde)",
    "opties": [
      "rek / buig",
      "stuik / trek",
      "trek / rek",
      "torsie / buig"
    ],
    "juist": 0,
    "uitleg": "Wat zijn de gevolgen van gescheurd beton in de bovenflens? Lagere rek- en buigstijfheid en verminderde duurzaamheid.",
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-147-gebeurt-er-als-er",
    "auteur": "Kidd",
    "soort": "minigame",
    "type": "custom",
    "onderwerp": "H XIX Staal-beton: Wat gebeurt er als er minder connectoren zijn dan nodig?",
    "instructie": "Sparen of gooien?",
    "vraag": "Klopt de uitspraak op de vrachtwagen?",
    "uitleg": "Staal en beton werken dan deels als afzonderlijke onderdelen.",
    "bron": "Syllabus H XIX",
    "start": KiddSpel.vrachtwagens,
    "uitspraken": [
      {
        "tekst": "Met minder connectoren dan nodig werkt de balk niet volledig als samengestelde doorsnede.",
        "klopt": true
      }
    ],
    "bediening": "Een vrachtwagen met een uitspraak rijdt de brug op. Klopt de uitspraak, tik dan op Sparen; klopt ze niet, tik op Gooien en ze belandt in het water.",
    "antwoord": "Deze uitspraak klopt: sparen."
  },
  {
    "id": "kidd-xix-148-waar-dreigt-doorgaande-staalbetonligger",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Waar dreigt in een doorgaande staal-betonligger trek in het betonnen dek?",
    "instructie": "Kies!",
    "vraag": "Waar dreigt in een doorgaande staal-betonligger trek in het betonnen dek?",
    "opties": [
      "Boven de tussensteunpunten",
      "In het midden van de velden",
      "Aan de eindopleggingen",
      "Nergens, beton zit altijd in druk"
    ],
    "juist": 0,
    "uitleg": "Boven de tussensteunpunten is het moment negatief, dus is de bovenflens (het beton) getrokken.",
    "tijd": 20,
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-149-waar-schuifkracht-connectoren-eenvoudig",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Waar is de schuifkracht op de connectoren van een eenvoudig opgelegde staal-betonligger onder gelijkmatige last het grootst?",
    "instructie": "Kies!",
    "vraag": "Waar is de schuifkracht op de connectoren van een eenvoudig opgelegde staal-betonligger onder gelijkmatige last het grootst?",
    "opties": [
      "Nabij de opleggingen",
      "In het midden van de overspanning",
      "Overal even groot",
      "Op een kwart van de overspanning"
    ],
    "juist": 0,
    "uitleg": "Nabij de opleggingen, waar de dwarskracht het grootst is (snede 3).",
    "tijd": 20,
    "bron": "Syllabus H XIX"
  },
  {
    "id": "kidd-xix-150-vermoeiing-staal-staalbetonbrug-minder",
    "auteur": "Kidd",
    "soort": "flashcard",
    "type": "flashcard",
    "onderwerp": "H XIX Staal-beton: Waarom is vermoeiing in het staal van een staal-betonbrug minder kritisch dan in een volledig stalen brug?",
    "instructie": "Kies!",
    "vraag": "Waarom is vermoeiing in het staal van een staal-betonbrug minder kritisch dan in een volledig stalen brug?",
    "opties": [
      "Het zware dek verkleint het verkeersaandeel in de spanningen",
      "Het beton beschermt het staal tegen corrosie en vocht",
      "De connectoren vangen de lastwisselingen op",
      "Het beton houdt de lassen permanent in druk"
    ],
    "juist": 0,
    "uitleg": "Het zware betonnen dek verkleint het aandeel van het verkeer in de spanningsvariatie en vervangt de vermoeiingsgevoelige gelaste orthotrope details onder de wielen.",
    "tijd": 20,
    "bron": "Syllabus H XIX"
  },

  /* ---- Oorspronkelijke voorbeelden (H IV) ---- */
  {
    id: 'kidd-combinaties-frequentie',
    auteur: 'Kidd',
    soort: 'minigame',
    type: 'slepen',
    onderwerp: 'Belastingscombinaties in de GGT',
    instructie: 'Hoe vaak komt het voor?',
    doelen: [
      { id: 'jaar', label: '1× per jaar' },
      { id: 'week', label: '1× per week' },
      { id: 'dag',  label: '1× per dag' }
    ],
    stukken: [
      { label: 'Zeldzame combinatie', doel: 'jaar' },
      { label: '(In)frequente combinatie', doel: 'week' },
      { label: 'Quasi-permanente combinatie', doel: 'dag' }
    ],
    uitleg: 'Zeldzame combinatie: vervormingen en scheurvorming (gebruik en duurzaamheid). (In)frequente combinatie: middellange termijn, trillingen en vermoeiing. Quasi-permanente combinatie: lange termijn, uitgestelde vervormingen.',
    bron: 'Syllabus H IV §6'
  },
  {
    id: 'kidd-doorbuiging-wegbrug',
    auteur: 'Kidd',
    soort: 'minigame',
    type: 'custom',
    start: KiddSpel.rekenmachine,
    onderwerp: 'Vervormingen wegbruggen',
    instructie: 'Maximale doorbuiging?',
    vraag: 'Wegbrug met overspanning L = 30 m. Basiscontrole: hoe groot mag de doorbuiging f onder LM1 maximaal zijn?',
    min: 20, max: 300, stap: 5,
    juist: 120, tolerantie: 0,
    eenheid: 'mm',
    startwaarde: 50,
    antwoord: '120 mm',
    bediening: 'Reken met de rekenmachine, maar opgelet: bij elke tik draait, verschuift, groeit of krimpt ze. Stel de doorbuiging in met de schuifregelaar en tik op Bevestig.',
    uitleg: 'Basiscontrole f/L ≤ 1/250 → f ≤ 30 000 mm / 250 = 120 mm. SB260 legt voor betonnen bruggen strengere, projectspecifieke eisen op (bv. L/700 onder de frequente verkeerslast).',
    bron: 'Syllabus H IV §7.1; SB260 hfdst. 31'
  },
  {
    id: 'kidd-gamma-wapeningsstaal',
    auteur: 'Kidd',
    soort: 'flashcard',
    type: 'flashcard',
    onderwerp: 'Partiële materiaalfactoren',
    instructie: 'Kies!',
    vraag: 'Wat is de partiële materiaalfactor γ_S voor wapeningsstaal?',
    opties: ['1,15', '1,10', '1,50', '1,00'],
    juist: 0,
    uitleg: 'γ_S = 1,15 voor wapeningsstaal. Ter vergelijking: constructiestaal 1,10 en beton γ_C = 1,5 bij normale controle (1,4 verbeterd, 1,6 verminderd).',
    bron: 'Syllabus H IV §5'
  },
  {
    id: 'kidd-eigenfrequentie-voetgangersbrug',
    auteur: 'Kidd',
    soort: 'flashcard',
    type: 'flashcard',
    onderwerp: 'Dynamisch gedrag voetgangersbruggen',
    instructie: 'Kies!',
    vraag: 'Vanaf welke laagste eigenfrequentie mag het dynamisch gedrag van een voetgangersbrug volgens SB260 3.0 zonder verdere analyse bevredigend geacht worden?',
    opties: ['4,6 Hz', '2,0 Hz', '1,0 Hz', '10 Hz'],
    juist: 0,
    uitleg: 'n₁ > 4,6 Hz, met tijdens het ontwerp een afwijking van 5 % op de berekende frequenties. De basiseis veranderde doorheen de versies van SB260 (5 → 6 → 4,6 Hz). Metingen in het C-bridge-project tonen dat n₁ > 4,6 Hz niet automatisch volledig bevredigend gedrag garandeert.',
    bron: 'Syllabus H IV §7.3; SB260 hfdst. 31 §6.9'
  }
]);
