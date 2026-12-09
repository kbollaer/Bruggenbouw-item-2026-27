/*
 * Type "volgorde": tik de stappen aan in de juiste volgorde. Eén verkeerde tik = fout.
 *   stappen: ['eerste stap', 'tweede stap', ...]   (in de JUISTE volgorde invullen;
 *                                                   het spel zet ze zelf door elkaar)
 */
(function () {
  'use strict';
  var el = Spel.el;

  function volgorde(item, veld, klaar) {
    var n = item.stappen.length;
    var idx = item.stappen.map(function (_, i) { return i; });
    // Schudden, en vermijden dat de stappen toevallig al juist staan
    for (var poging = 0; poging < 10; poging++) {
      idx = Spel.schud(idx);
      if (n < 2 || idx.some(function (v, i) { return v !== i; })) break;
    }

    var volgende = 0;
    var lijst = el('div', { class: 'opties volgorde' });
    idx.forEach(function (i) {
      var nr = el('span', { class: 'stap-nr' });
      var b = el('button', { class: 'optie stap', type: 'button' }, nr, el('span', { text: item.stappen[i] }));
      b.addEventListener('click', function () {
        if (b.disabled) return;
        if (i === volgende) {
          b.disabled = true;
          b.classList.add('is-juist');
          nr.textContent = (volgende + 1) + '.';
          volgende++;
          if (volgende === n) klaar(true);
        } else {
          b.classList.add('is-fout');
          klaar(false);
        }
      });
      lijst.appendChild(b);
    });

    veld.appendChild(Spel.vraagEl(item) || document.createComment(''));
    veld.appendChild(lijst);
  }

  volgorde.verplicht = ['stappen'];
  volgorde.controleer = function (item) {
    return Array.isArray(item.stappen) && item.stappen.length >= 2 ? null : 'minstens 2 stappen nodig';
  };
  volgorde.juistTekst = function (item) {
    return item.stappen.map(function (s, i) { return (i + 1) + '. ' + s; }).join('\n');
  };

  Spel.types.volgorde = volgorde;
})();
