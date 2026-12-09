/*
 * rekenmachine.js – rekenmachine die de speler tegenwerkt: bij elke tik op een toets draait (0–360°),
 * verschuift (rechte of kromme lijn) of verschaalt ze (tussen 0,67 en 1,5 keer de oorspronkelijke grootte),
 * of een combinatie. Ze blijft altijd volledig binnen haar eigen vak, zodat ze nooit de vraag, de
 * antwoordopties of de knoppen van het spel bedekt.
 *
 *   var rm = Spel.rekenmachine();   veld.appendChild(rm.el);   ...   rm.opruim();
 *
 * De motor (engine.js) voegt ze automatisch toe aan elk spel waarvan de id in SPEL_CONFIG.rekenmachine
 * staat, of dat zelf `rekenmachine: true` heeft. De inhoudsbestanden hoeven dus niet aangepast te worden.
 */
(function () {
  'use strict';
  var MIN_SCHAAL = 0.67, MAX_SCHAAL = 1.5;

  function rekenmachine() {
    var el = Spel.el;
    var scherm = el('div', { class: 'rm-scherm' });
    // De som wordt als reeks bijgehouden en bij '=' uitgerekend met voorrang: eerst × en ÷, dan + en −.
    var reeks = [], invoer = '', resultaat = null;
    function fmt(x) { return String(x).replace('.', ','); }
    function toon() {
      var t = reeks.map(function (x) { return typeof x === 'number' ? fmt(x) : x; }).join('') + fmt(invoer);
      scherm.textContent = resultaat !== null ? fmt(resultaat) : (t || '0');
    }
    function uitrekenen(r) {
      var stap = [r[0]];
      for (var i = 1; i < r.length; i += 2) {
        if (r[i] === '×') stap[stap.length - 1] *= r[i + 1];
        else if (r[i] === '÷') stap[stap.length - 1] = r[i + 1] === 0 ? NaN : stap[stap.length - 1] / r[i + 1];
        else stap.push(r[i], r[i + 1]);
      }
      var som = stap[0];
      for (var j = 1; j < stap.length; j += 2) som = stap[j] === '+' ? som + stap[j + 1] : som - stap[j + 1];
      return som;
    }
    function druk(t) {
      if (t === 'C') { reeks = []; invoer = ''; resultaat = null; }
      else if ('×÷+−'.indexOf(t) >= 0) {
        if (resultaat !== null) { reeks = [resultaat]; invoer = ''; resultaat = null; }
        else if (invoer !== '') { reeks.push(parseFloat(invoer)); invoer = ''; }
        else if (!reeks.length) reeks.push(0);
        if (typeof reeks[reeks.length - 1] === 'string') reeks[reeks.length - 1] = t; else reeks.push(t);
      }
      else if (t === '=') {
        if (invoer !== '') { reeks.push(parseFloat(invoer)); invoer = ''; }
        if (typeof reeks[reeks.length - 1] === 'string') reeks.pop();
        if (reeks.length) { var u = uitrekenen(reeks); resultaat = isFinite(u) ? parseFloat(u.toPrecision(10)) : 'Fout'; reeks = []; }
      }
      else {
        if (resultaat !== null) { resultaat = null; reeks = []; }
        if (t === ',') { if (invoer.indexOf('.') < 0) invoer = (invoer || '0') + '.'; }
        else if (invoer.length < 14) invoer = invoer === '0' ? t : invoer + t;
      }
      toon();
    }
    var toetsen = el('div', { class: 'rm-toetsen' });
    ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '=', '+', 'C'].forEach(function (t) {
      var b = el('button', { type: 'button', class: 'rm-toets' + ('×÷+−='.indexOf(t) >= 0 ? ' rm-op' : '') + (t === 'C' ? ' rm-wis' : ''), text: t });
      b.addEventListener('click', function () { druk(t); verstoor(); });
      toetsen.appendChild(b);
    });
    var calc = el('div', { class: 'rm-calc' }, scherm, toetsen);
    var vak = el('div', { class: 'rm-vak', 'aria-label': 'Rekenmachine' }, calc);
    toon();

    var st = null, anim = 0, maat = null;
    function meet() {
      if (!vak.isConnected) return false;
      maat = { BW: vak.clientWidth, BH: vak.clientHeight, cw: calc.offsetWidth, ch: calc.offsetHeight };
      if (!st) st = { x: maat.BW / 2, y: maat.BH / 2, r: 0, k: 1 };
      return maat.BW > 0;
    }
    function toepassen() { calc.style.transform = 'translate(' + (st.x - maat.cw / 2) + 'px,' + (st.y - maat.ch / 2) + 'px) rotate(' + st.r + 'deg) scale(' + st.k + ')'; }
    function omhulsel(rot, k) {   // halve breedte en hoogte van de gedraaide en verschaalde rekenmachine
      var a = rot * Math.PI / 180, ca = Math.abs(Math.cos(a)), sa = Math.abs(Math.sin(a));
      return { hw: (maat.cw * ca + maat.ch * sa) / 2 * k, hh: (maat.cw * sa + maat.ch * ca) / 2 * k };
    }
    function maxSchaal(rot) {    // grootste schaal waarbij de rekenmachine bij deze draaiing nog volledig in het vak past
      var o = omhulsel(rot, 1);
      return Math.min(MAX_SCHAAL, (maat.BW - 4) / (2 * o.hw), (maat.BH - 4) / (2 * o.hh));
    }
    function grens(rot, k) {
      var o = omhulsel(rot, k);
      return { x0: Math.min(o.hw, maat.BW / 2), x1: Math.max(maat.BW - o.hw, maat.BW / 2), y0: Math.min(o.hh, maat.BH / 2), y1: Math.max(maat.BH - o.hh, maat.BH / 2) };
    }
    function klem(p, rot, k) { var g = grens(rot, k); return { x: Math.min(g.x1, Math.max(g.x0, p.x)), y: Math.min(g.y1, Math.max(g.y0, p.y)) }; }
    function willekeurig(rot, k) { var g = grens(rot, k); return { x: g.x0 + Math.random() * (g.x1 - g.x0), y: g.y0 + Math.random() * (g.y1 - g.y0) }; }
    function verstoor() {
      if (!meet()) return;
      var keuzes = ['draai', 'recht', 'krom', 'schaal', 'draai+recht', 'draai+krom', 'schaal+draai', 'schaal+krom'];
      var keuze = keuzes[Math.floor(Math.random() * keuzes.length)];
      var van = { x: st.x, y: st.y, r: st.r, k: st.k }, doel = { r: st.r, k: st.k };
      if (keuze.indexOf('draai') >= 0) doel.r = Math.random() * 360;
      if (keuze.indexOf('schaal') >= 0) doel.k = MIN_SCHAAL + Math.random() * (MAX_SCHAAL - MIN_SCHAAL);
      doel.k = Math.max(Math.min(MIN_SCHAAL, maxSchaal(doel.r)), Math.min(doel.k, maxSchaal(doel.r)));   // altijd binnen het vak
      var verplaats = keuze.indexOf('recht') >= 0 || keuze.indexOf('krom') >= 0;
      var eind = verplaats ? willekeurig(doel.r, doel.k) : klem({ x: st.x, y: st.y }, doel.r, doel.k);
      var krom = keuze.indexOf('krom') >= 0, ctrl = { x: Math.random() * maat.BW, y: Math.random() * maat.BH };
      cancelAnimationFrame(anim);
      var t0 = performance.now();
      (function stap(nu) {
        var t = Math.min(1, (nu - t0) / 650), e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        var rot = van.r + (doel.r - van.r) * e, k = van.k + (doel.k - van.k) * e, p;
        if (krom) p = { x: (1 - e) * (1 - e) * van.x + 2 * e * (1 - e) * ctrl.x + e * e * eind.x, y: (1 - e) * (1 - e) * van.y + 2 * e * (1 - e) * ctrl.y + e * e * eind.y };
        else p = { x: van.x + (eind.x - van.x) * e, y: van.y + (eind.y - van.y) * e };
        k = Math.min(k, maxSchaal(rot));
        var q = klem(p, rot, k); st = { x: q.x, y: q.y, r: rot, k: k }; toepassen();
        if (t < 1) anim = requestAnimationFrame(stap);
      })(t0);
    }
    // eerste plaatsing zodra het vak op het scherm staat
    var start = requestAnimationFrame(function zet() { if (meet()) toepassen(); else start = requestAnimationFrame(zet); });
    return { el: vak, opruim: function () { cancelAnimationFrame(anim); cancelAnimationFrame(start); } };
  }

  window.Spel = window.Spel || {};
  Spel.rekenmachine = rekenmachine;
})();
