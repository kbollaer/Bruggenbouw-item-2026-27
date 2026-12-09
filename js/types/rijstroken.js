/*
 * Type "rijstroken": dwarsdoorsnede van een wegbrug. De speler
 *   1) bepaalt de breedte w van de rijweg, het aantal theoretische rijstroken n, de breedte w_l van een
 *      theoretische rijstrook en de resterende breedte,
 *   2) schuift de rijstroken (3 m) op de juiste plaats en tikt erop om de nummering te wijzigen,
 *      zodat de gevraagde grootheid (reactie in een steunpunt) zo ongunstig mogelijk is.
 *   De invloedslijn wordt NIET getoond: de speler moet zelf redeneren. Bij de oplossing verschijnt ze wel.
 *
 *   onderdelen: [{ naam: 'Voetpad', b: 1.5 }, { naam: 'Rijweg', b: 5.5, rijweg: true }, ...]   (van links naar rechts, b in m)
 *               rijweg: true = deel van de breedte w (tussen de schampkanten: rijweg, pechstrook, parkeerstrook, ...)
 *   steunpunten: [{ naam: 'A', x: 1.0 }, { naam: 'B', x: 7.5 }]   (x in m vanaf de linkerrand)
 *   reactie: 'A'      de invloedslijn is die van de reactie in dit steunpunt (dwarse ligger op twee steunpunten)
 *   Of, voor meer steunpunten / scharnieren / inklemming:
 *   invloedslijn: [[x, waarde], ...]   (punten van de invloedslijn, x in m; twee keer dezelfde x = sprong)
 *   grootheid: 'de reactie in B'       (voor de feedback)     richting: -1   (grootheid zo negatief mogelijk)
 *   steunpunten: [{ naam: 'A', x: 0, soort: 'inklemming' }, ...]   scharnieren: [{ naam: 'S', x: 6 }]   punten: [{ naam: 'C', x: 4 }]
 *   Belastingen (LM1, α = 1): rijstrook 1: Q = 300 kN, q = 9 kN/m²; rijstrook 2: 200 kN, 2,5 kN/m²;
 *   rijstrook 3: 100 kN, 2,5 kN/m²; verder en resterende oppervlakte: 2,5 kN/m² (enkel waar ongunstig).
 *   Een strook kan ook "niet belast" worden (tikken tot „–”) als ze een gunstige invloed heeft (EN 1991-2 §4.2.4).
 *   Juist = de plaatsing en nummering geven het grootste effect (gelijk aan het optimum).
 */
