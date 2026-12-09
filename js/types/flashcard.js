/*
 * Type "flashcard": een vraag met 2 tot 6 antwoordopties.
 *   vraag:   'Welk brugtype ...?'
 *   opties:  ['optie 1', 'optie 2', 'optie 3']
 *            of afbeeldingen: [{ afbeelding: 'img/a.png', tekst: 'korte beschrijving' }, ...]
 *   juist:   0                      één juist antwoord: index van de juiste optie (tellen vanaf 0)
 *   juist:   [0, 2]                 meerdere juiste antwoorden: de speler tikt ze allemaal aan;
 *                                   één foute tik = fout. Het spel toont "(2 juist)" bij de vraag.
 *   schudden: false                (optioneel: opties niet door elkaar zetten, bv. voor waar/onwaar)
 *   afbeelding: 'img/...'          (optioneel)
 */
(function () {
  'use strict';
  var el = Spel.el;

  function juisteLijst(item) { return Array.isArray(item.juist) ? item.juist : [item.juist]; }

  function flashcard(item, veld, klaar) {
    var juist = juisteLijst(item);
    var meer = juist.length > 1;
    var idx = item.opties.map(function (_, i) { return i; });
    if (item.schudden !== false) idx = Spel.schud(idx);

    var gevonden = 0, gedaan = false;
    var knoppen = el('div', { class: 'opties' });
    var metBeeld = item.opties.some(function (o) { return o && typeof o === 'object'; });
    if (metBeeld) knoppen.classList.add('opties-beeld');
    idx.forEach(function (i) {
      var o = item.opties[i];
      var b = (o && typeof o === 'object')
        ? el('button', { class: 'optie optie-beeld', type: 'button', 'aria-label': o.tekst || ('afbeelding ' + (i + 1)) },
            el('img', { src: o.afbeelding, alt: o.tekst || '', draggable: 'false' }))
        : el('button', { class: 'optie', type: 'button', text: o });
      b.addEventListener('click', function () {
        if (gedaan || b.disabled) return;
        if (juist.indexOf(i) >= 0) {
          b.classList.add('is-juist');
          b.disabled = true;
          gevonden++;
          if (gevonden === juist.length) { gedaan = true; klaar(true); }
        } else {
          b.classList.add('is-fout');
          juist.forEach(function (j) { knoppen.children[idx.indexOf(j)].classList.add('is-juist'); });
          gedaan = true;
          klaar(false);
        }
      });
      knoppen.appendChild(b);
    });

    veld.appendChild(el('div', { class: 'kaart' },
      Spel.vraagEl(item),
      meer ? el('p', { class: 'vraag-hint', text: '(' + juist.length + ' juist)' }) : null,
      item.afbeelding ? el('img', { class: 'kaart-afbeelding', src: item.afbeelding, alt: '' }) : null));
    veld.appendChild(knoppen);
  }

  flashcard.verplicht = ['opties', 'juist'];
  flashcard.controleer = function (item) {
    if (!Array.isArray(item.opties) || item.opties.length < 2) return 'minstens 2 opties nodig';
    var j = juisteLijst(item);
    if (!j.length) return '"juist" mag niet leeg zijn';
    for (var k = 0; k < j.length; k++) {
      if (!(j[k] >= 0 && j[k] < item.opties.length)) return '"juist" moet een geldige index zijn (vanaf 0)';
    }
    return null;
  };
  flashcard.juistTekst = function (item) {
    return juisteLijst(item).map(function (j) {
      var o = item.opties[j];
      return (o && typeof o === 'object') ? (o.tekst || 'zie de figuur') : o;
    }).join('\n');
  };

  Spel.types.flashcard = flashcard;
})();
