/*
 * Type "lastschema": een lastmodel (bv. LM71) in twee fasen opbouwen.
 *   Fase 1: sleep de bouwstenen (q = verdeelde last, Q = puntlast) in de juiste volgorde op de ligger.
 *   Fase 2: sleep de waarden en de maten op de juiste plaats in de figuur.
 *   Eén verkeerd gesleept stuk = fout. Naast elk vak losgelaten = terug naar de bak (geen straf).
 *
 *   elementen:       ['q', 'Q', 'Q', 'Q', 'Q', 'q']        juiste volgorde van links naar rechts
 *   extraBouwstenen: ['q', 'Q']                            optioneel: bouwstenen te veel in de bak
 *   waarden: [ { bij: 0, tekst: 'q_vk = 80 kN/m' }, ... ]  label boven element nr. "bij" (tellen vanaf 0)
 *   maten:   ['onbegrensd', '0,8 m', '1,6 m', ...]          van links naar rechts: per verdeelde last
 *                                                           zijn lengte, en elke afstand tussen twee elementen
 *   extraLabels: ['Q_vk = 300 kN']                          optioneel: foute labels in de bak
 */
(function () {
  'use strict';
  var el = Spel.el;
  var NS = 'http://www.w3.org/2000/svg';

  function s(tag, a) {
    var e = document.createElementNS(NS, tag);
    Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); });
    return e;
  }
  function pijl(g, x, y1, y2, dik) {
    g.appendChild(s('line', { x1: x, y1: y1, x2: x, y2: y2 - (dik ? 26 : 14), class: dik ? 'ls-lijn-dik' : 'ls-lijn' }));
    var b = dik ? 13 : 8, h = dik ? 28 : 16;
    g.appendChild(s('polygon', { points: (x - b) + ',' + (y2 - h) + ' ' + (x + b) + ',' + (y2 - h) + ' ' + x + ',' + y2, class: 'ls-vul' }));
  }
  function verdeeld(g, x1, x2, ytop, ybalk) {
    g.appendChild(s('line', { x1: x1, y1: ytop, x2: x2, y2: ytop, class: 'ls-lijn' }));
    var n = Math.max(2, Math.round((x2 - x1) / 32));
    for (var i = 0; i <= n; i++) pijl(g, x1 + (x2 - x1) * i / n, ytop, ybalk, false);
  }
  // Kleine icoontjes voor de bouwstenen in de bak
  function icoon(soort) {
    var svg = s('svg', { viewBox: '0 0 80 60', class: 'ls-icoon' });
    if (soort === 'q') verdeeld(svg, 8, 72, 10, 54); else pijl(svg, 40, 4, 56, true);
    return svg;
  }

  function lastschema(item, veld, klaar) {
    var W = 1000, H = 440, YB = 270;            // tekening: breedte, hoogte, hoogte van de ligger
    var figuur = el('div', { class: 'ls-figuur' });
    var bak = el('div', { class: 'stukken' });
    var titel = el('p', { class: 'vraag ls-fase' });
    var gedaan = false;

    veld.appendChild(Spel.vraagEl(item) || document.createComment(''));
    veld.appendChild(titel);
    veld.appendChild(figuur);
    veld.appendChild(bak);

    function pct(x, y, b, h) { return { x: x / W * 100, y: y / H * 100, b: b / W * 100, h: h / H * 100 }; }

    /* ---------- slepen ---------- */
    var doelen = [];   // { el, past(stuk) → true/false, vol }
    function maakStuk(inhoud, waarde) {
      var se = el('div', { class: 'stuk' }, inhoud);
      se.dataset.waarde = waarde;
      se.addEventListener('pointerdown', function (e) {
        if (gedaan || se.classList.contains('geplaatst')) return;
        e.preventDefault();
        se.setPointerCapture(e.pointerId);
        var r = se.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
        se.style.width = r.width + 'px';
        se.classList.add('sleept');
        function zet(ev) { se.style.left = (ev.clientX - dx) + 'px'; se.style.top = (ev.clientY - dy) + 'px'; }
        function welk(x, y) {
          for (var i = 0; i < doelen.length; i++) {
            if (doelen[i].vol) continue;
            var b = doelen[i].el.getBoundingClientRect();
            if (x >= b.left && x <= b.right && y >= b.top && y <= b.bottom) return doelen[i];
          }
          return null;
        }
        function beweeg(ev) { zet(ev); var d = welk(ev.clientX, ev.clientY); doelen.forEach(function (x) { x.el.classList.toggle('hover', x === d); }); }
        function los(ev) {
          se.removeEventListener('pointermove', beweeg); se.removeEventListener('pointerup', los); se.removeEventListener('pointercancel', los);
          se.classList.remove('sleept'); se.style.left = se.style.top = se.style.width = '';
          doelen.forEach(function (x) { x.el.classList.remove('hover'); });
          if (gedaan || ev.type === 'pointercancel') return;
          var d = welk(ev.clientX, ev.clientY);
          if (!d) return;
          d.vol = true;
          if (d.verwacht === waarde) {
            d.zetIn(se); se.classList.add('geplaatst', 'is-juist');
            if (doelen.every(function (x) { return x.vol; })) d.klaarFase();
          } else {
            d.zetIn(se); se.classList.add('geplaatst', 'is-fout'); d.el.classList.add('is-fout');
            gedaan = true; klaar(false);
          }
        }
        zet(e);
        se.addEventListener('pointermove', beweeg); se.addEventListener('pointerup', los); se.addEventListener('pointercancel', los);
      });
      return se;
    }

    /* ---------- fase 1: bouwstenen ---------- */
    function fase1() {
      titel.textContent = 'Stap 1: bouw het lastmodel op.';
      figuur.innerHTML = ''; bak.innerHTML = ''; doelen = [];
      var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'ls-svg' });
      svg.appendChild(s('line', { x1: 20, y1: YB, x2: W - 20, y2: YB, class: 'ls-balk' }));
      figuur.appendChild(svg);
      var n = item.elementen.length, vakB = (W - 40) / n;
      item.elementen.forEach(function (soort, i) {
        var x = 20 + i * vakB + 6, b = vakB - 12, y = 90, h = YB - 95;
        var d = el('div', { class: 'ls-vak' });
        Spel.pos(d, pct(x, y, b, h));
        figuur.appendChild(d);
        doelen.push({ el: d, verwacht: soort, vol: false,
          zetIn: function (se) { d.appendChild(se); },
          klaarFase: function () { setTimeout(fase2, 600); } });
      });
      Spel.schud(item.elementen.concat(item.extraBouwstenen || [])).forEach(function (soort) {
        bak.appendChild(maakStuk(icoon(soort), soort));
      });
    }

    /* ---------- fase 2: waarden en maten ---------- */
    function fase2() {
      if (gedaan) return;
      titel.textContent = 'Stap 2: sleep de waarden en maten op hun plaats.';
      figuur.innerHTML = ''; bak.innerHTML = ''; doelen = [];

      // Segmentbreedtes (schematisch): verdeelde last vast, afstanden volgens hun getal (minimaal leesbaar)
      var segs = [], mi = 0, pos = [];   // pos[i] = {x1, x2} van element i
      var LQ = 2.4;
      function getal(t) { var v = parseFloat(String(t).replace(',', '.')); return isNaN(v) ? LQ : Math.max(1.15, v); }
      var x = 0;
      item.elementen.forEach(function (soort, i) {
        if (i > 0) { var g = getal(item.maten[mi]); segs.push({ x1: x, x2: x + g, maat: item.maten[mi++] }); x += g; }
        if (soort === 'q') { segs.push({ x1: x, x2: x + LQ, maat: item.maten[mi++] }); pos.push({ x1: x, x2: x + LQ }); x += LQ; }
        else pos.push({ x1: x, x2: x });
      });
      var totaal = x, M = 40, sc = (W - 2 * M) / totaal;
      function X(u) { return M + u * sc; }

      var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'ls-svg' });
      svg.appendChild(s('line', { x1: X(0), y1: YB, x2: X(totaal), y2: YB, class: 'ls-balk' }));
      item.elementen.forEach(function (soort, i) {
        if (soort === 'q') verdeeld(svg, X(pos[i].x1), X(pos[i].x2), 175, YB);
        else pijl(svg, X(pos[i].x1), 135, YB, true);
      });
      // maatlijn
      var YM = 320;
      svg.appendChild(s('line', { x1: X(0), y1: YM, x2: X(totaal), y2: YM, class: 'ls-lijn' }));
      segs.forEach(function (sg) {
        [sg.x1, sg.x2].forEach(function (u) { svg.appendChild(s('line', { x1: X(u), y1: YM - 10, x2: X(u), y2: YM + 10, class: 'ls-lijn' })); });
      });
      figuur.appendChild(svg);

      function doel(x, y, b, h, verwacht) {
        var d = el('div', { class: 'ls-vak ls-label-vak' });
        Spel.pos(d, pct(x, y, b, h));
        figuur.appendChild(d);
        doelen.push({ el: d, verwacht: verwacht, vol: false,
          zetIn: function (se) { d.appendChild(se); },
          klaarFase: function () { gedaan = true; klaar(true); } });
      }
      // Labels van verdeelde lasten net boven de last, labels van puntlasten een rij hoger (geen overlap)
      (item.waarden || []).forEach(function (w) {
        var p = pos[w.bij], isQ = item.elementen[w.bij] !== 'q';
        var mid = X((p.x1 + p.x2) / 2), b = isQ ? 230 : X(p.x2) - X(p.x1);
        var x0 = Math.min(Math.max(mid - b / 2, 4), W - 4 - b);
        doel(x0, isQ ? 2 : 66, b, 58, w.tekst);
      });
      segs.forEach(function (sg) {
        var b = X(sg.x2) - X(sg.x1) - 6;
        doel(X(sg.x1) + 3, YM + 18, b, 62, sg.maat);
      });

      var labels = (item.waarden || []).map(function (w) { return w.tekst; }).concat(item.maten, item.extraLabels || []);
      Spel.schud(labels).forEach(function (t) { bak.appendChild(maakStuk(t, t)); });
    }

    fase1();
  }

  lastschema.verplicht = ['elementen', 'maten'];
  lastschema.controleer = function (item) {
    var nq = item.elementen.filter(function (x) { return x === 'q'; }).length;
    var nodig = nq + item.elementen.length - 1;
    if (item.maten.length !== nodig) return 'maten moet ' + nodig + ' waarden hebben (per verdeelde last één + één per afstand)';
    return null;
  };
  lastschema.juistTekst = function (item) {
    var naam = { q: 'verdeelde last', Q: 'puntlast' };
    return 'Volgorde: ' + item.elementen.map(function (x) { return naam[x] || x; }).join(' – ') + '\n' +
      (item.waarden || []).map(function (w) { return w.tekst; }).join(', ') + '\n' +
      'Maten: ' + item.maten.join(' – ');
  };

  Spel.types.lastschema = lastschema;
})();
