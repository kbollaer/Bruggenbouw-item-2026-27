/*
 * Type "tekenen": de speler trekt een lijn tussen twee knooppunten van een raster
 * (bv. een bovenaanzicht van hoofdliggers, langsliggers en dwarsdragers).
 * Eén juiste lijn volstaat; een andere lijn is fout. Twee keer hetzelfde punt = keuze ongedaan.
 *
 *   raster: { kolommen: 4, rijen: 3 }      aantal vakken in de breedte en in de hoogte
 *                                           (kolommen + 1 verticale lijnen, rijen + 1 horizontale lijnen)
 *   verhouding: 2.5                         optioneel: breedte / hoogte van de tekening
 *   juisteLijnen: [ [[0,0],[1,1]], ... ]    elke lijn = twee knooppunten [kolom, rij], tellen vanaf 0
 *                                           links boven = [0,0]; richting maakt niet uit
 *   antwoord: 'tekst'                       optioneel: tekst voor "Juiste antwoord" op het feedbackscherm
 *
 *   Extra opties om een volledige tekening te laten maken (bv. wapening):
 *   alleLijnen: true                        alle juiste lijnen moeten getekend worden (één foute lijn = fout).
 *                                           Een lange lijn mag ook in stukken getekend worden.
 *   omtrek:  [[k,r], [k,r], ...]            optioneel: omtrek van het betonstuk (grijs vlak op de achtergrond)
 *   dekking: [[k,r], [k,r], ...]            optioneel: stippellijn (bv. betondekking)
 *   rasterLijnen: false                     optioneel: enkel de knooppunten tonen, geen rasterlijnen
 *   vasteLijnen: [ [[k,r],[k,r]], ... ]     optioneel: lijnen die al getekend staan (grijs), bv. de andere wapening
 *   labels: [{ k: 0, r: 4, tekst: 'A' }, ...]  optioneel: tekst op de tekening (k en r mogen kommagetallen zijn)
 *
 *   Vorm tekenen zonder vaste waarden (bv. invloedslijnen):
 *   vrijeSchaal: true, as: 3                de speler tekent vrij en drukt op "Klaar". Juist als de VORM klopt:
 *                                           nulpunten op dezelfde plaats, zelfde teken (boven/onder de as 'as'),
 *                                           rechte stukken blijven recht en stijgen/dalen zoals het hoort.
 *                                           De hoogte zelf maakt niet uit.
 *                                           juisteLijnen = één voorbeeld van de juiste vorm (wordt getoond bij fout).
 *   steunpunten: [[k,r], ...]               optioneel: steunpunt (driehoekje) onder een knooppunt
 *   knoopMarge: 0.6                         optioneel: extra ruimte rond de knooppunten (in vakken), zodat de
 *                                           omtrek buiten de knooppunten kan liggen (coördinaten mogen dan negatief zijn)
 */