(function () {
  'use strict';
  var el = Spel.el;
  var NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attrs, tekst) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (tekst !== undefined) e.textContent = tekst;
    return e;
  }
  var Q = [300, 200, 100], q = [9, 2.5, 2.5], qRest = 2.5, STAP = 0.5;
  function getal(x) { return Spel.getal(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : (Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2)); }
  // komma of punt als decimaalteken; spaties en een eenheid 'm' worden genegeerd (bv. "5,5", "5.5", "5,5 m", "2,")
  function leesGetal(t) {
    t = String(t).replace(/\s/g, '').replace(/m$/i, '').replace(',', '.');
    return /^(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN;
  }

  function rijstroken(item, veld, klaar) {
    // --- geometrie ---
    var x = 0, delen = item.onderdelen.map(function (o) { var d = { naam: o.naam, b: o.b, rijweg: !!o.rijweg, x0: x, x1: x + o.b }; x += o.b; return d; });
    var B = x;
    var rw = delen.filter(function (d) { return d.rijweg; });
    var r0 = rw[0].x0, r1 = rw[rw.length - 1].x1, w = Math.round((r1 - r0) * 100) / 100;
    var n, bl;
    if (w < 5.4) { n = 1; bl = 3; } else if (w < 6) { n = 2; bl = w / 2; } else { n = Math.floor(w / 3 + 1e-9); bl = 3; }
    var rest = Math.round((w - n * bl) * 100) / 100;
    // Invloedslijn: ofwel gegeven als punten [[x, waarde], ...] (bv. ligger met meerdere steunpunten),
    // ofwel de reactie in een steunpunt van een ligger op twee steunpunten.
    var ilPunten = item.invloedslijn, grootheid = item.grootheid;
    if (!ilPunten) {
      var sA = item.steunpunten[0], sB = item.steunpunten[1];
      var hier = item.reactie === sA.naam ? sA : sB, ander = hier === sA ? sB : sA;
      var f = function (xx) { return (xx - ander.x) / (hier.x - ander.x); };
      ilPunten = [[0, f(0)], [B, f(B)]];
      grootheid = grootheid || ('de reactie in ' + hier.naam);
    }
    var richting = item.richting || 1;       // -1: de grootheid zo negatief mogelijk maken
    function ILw(xx) {                       // echte waarde (lineair tussen de punten)
      var p = ilPunten;
      if (xx <= p[0][0]) return p[0][1];
      for (var i = 1; i < p.length; i++) {
        if (xx <= p[i][0] && p[i][0] > p[i - 1][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (xx - p[i - 1][0]) / (p[i][0] - p[i - 1][0]);
      }
      return p[p.length - 1][1];
    }
    function IL(xx) { return richting * ILw(xx); }
    function integraal(a, b, alleenPositief) {   // numeriek (trapezium, stap 0,05 m)
      if (b <= a) return 0;
      var nst = Math.max(1, Math.ceil((b - a) / 0.05)), h = (b - a) / nst, som = 0;
      for (var i = 0; i < nst; i++) {
        var u = IL(a + i * h), v = IL(a + (i + 1) * h);
        if (alleenPositief) { u = Math.max(u, 0); v = Math.max(v, 0); }
        som += (u + v) * h / 2;
      }
      return som;
    }
    function intPositief(a, b) { return integraal(a, b, true); }
    function effect(posities, nummers) {     // posities: begin van elke strook (m vanaf r0); nummers: 1..n, 0 = niet belast
      var E = 0, bezet = [];
      posities.forEach(function (p, i) {
        if (!nummers[i]) return;              // niet belaste strook: hoort bij de resterende oppervlakte
        var a = r0 + p, nr = nummers[i] - 1;
        if (nr < 3) E += Q[nr] / 2 * (IL(a + bl / 2 - 1) + IL(a + bl / 2 + 1));
        E += (nr < 3 ? q[nr] : qRest) * integraal(a, a + bl);
        bezet.push([a, a + bl]);
      });
      bezet.sort(function (u, v) { return u[0] - v[0]; });
      var vorig = r0;
      bezet.forEach(function (s) { E += qRest * intPositief(vorig, s[0]); vorig = s[1]; });
      E += qRest * intPositief(vorig, r1);
      return E;
    }
    // --- optimum (alle plaatsingen op 0,5 m en alle nummeringen) ---
    function permutaties(a) { if (a.length < 2) return [a]; var u = []; a.forEach(function (x, i) { permutaties(a.slice(0, i).concat(a.slice(i + 1))).forEach(function (p) { u.push([x].concat(p)); }); }); return u; }
    var stappen = Math.round((w - n * bl) / STAP + 1e-9), beste = -Infinity, besteOpl = null;
    (function zoek(i, vanaf, pos) {
      if (i === n) {
        // welke stroken belast worden (minstens één) en in welke volgorde ze genummerd zijn
        for (var masker = 1; masker < (1 << n); masker++) {
          var belast = []; for (var j = 0; j < n; j++) if (masker & (1 << j)) belast.push(j);
          permutaties(belast.map(function (_, k) { return k + 1; })).forEach(function (perm) {
            var nr = pos.map(function () { return 0; });
            belast.forEach(function (j, k) { nr[j] = perm[k]; });
            var E = effect(pos, nr); if (E > beste + 1e-9) { beste = E; besteOpl = { pos: pos.slice(), nr: nr }; }
          });
        }
        return;
      }
      for (var s = vanaf; s <= stappen; s++) { pos.push(s * STAP + i * bl); zoek(i + 1, s, pos); pos.pop(); }
    })(0, 0, []);

    // --- stap 1: w, n en rest ---
    var gedaan = false;
    veld.appendChild(Spel.vraagEl(item) || document.createComment(''));
    var W = 1000, M = 30, sc = (W - 2 * M) / B, H = 470, yDek = 110;
    function px(m) { return M + m * sc; }
    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'rs-svg' });
    delen.forEach(function (d) {
      svg.appendChild(svgEl('rect', { x: px(d.x0), y: yDek, width: d.b * sc, height: 40, class: d.rijweg ? 'rs-rijweg' : 'rs-ander' }));
      svg.appendChild(svgEl('line', { x1: px(d.x0), y1: yDek - 4, x2: px(d.x0), y2: yDek + 44, class: 'rs-grens' }));
      // naam enkel als er plaats is; maat altijd
      if (d.b * sc >= 150) svg.appendChild(svgEl('text', { x: px((d.x0 + d.x1) / 2), y: yDek + 80, class: 'rs-tekst', 'text-anchor': 'middle' }, d.naam));
      svg.appendChild(svgEl('text', { x: px((d.x0 + d.x1) / 2), y: yDek + (d.b * sc >= 150 ? 118 : 80), class: 'rs-maat', 'text-anchor': 'middle' }, getal(d.b) + ' m'));
    });
    item.steunpunten.forEach(function (s) {
      var X = px(s.x), y = yDek + 132;
      if (s.soort === 'inklemming') {
        svg.appendChild(svgEl('line', { x1: X, y1: yDek - 10, x2: X, y2: y + 34, class: 'rs-klem' }));
        for (var yy = yDek - 6; yy < y + 34; yy += 14) svg.appendChild(svgEl('line', { x1: X, y1: yy, x2: X - 14, y2: yy + 12, class: 'rs-steun' }));
      } else {
        svg.appendChild(svgEl('polygon', { points: X + ',' + y + ' ' + (X - 22) + ',' + (y + 34) + ' ' + (X + 22) + ',' + (y + 34), class: 'rs-steun' }));
      }
      svg.appendChild(svgEl('text', { x: X, y: y + 72, class: 'rs-tekst', 'text-anchor': 'middle' }, s.naam));
    });
    (item.scharnieren || []).forEach(function (s) {
      svg.appendChild(svgEl('circle', { cx: px(s.x), cy: yDek + 20, r: 11, class: 'rs-scharnier' }));
      svg.appendChild(svgEl('text', { x: px(s.x), y: yDek + 204, class: 'rs-tekst', 'text-anchor': 'middle' }, s.naam));
    });
    (item.punten || []).forEach(function (s) {
      svg.appendChild(svgEl('line', { x1: px(s.x), y1: yDek + 44, x2: px(s.x), y2: yDek + 150, class: 'rs-punt' }));
      svg.appendChild(svgEl('text', { x: px(s.x), y: yDek + 204, class: 'rs-tekst', 'text-anchor': 'middle' }, s.naam));
    });
    var strookLaag = svgEl('g', {}), oplLaag = svgEl('g', {});
    svg.appendChild(oplLaag); svg.appendChild(strookLaag);
    veld.appendChild(el('div', { class: 'rs-figuur' }, svg));

    var form = el('div', { class: 'invul-velden' });
    function getalVeld(label) {
      var inp = el('input', { class: 'invul-getal', type: 'text', inputmode: 'decimal', autocomplete: 'off', placeholder: '…' });
      form.appendChild(el('div', { class: 'invul-rij' }, el('label', { class: 'invul-label', text: label }), el('div', { class: 'invul-getal-rij' }, inp, el('span', { class: 'invul-eenheid', text: 'm' }))));
      return inp;
    }
    var wIn = getalVeld('Breedte rijweg w');
    var nWaarde = 1, nToon = el('span', { class: 'teller-waarde', text: '1' });
    var nMin = el('button', { class: 'knop teller-knop', type: 'button', text: '−' }), nPlus = el('button', { class: 'knop teller-knop', type: 'button', text: '+' });
    nMin.addEventListener('click', function () { if (nWaarde > 1) nToon.textContent = String(--nWaarde); });
    nPlus.addEventListener('click', function () { if (nWaarde < 6) nToon.textContent = String(++nWaarde); });
    form.appendChild(el('div', { class: 'invul-rij' }, el('label', { class: 'invul-label', text: 'Aantal theoretische rijstroken n' }), el('div', { class: 'teller' }, nMin, nToon, nPlus)));
    var blIn = getalVeld('Breedte van een theoretische rijstrook w_l');
    var restIn = getalVeld('Resterende breedte');
    var knop1 = el('button', { class: 'knop', type: 'button', text: 'Controleer' });
    var stap1 = el('div', { class: 'rs-stap' }, form, knop1);
    veld.appendChild(stap1);

    function oplossingTekst() {
      return 'w = ' + getal(w) + ' m → n = ' + n + ' rijstro' + (n > 1 ? 'ken' : 'ok') + ' van ' + getal(bl) + ' m, resterende breedte ' + getal(rest) + ' m. ' +
        'Rijstrook 1 komt waar de invloedslijn van ' + grootheid + (richting < 0 ? ' het meest negatief' : ' het grootst') + ' is.';
    }
    function toonOplossing() {
      // invloedslijn onder de doorsnede en de beste plaatsing (eigen stroken vervagen, oplossing erboven)
      strookLaag.setAttribute('opacity', '0.25');
      svg.appendChild(oplLaag);
      var yAs = H - 55, maxw = Math.max.apply(null, ilPunten.map(function (p) { return Math.abs(p[1]); })) || 1, s2 = 45 / maxw;
      var pts = ilPunten.map(function (p) { return px(p[0]) + ',' + (yAs - p[1] * s2); });
      oplLaag.appendChild(svgEl('line', { x1: px(0), y1: yAs, x2: px(B), y2: yAs, class: 'rs-il-as' }));
      oplLaag.appendChild(svgEl('polyline', { points: pts.join(' '), class: 'rs-il' }));
      besteOpl.pos.forEach(function (p, i) {
        if (!besteOpl.nr[i]) return;          // niet belaste strook: niet tekenen
        oplLaag.appendChild(svgEl('rect', { x: px(r0 + p), y: yDek - 78, width: bl * sc, height: 66, class: 'rs-strook-opl' }));
        oplLaag.appendChild(svgEl('text', { x: px(r0 + p + bl / 2), y: yDek - 30, class: 'rs-nr-opl', 'text-anchor': 'middle' }, String(besteOpl.nr[i])));
      });
    }

    knop1.addEventListener('click', function () {
      if (gedaan) return;
      var wv = leesGetal(wIn.value), blv = leesGetal(blIn.value), rv = leesGetal(restIn.value);
      var ok = Math.abs(wv - w) < 0.011 && nWaarde === n && Math.abs(blv - bl) < 0.011 && Math.abs(rv - rest) < 0.011;
      if (!ok) {
        gedaan = true; toonOplossing();
        klaar(false, { juist: oplossingTekst(), toonOplossing: true });
        return;
      }
      stap1.parentNode.removeChild(stap1);
      startStap2();
    });

    // --- stap 2: rijstroken schuiven en nummeren ---
    function startStap2() {
      veld.appendChild(el('p', { class: 'rs-hulp', text: 'Sleep de rijstroken op de juiste plaats en tik op een strook om het nummer te wijzigen. Een strook met „–” wordt niet belast.' }));
      var stroken = [];
      for (var i = 0; i < n; i++) stroken.push({ p: i * bl, nr: i + 1 });
      function teken() {
        while (strookLaag.firstChild) strookLaag.removeChild(strookLaag.firstChild);
        stroken.forEach(function (s, i) {
          var g = svgEl('g', { class: 'rs-strook-g' });
          g.appendChild(svgEl('rect', { x: px(r0 + s.p) + 2, y: yDek - 78, width: bl * sc - 4, height: 66, rx: 8, class: 'rs-strook' + (s.nr ? '' : ' rs-strook-uit') }));
          g.appendChild(svgEl('text', { x: px(r0 + s.p + bl / 2), y: yDek - 30, class: 'rs-nr', 'text-anchor': 'middle' }, s.nr ? String(s.nr) : '–'));
          g.addEventListener('pointerdown', function (e) { begin(e, i); });
          strookLaag.appendChild(g);
        });
      }
      var sleep = null;
      function mx(e) { var r = svg.getBoundingClientRect(); return ((e.clientX - r.left) / r.width * W - M) / sc; }
      function begin(e, i) {
        if (gedaan) return;
        e.preventDefault();
        sleep = { i: i, start: mx(e), p0: stroken[i].p, bewogen: false };
        svg.setPointerCapture && svg.setPointerCapture(e.pointerId);
      }
      svg.addEventListener('pointermove', function (e) {
        if (!sleep) return;
        var d = mx(e) - sleep.start;
        if (Math.abs(d) > 0.25) sleep.bewogen = true;
        if (!sleep.bewogen) return;
        var p = Math.round((sleep.p0 + d) / STAP) * STAP;
        stroken[sleep.i].p = Math.max(0, Math.min(w - bl, p));
        teken();
      });
      function einde() {
        if (!sleep) return;
        // tikken: 1 → 2 → … → n → – (niet belast) → 1
        if (!sleep.bewogen && n > 1) stroken[sleep.i].nr = (stroken[sleep.i].nr + 1) % (n + 1);
        sleep = null; teken();
      }
      svg.addEventListener('pointerup', einde);
      svg.addEventListener('pointercancel', einde);
      teken();
      var knop2 = el('button', { class: 'knop', type: 'button', text: 'Klaar' });
      veld.appendChild(knop2);
      knop2.addEventListener('click', function () {
        if (gedaan) return;
        gedaan = true;
        var gesorteerd = stroken.slice().sort(function (a, b) { return a.p - b.p; });
        var overlap = gesorteerd.some(function (s, i) { return i && s.p < gesorteerd[i - 1].p + bl - 1e-9; });
        // belaste stroken moeten genummerd zijn van 1 tot k (elk nummer één keer)
        var belaste = stroken.map(function (s) { return s.nr; }).filter(function (v) { return v; }).sort(function (a, b) { return a - b; });
        var uniek = belaste.length > 0 && belaste.every(function (v, i) { return v === i + 1; });
        var ok = !overlap && uniek && effect(stroken.map(function (s) { return s.p; }), stroken.map(function (s) { return s.nr; })) >= beste - 1e-6;
        if (!ok) toonOplossing();
        klaar(ok, ok ? {} : { juist: oplossingTekst() + (overlap ? ' (Rijstroken mogen niet overlappen.)' : '') + (!uniek ? ' (De belaste stroken krijgen de nummers 1, 2, … zonder dubbels of gaten.)' : ''), toonOplossing: true });
      });
    }
  }

  rijstroken.verplicht = ['onderdelen', 'steunpunten'];
  rijstroken.controleer = function (item) {
    if (!item.onderdelen.some(function (o) { return o.rijweg; })) return 'minstens één onderdeel met rijweg: true nodig';
    if (item.invloedslijn) return item.grootheid ? null : 'geef bij een invloedslijn ook "grootheid" (bv. "de reactie in B")';
    if (item.steunpunten.length !== 2) return 'zonder invloedslijn: precies twee steunpunten nodig';
    if (!item.steunpunten.some(function (s) { return s.naam === item.reactie; })) return 'reactie moet de naam van een steunpunt zijn';
    return null;
  };
  rijstroken.juistTekst = function () { return 'Zie de juiste plaatsing in de figuur.'; };
  Spel.types.rijstroken = rijstroken;
})();
