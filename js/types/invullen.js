/*
 * Type "invullen": één of meer antwoordvakken, dan "Bevestig". Alle vakken juist = geslaagd.
 *   velden: [
 *     { label: 'Aantal rijstroken n_l', soort: 'teller', juist: 1, min: 1, max: 10 },        // − en + knoppen
 *     { label: 'Breedte w_l', soort: 'getal', juist: 3, tolerantie: 0.01, eenheid: 'm' }     // zelf typen
 *   ]
 *   Bij 'getal' mag de speler een komma of een punt als decimaalteken gebruiken.
 *   Negatief antwoord (of negatief: true): het veld opent het gewone toetsenbord, zodat een min-teken kan.
 *   tolerantie: toegelaten afwijking (standaard 0.01). start: beginwaarde van een teller (standaard min).
 */
(function () {
  'use strict';
  var el = Spel.el;

  function leesGetal(tekst) {
    var t = String(tekst).trim().replace(/\s/g, '').replace(',', '.').replace(/[\u2212\u2013]/g, '-');
    if (!/^[-+]?\d*\.?\d+$/.test(t) && !/^[-+]?\d+\.$/.test(t)) return NaN;
    return parseFloat(t);
  }
  // "1.700" of "1 700" kan ook een duizendtal zijn: tweede lezing
  function leesDuizendtal(tekst) {
    var t = String(tekst).trim();
    return /^\d{1,3}([.\s]\d{3})+$/.test(t) ? parseFloat(t.replace(/[.\s]/g, '')) : NaN;
  }
  function toon(x) {
    var d = (String(x).split('.')[1] || '').length;
    return Spel.getal(x, Math.min(d, 3));
  }

  function invullen(item, veld, klaar) {
    var controles = [];
    var formulier = el('div', { class: 'invul-velden' });

    item.velden.forEach(function (v) {
      var rij = el('div', { class: 'invul-rij' });
      rij.appendChild(el('label', { class: 'invul-label', text: v.label }));
      if (v.soort === 'teller') {
        var waarde = v.start !== undefined ? v.start : (v.min !== undefined ? v.min : 0);
        var toonEl = el('span', { class: 'teller-waarde', text: String(waarde) });
        var min = v.min !== undefined ? v.min : 0, max = v.max !== undefined ? v.max : 99;
        var minKnop = el('button', { class: 'knop teller-knop', type: 'button', 'aria-label': 'min', text: '−' });
        var plusKnop = el('button', { class: 'knop teller-knop', type: 'button', 'aria-label': 'plus', text: '+' });
        minKnop.addEventListener('click', function () { if (waarde > min) { waarde--; toonEl.textContent = String(waarde); } });
        plusKnop.addEventListener('click', function () { if (waarde < max) { waarde++; toonEl.textContent = String(waarde); } });
        var teller = el('div', { class: 'teller' }, minKnop, toonEl, plusKnop);
        rij.appendChild(teller);
        controles.push({ v: v, el: teller, lees: function () { return waarde; } });
      } else {
        // Negatieve antwoorden: gewoon toetsenbord, want het cijferklavier van een iPhone heeft geen min-teken
        var negatief = v.negatief || v.juist < 0;
        var invoer = el('input', { class: 'invul-getal', type: 'text', inputmode: negatief ? 'text' : 'decimal', autocomplete: 'off', placeholder: '…' });
        rij.appendChild(el('div', { class: 'invul-getal-rij' }, invoer, v.eenheid ? el('span', { class: 'invul-eenheid', text: v.eenheid }) : null));
        invoer.addEventListener('keydown', function (e) { if (e.key === 'Enter') bevestig(); });
        controles.push({ v: v, el: invoer, lees: function () { return leesGetal(invoer.value); },
                         alt: function () { return leesDuizendtal(invoer.value); } });
      }
      formulier.appendChild(rij);
    });

    var gedaan = false;
    function bevestig() {
      if (gedaan) return;
      gedaan = true;
      var alles = true;
      controles.forEach(function (c) {
        var x = c.lees();
        var tol = c.v.soort === 'teller' ? 0 : (c.v.tolerantie !== undefined ? c.v.tolerantie : 0.01);
        var ok = !isNaN(x) && Math.abs(x - c.v.juist) <= tol + 1e-9;
        if (!ok && c.alt) { var y = c.alt(); ok = !isNaN(y) && Math.abs(y - c.v.juist) <= tol + 1e-9; }
        c.el.classList.add(ok ? 'is-juist' : 'is-fout');
        if (!ok) alles = false;
      });
      klaar(alles);
    }
    var knop = el('button', { class: 'knop', type: 'button', text: 'Bevestig' });
    knop.addEventListener('click', bevestig);

    veld.appendChild(Spel.vraagEl(item) || document.createComment(''));
    veld.appendChild(formulier);
    veld.appendChild(knop);
  }

  invullen.verplicht = ['velden'];
  invullen.controleer = function (item) {
    if (!Array.isArray(item.velden) || !item.velden.length) return 'minstens één veld nodig';
    for (var i = 0; i < item.velden.length; i++) {
      var v = item.velden[i];
      if (!v.label || typeof v.juist !== 'number') return 'elk veld heeft een label en een juist getal nodig';
      if (v.soort !== 'teller' && v.soort !== 'getal') return 'soort van een veld is "teller" of "getal"';
    }
    return null;
  };
  invullen.juistTekst = function (item) {
    return item.velden.map(function (v) { return v.label + ': ' + toon(v.juist) + (v.eenheid ? ' ' + v.eenheid : ''); }).join('\n');
  };

  Spel.types.invullen = invullen;
})();