(function () {
  'use strict';
  var el = Spel.el;
  var NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }

  function tekenen(item, veld, klaar) {
    var K = item.raster.kolommen, R = item.raster.rijen;
    var W = 1000, H = Math.round(W / (item.verhouding || 2.5)), M = 30;   // M = marge rond het raster
    var mg = item.knoopMarge || 0;
    var dx = (W - 2 * M) / (K + 2 * mg), dy = (H - 2 * M) / (R + 2 * mg);
    function px(k) { return M + (k + mg) * dx; }
    function py(r) { return M + (r + mg) * dy; }

    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'teken-svg' });
    function punten(lijst) { return lijst.map(function (p) { return px(p[0]) + ',' + py(p[1]); }).join(' '); }
    if (item.omtrek) svg.appendChild(svgEl('polygon', { points: punten(item.omtrek), class: 'teken-omtrek' }));
    if (item.rasterLijnen !== false) {
      var lijnen = svgEl('g', { class: 'teken-raster' });
      for (var r = 0; r <= R; r++) lijnen.appendChild(svgEl('line', { x1: px(0), y1: py(r), x2: px(K), y2: py(r) }));
      for (var k = 0; k <= K; k++) lijnen.appendChild(svgEl('line', { x1: px(k), y1: py(0), x2: px(k), y2: py(R) }));
      svg.appendChild(lijnen);
    }
    if (item.dekking) svg.appendChild(svgEl('polygon', { points: punten(item.dekking), class: 'teken-dekking' }));
    if (item.steunpunten) item.steunpunten.forEach(function (p) {
      var x = px(p[0]), y = py(p[1]), b = Math.min(dx, dy) * 0.22;
      svg.appendChild(svgEl('polygon', { points: x + ',' + y + ' ' + (x - b) + ',' + (y + b * 1.4) + ' ' + (x + b) + ',' + (y + b * 1.4), class: 'teken-steunpunt' }));
    });
    if (item.labels) item.labels.forEach(function (l) {
      var t = svgEl('text', { x: px(l.k), y: py(l.r), class: 'teken-label', 'text-anchor': 'middle', 'dominant-baseline': 'middle' });
      t.textContent = l.tekst;
      svg.appendChild(t);
    });
    if (item.vasteLijnen) item.vasteLijnen.forEach(function (l) {
      svg.appendChild(svgEl('line', { x1: px(l[0][0]), y1: py(l[0][1]), x2: px(l[1][0]), y2: py(l[1][1]), class: 'teken-lijn teken-vast' }));
    });
    var getekend = svgEl('g', {});
    svg.appendChild(getekend);

    var knopen = [];
    var knoopLaag = svgEl('g', {});
    // Met een omtrek: enkel knooppunten binnen het betonvlak tonen
    // Strikt binnen: een knooppunt op de rand van het beton telt niet mee
    function binnen(k, r) {
      if (!item.omtrek) return true;
      var e = 0.01;
      return inVlak(k - e, r - e) && inVlak(k + e, r - e) && inVlak(k - e, r + e) && inVlak(k + e, r + e);
    }
    function inVlak(k, r) {
      var pg = item.omtrek, ja = false;
      for (var i = 0, j = pg.length - 1; i < pg.length; j = i++) {
        if ((pg[i][1] > r) !== (pg[j][1] > r) &&
            k < (pg[j][0] - pg[i][0]) * (r - pg[i][1]) / (pg[j][1] - pg[i][1]) + pg[i][0]) ja = !ja;
      }
      return ja;
    }
    for (var rr = 0; rr <= R; rr++) {
      for (var kk = 0; kk <= K; kk++) {
        if (!binnen(kk, rr)) continue;
        var c = svgEl('circle', { cx: px(kk), cy: py(rr), r: 12, class: 'teken-knoop' });
        knoopLaag.appendChild(c);
        knopen.push({ k: kk, r: rr, el: c });
      }
    }
    svg.appendChild(knoopLaag);

    function isJuist(a, b) {
      return item.juisteLijnen.some(function (l) {
        var p = l[0], q = l[1];
        return (p[0] === a.k && p[1] === a.r && q[0] === b.k && q[1] === b.r) ||
               (p[0] === b.k && p[1] === b.r && q[0] === a.k && q[1] === a.r);
      });
    }
    function trek(a, b, klasse) {
      getekend.appendChild(svgEl('line', { x1: px(a.k), y1: py(a.r), x2: px(b.k), y2: py(b.r), class: klasse }));
    }

    // Een lijn opsplitsen in stukjes tussen opeenvolgende knooppunten op die lijn
    function ggd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
    function stukjes(a, b) {
      var dk = b.k - a.k, dr = b.r - a.r, g = ggd(dk, dr) || 1, uit = [];
      for (var i = 0; i < g; i++) {
        var p = [a.k + dk / g * i, a.r + dr / g * i], q = [a.k + dk / g * (i + 1), a.r + dr / g * (i + 1)];
        uit.push(p[0] < q[0] || (p[0] === q[0] && p[1] < q[1]) ? p + '|' + q : q + '|' + p);
      }
      return uit;
    }
    var nogTeTekenen = {};
    if (item.alleLijnen) item.juisteLijnen.forEach(function (l) {
      stukjes({ k: l[0][0], r: l[0][1] }, { k: l[1][0], r: l[1][1] }).forEach(function (s) { nogTeTekenen[s] = true; });
    });
    var alleStukjes = Object.keys(nogTeTekenen);

    // ---- Vrije schaal: de vorm beoordelen, niet de waarden ----
    var vrij = [], vrijEls = [];
    function hoogte(r) { return item.as - r; }
    function teken(h) { return Math.abs(h) < 1e-9 ? 0 : (h > 0 ? 1 : -1); }
    function intervallen(lijst) {          // per vak [k, k+1]: [hLinks, hRechts] (lijst van lijnen)
      var uit = {};
      lijst.forEach(function (l) {
        var a = { k: l[0][0], h: hoogte(l[0][1]) }, b = { k: l[1][0], h: hoogte(l[1][1]) };
        if (a.k === b.k) return;           // verticale lijn (sprong): niet per vak
        if (a.k > b.k) { var t = a; a = b; b = t; }
        for (var k = Math.ceil(a.k - 1e-9); k < b.k - 1e-9; k++) {
          var f = function (x) { return a.h + (b.h - a.h) * (x - a.k) / (b.k - a.k); };
          (uit[k] = uit[k] || []).push([f(k), f(k + 1)]);
        }
      });
      return uit;
    }
    function vormKlopt() {
      var ref = intervallen(item.juisteLijnen), gt = intervallen(vrij), i, k;
      for (k = 0; k < K; k++) {
        var g = gt[k] || [], rf = (ref[k] || [])[0];
        for (i = 1; i < g.length; i++) if (Math.abs(g[i][0] - g[0][0]) > 1e-6 || Math.abs(g[i][1] - g[0][1]) > 1e-6) return false;
        var refNul = !rf || (teken(rf[0]) === 0 && teken(rf[1]) === 0);
        if (refNul) { if (g.length && (teken(g[0][0]) || teken(g[0][1]))) return false; continue; }
        if (!g.length) return false;
        if (teken(g[0][0]) !== teken(rf[0]) || teken(g[0][1]) !== teken(rf[1])) return false;
      }
      // rechte stukken van de juiste vorm moeten ook in de tekening recht zijn
      var stukken = item.juisteLijnen.filter(function (l) { return l[0][0] !== l[1][0]; }).map(function (l) {
        return l[0][0] < l[1][0] ? l : [l[1], l[0]];
      }).sort(function (a, b) { return a[0][0] - b[0][0]; });
      var samen = [];
      stukken.forEach(function (l) {
        var vorige = samen[samen.length - 1];
        var helling = function (x) { return (x[1][1] - x[0][1]) / (x[1][0] - x[0][0]); };
        if (vorige && vorige[1][0] === l[0][0] && vorige[1][1] === l[0][1] && Math.abs(helling(vorige) - helling(l)) < 1e-9) vorige[1] = l[1];
        else samen.push([l[0].slice(), l[1].slice()]);
      });
      for (i = 0; i < samen.length; i++) {
        var hel = null;
        // richting van het stuk (stijgend, dalend of horizontaal) moet kloppen
        var refHel = teken(-(samen[i][1][1] - samen[i][0][1]));
        for (k = samen[i][0][0]; k < samen[i][1][0]; k++) {
          var gg = (gt[k] || [])[0]; if (!gg) continue;
          var h2 = gg[1] - gg[0];
          if (teken(h2) !== refHel) return false;
          if (hel === null) hel = h2; else if (Math.abs(hel - h2) > 1e-6) return false;
        }
      }
      // verticale lijnen enkel waar de juiste vorm een sprong heeft
      var sprongen = item.juisteLijnen.filter(function (l) { return l[0][0] === l[1][0]; }).map(function (l) { return l[0][0]; });
      return vrij.every(function (l) { return l[0][0] !== l[1][0] || sprongen.indexOf(l[0][0]) >= 0; });
    }
    function vrijKlaar() {
      if (gedaan) return;
      gedaan = true;
      var ok = vrij.length > 0 && vormKlopt();
      vrijEls.forEach(function (e) { e.setAttribute('class', 'teken-lijn ' + (ok ? 'is-juist-lijn' : 'is-fout-lijn')); });
      if (!ok) item.juisteLijnen.forEach(function (l) {
        trek({ k: l[0][0], r: l[0][1] }, { k: l[1][0], r: l[1][1] }, 'teken-lijn is-juist-lijn teken-oplossing');
      });
      klaar(ok, ok ? {} : { toonOplossing: true });
    }

    var eerste = null, gedaan = false;
    svg.addEventListener('pointerdown', function (e) {
      if (gedaan) return;
      var rect = svg.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width * W;
      var y = (e.clientY - rect.top) / rect.height * H;
      // dichtstbijzijnde knoop binnen de helft van de kleinste vakmaat
      var best = null, bestD = Math.min(dx, dy) / 2;
      knopen.forEach(function (n) {
        var d = Math.hypot(px(n.k) - x, py(n.r) - y);
        if (d < bestD) { bestD = d; best = n; }
      });
      if (!best) return;
      if (!eerste) { eerste = best; best.el.classList.add('gekozen'); return; }
      if (best === eerste) { eerste.el.classList.remove('gekozen'); eerste = null; return; }
      if (item.vrijeSchaal) {
        vrij.push([[eerste.k, eerste.r], [best.k, best.r]]);
        var ln = svgEl('line', { x1: px(eerste.k), y1: py(eerste.r), x2: px(best.k), y2: py(best.r), class: 'teken-lijn teken-vrij' });
        getekend.appendChild(ln); vrijEls.push(ln);
        eerste.el.classList.remove('gekozen'); eerste = null;
        return;
      }
      if (item.alleLijnen) {
        var st = stukjes(eerste, best);
        var past = st.every(function (s) { return alleStukjes.indexOf(s) >= 0; });
        trek(eerste, best, past ? 'teken-lijn is-juist-lijn' : 'teken-lijn is-fout-lijn');
        eerste.el.classList.remove('gekozen'); eerste = null;
        if (past) {
          st.forEach(function (s) { delete nogTeTekenen[s]; });
          if (Object.keys(nogTeTekenen).length) return;   // nog niet alles getekend
          gedaan = true; klaar(true, {}); return;
        }
        gedaan = true;
        item.juisteLijnen.forEach(function (l) {
          trek({ k: l[0][0], r: l[0][1] }, { k: l[1][0], r: l[1][1] }, 'teken-lijn is-juist-lijn teken-oplossing');
        });
        klaar(false, { toonOplossing: true });
        return;
      }
      var ok = isJuist(eerste, best);
      trek(eerste, best, ok ? 'teken-lijn is-juist-lijn' : 'teken-lijn is-fout-lijn');
      best.el.classList.add('gekozen');
      gedaan = true;
      if (!ok) {
        item.juisteLijnen.forEach(function (l) {
          trek({ k: l[0][0], r: l[0][1] }, { k: l[1][0], r: l[1][1] }, 'teken-lijn is-juist-lijn teken-oplossing');
        });
      }
      klaar(ok, ok ? {} : { toonOplossing: true });
    });

    veld.appendChild(Spel.vraagEl(item) || document.createComment(''));
    // Een hoge tekening mag niet onder de rand van het scherm verdwijnen: maximaal 60 % van de schermhoogte
    var fig = el('div', { class: 'teken-figuur' }, svg);
    fig.style.maxWidth = Math.round(W / H * window.innerHeight * 0.6) + 'px';
    fig.style.marginLeft = fig.style.marginRight = 'auto';
    veld.appendChild(fig);
    if (item.vrijeSchaal) {
      var wis = el('button', { class: 'knop knop-tweede', type: 'button', text: 'Wis laatste lijn' });
      wis.addEventListener('click', function () {
        if (gedaan || !vrij.length) return;
        vrij.pop(); var e = vrijEls.pop(); e.parentNode.removeChild(e);
      });
      var klaarKnop = el('button', { class: 'knop', type: 'button', text: 'Klaar' });
      klaarKnop.addEventListener('click', vrijKlaar);
      veld.appendChild(el('div', { class: 'knoppen-rij' }, [wis, klaarKnop]));
    }
  }

  tekenen.verplicht = ['raster', 'juisteLijnen'];
  tekenen.controleer = function (item) {
    if (!(item.raster.kolommen >= 1 && item.raster.rijen >= 1)) return 'raster heeft kolommen en rijen (≥ 1) nodig';
    if (!Array.isArray(item.juisteLijnen) || !item.juisteLijnen.length) return 'minstens één juiste lijn nodig';
    return null;
  };
  tekenen.juistTekst = function () { return 'Zie de juiste lijn(en) in de figuur.'; };

  Spel.types.tekenen = tekenen;
})();
