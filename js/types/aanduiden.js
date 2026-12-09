/*
 * Type "aanduiden": tik het juiste onderdeel aan op een figuur.
 *   afbeelding: 'img/brug-voorbeeld.svg'
 *   zones: [ { label: 'Landhoofd', x: 5, y: 40, b: 10, h: 35, juist: true }, ... ]
 *     x, y = linkerbovenhoek, b, h = breedte en hoogte, alles in % van de figuur.
 *     Meerdere zones mogen juist zijn. Een tik buiten elke zone telt niet (geen straf):
 *     teken dus ook de foute onderdelen als zone, anders kan je er niet "fout" op tikken.
 *   restFout: true  -> een tik buiten elke zone (ook naast de figuur) telt wél als fout (dan volstaat het om enkel de juiste zones te tekenen).
 *   Tip: open het spel met ?zones=1 om de zones zichtbaar te maken tijdens het tekenen.
 */
(function () {
  'use strict';
  var el = Spel.el;

  function aanduiden(item, veld, klaar, ctx) {
    var figuur = el('div', { class: 'figuur' }, el('img', { src: item.afbeelding, alt: '', draggable: 'false' }));
    var zoneEls = item.zones.map(function (z) {
      var d = el('div', { class: 'zone' + (ctx.toonZones ? ' zone-debug' : '') }, ctx.toonZones ? z.label || '' : null);
      Spel.pos(d, z);
      figuur.appendChild(d);
      return d;
    });

    var gedaan = false;
    // Strook over de volle breedte rond de figuur: met restFout telt ook een tik naast de figuur als fout
    var rand = el('div', { class: 'figuur-rand' }, figuur);
    rand.addEventListener('pointerdown', function (e) {
      if (gedaan || !item.restFout || figuur.contains(e.target)) return;
      gedaan = true;
      var rr = rand.getBoundingClientRect();
      rand.appendChild(el('div', { class: 'tik-fout', style: 'left:' + (e.clientX - rr.left) + 'px;top:' + (e.clientY - rr.top) + 'px' }));
      item.zones.forEach(function (z, i) { if (z.juist) zoneEls[i].classList.add('is-juist'); });
      klaar(false);
    });

    figuur.addEventListener('pointerdown', function (e) {
      if (gedaan) return;
      var r = figuur.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width * 100;
      var y = (e.clientY - r.top) / r.height * 100;
      var gevonden = -1;
      item.zones.forEach(function (z, i) {
        if (gevonden < 0 && x >= z.x && x <= z.x + z.b && y >= z.y && y <= z.y + z.h) gevonden = i;
      });
      if (gevonden < 0 && !item.restFout) return;
      gedaan = true;
      var ok = gevonden >= 0 && !!item.zones[gevonden].juist;
      if (gevonden >= 0) zoneEls[gevonden].classList.add(ok ? 'is-juist' : 'is-fout');
      else figuur.appendChild(el('div', { class: 'tik-fout', style: 'left:' + x + '%;top:' + y + '%' }));
      item.zones.forEach(function (z, i) { if (z.juist) zoneEls[i].classList.add('is-juist'); });
      klaar(ok);
    });

    veld.appendChild(Spel.vraagEl(item) || document.createComment(''));
    Spel.begrensFiguur(figuur);
    veld.appendChild(rand);
  }

  aanduiden.verplicht = ['afbeelding', 'zones'];
  aanduiden.controleer = function (item) {
    if (!item.zones.some(function (z) { return z.juist; })) return 'minstens één zone moet juist: true hebben';
    return null;
  };
  aanduiden.juistTekst = function (item) {
    var labels = item.zones.filter(function (z) { return z.juist && z.label; }).map(function (z) { return z.label; });
    return labels.filter(function (l, i) { return labels.indexOf(l) === i; }).join(', ');
  };

  Spel.types.aanduiden = aanduiden;
})();
