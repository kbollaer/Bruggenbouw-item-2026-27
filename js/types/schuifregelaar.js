/*
 * Type "schuifregelaar": stel een waarde in en bevestig. Juist als de waarde binnen de tolerantie ligt.
 *   vraag:      'Hoogteverschil 8 m: hoe dik is de frontmuur?'
 *   min: 0.2, max: 2.0, stap: 0.02
 *   juist: 0.88, tolerantie: 0.08      (aanvaard: 0,80 … 0,96)
 *   eenheid: 'm'
 *   startwaarde: 1.0                    (optioneel, anders het midden van het bereik)
 */
(function () {
  'use strict';
  var el = Spel.el;

  function decimalen(stap) { return (String(stap).split('.')[1] || '').length; }

  function schuifregelaar(item, veld, klaar) {
    var d = decimalen(item.stap);
    var start = item.startwaarde !== undefined ? item.startwaarde
      : Math.round(((item.min + item.max) / 2) / item.stap) * item.stap;

    var waarde = el('p', { class: 'schuif-waarde' });
    var invoer = el('input', { type: 'range', min: item.min, max: item.max, step: item.stap, value: start, 'aria-label': item.vraag || item.instructie });
    function toon() { waarde.textContent = Spel.getal(parseFloat(invoer.value), d) + ' ' + (item.eenheid || ''); }
    invoer.addEventListener('input', toon);
    toon();

    var knop = el('button', { class: 'knop', type: 'button', text: 'Bevestig' });
    knop.addEventListener('click', function () {
      var v = parseFloat(invoer.value);
      var ok = Math.abs(v - item.juist) <= item.tolerantie + 1e-9;
      waarde.classList.add(ok ? 'is-juist' : 'is-fout');
      klaar(ok);
    });

    veld.appendChild(Spel.vraagEl(item) || document.createComment(''));
    veld.appendChild(el('div', { class: 'schuif' },
      waarde,
      invoer,
      el('div', { class: 'schuif-grenzen' },
        el('span', { text: Spel.getal(item.min, d) }),
        el('span', { text: Spel.getal(item.max, d) })),
      knop));
  }

  schuifregelaar.verplicht = ['min', 'max', 'stap', 'juist', 'tolerantie'];
  schuifregelaar.controleer = function (item) {
    if (item.juist < item.min || item.juist > item.max) return '"juist" ligt buiten [min, max]';
    return null;
  };
  schuifregelaar.juistTekst = function (item) {
    var d = Math.max(decimalen(item.stap), decimalen(item.juist));
    var e = item.eenheid ? ' ' + item.eenheid : '';
    return Spel.getal(item.juist, d) + e + ' (aanvaard: ' + Spel.getal(item.juist - item.tolerantie, d) + ' tot ' + Spel.getal(item.juist + item.tolerantie, d) + e + ')';
  };

  Spel.types.schuifregelaar = schuifregelaar;
})();
