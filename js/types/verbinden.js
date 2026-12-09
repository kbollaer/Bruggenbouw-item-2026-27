/*
 * Type "verbinden": verbind elke term (links) met de juiste definitie (rechts) door een lijn te trekken.
 * Tik een bolletje (of de tekst) links aan en dan een bolletje rechts (of omgekeerd).
 * Een juiste lijn blijft groen staan; één foute lijn = fout. Alles verbonden = geslaagd.
 *
 *   paren: [ { term: 'Bovenbouw', definitie: 'Alle onderdelen boven de oplegpunten ...' }, ... ]
 *   antwoord: '…'  optioneel: vaste tekst voor "Juiste antwoord" (anders de paren van dit spel)
 *   uitlegPerSpel: true  optioneel: de uitleg toont enkel de paren van dit spel (handig samen met aantal)
 *   aantal: 4      optioneel: per spel maar zoveel willekeurige paren tonen (afwisseling, korter spel)
 *                  zonder "aantal" worden alle paren getoond
 *   alleenAfbeelding: true  optioneel: links enkel de foto tonen, zonder de term eronder (term verschijnt wel in de oplossing)
 *   rechtsOpVolgorde: true  optioneel: rechterkolom niet schudden maar in de volgorde van 'paren' (bv. nummers 1 tot 8)
 *   afbeelding: optioneel per paar: een foto bij de term (links), bv. { term: 'Wegbrug', afbeelding: 'img/...', definitie: '...' }
 */
(function () {
  'use strict';
  var el = Spel.el;
  var NS = 'http://www.w3.org/2000/svg';

  function verbinden(item, veld, klaar) {
    var paren = Spel.schud(item.paren);
    if (item.aantal && item.aantal < paren.length) paren = paren.slice(0, item.aantal);
    var links = Spel.schud(paren.map(function (p, i) { return i; }));
    var rechts = paren.map(function (p, i) { return i; });
    // rechtsOpVolgorde: true -> de rechterkolom staat in de volgorde van de lijst (bv. nummers 1, 2, 3 …)
    if (item.rechtsOpVolgorde) rechts.sort(function (a, b) { return item.paren.indexOf(paren[a]) - item.paren.indexOf(paren[b]); });
    else rechts = Spel.schud(rechts);

    var bord = el('div', { class: 'verbind-bord' + (item.alleenAfbeelding ? ' verbind-fotos' : '') });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'verbind-lijnen');
    var kolL = el('div', { class: 'verbind-kolom verbind-links' });
    var kolR = el('div', { class: 'verbind-kolom verbind-rechts' });
    bord.appendChild(kolL); bord.appendChild(kolR); bord.appendChild(svg);

    var rijen = { L: {}, R: {} };
    function maakRij(kant, i) {
      var tekst = kant === 'L' ? paren[i].term : paren[i].definitie;
      var bol = el('span', { class: 'verbind-bol' });
      // Optioneel: een foto bij de term (paren: [{ term, afbeelding: 'img/...', definitie }])
      var inhoud = (kant === 'L' && paren[i].afbeelding)
        ? el('span', { class: 'verbind-tekst' }, [
            el('img', { class: 'verbind-afb', src: paren[i].afbeelding, alt: tekst, draggable: 'false' }),
            item.alleenAfbeelding ? document.createComment('') : el('span', { text: tekst })])
        : el('span', { class: 'verbind-tekst', text: tekst });
      var rij = el('button', { class: 'optie verbind-item verbind-' + kant, type: 'button' },
        kant === 'L' ? [inhoud, bol] : [bol, inhoud]);
      rij.addEventListener('click', function () { kies(kant, i); });
      rijen[kant][i] = { rij: rij, bol: bol };
      return rij;
    }
    links.forEach(function (i) { kolL.appendChild(maakRij('L', i)); });
    rechts.forEach(function (i) { kolR.appendChild(maakRij('R', i)); });

    var lijnen = [];   // { l, r, klasse }
    function midden(bol) {
      var b = bol.getBoundingClientRect(), o = bord.getBoundingClientRect();
      return { x: b.left + b.width / 2 - o.left, y: b.top + b.height / 2 - o.top };
    }
    function tekenAlles() {
      var o = bord.getBoundingClientRect();
      // breedte en hoogte in eigen eenheden (bord.offsetWidth), viewBox in schermpixels: klopt ook als het veld verkleind is
      svg.setAttribute('width', bord.offsetWidth); svg.setAttribute('height', bord.offsetHeight);
      svg.setAttribute('viewBox', '0 0 ' + o.width + ' ' + o.height);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      lijnen.forEach(function (l) {
        var a = midden(rijen.L[l.l].bol), b = midden(rijen.R[l.r].bol);
        var e = document.createElementNS(NS, 'line');
        e.setAttribute('x1', a.x); e.setAttribute('y1', a.y);
        e.setAttribute('x2', b.x); e.setAttribute('y2', b.y);
        e.setAttribute('class', 'verbind-lijn ' + l.klasse);
        svg.appendChild(e);
      });
    }
    window.addEventListener('resize', tekenAlles);

    var gekozen = null, gevonden = 0, gedaan = false;
    function kies(kant, i) {
      if (gedaan || rijen[kant][i].rij.classList.contains('verbonden')) return;
      if (!gekozen || gekozen.kant === kant) {
        if (gekozen) rijen[gekozen.kant][gekozen.i].rij.classList.remove('gekozen');
        if (gekozen && gekozen.kant === kant && gekozen.i === i) { gekozen = null; return; }
        gekozen = { kant: kant, i: i };
        rijen[kant][i].rij.classList.add('gekozen');
        return;
      }
      var l = kant === 'L' ? i : gekozen.i, r = kant === 'R' ? i : gekozen.i;
      rijen[gekozen.kant][gekozen.i].rij.classList.remove('gekozen');
      gekozen = null;
      if (l === r) {
        lijnen.push({ l: l, r: r, klasse: 'is-juist-lijn' });
        rijen.L[l].rij.classList.add('verbonden', 'is-juist');
        rijen.R[r].rij.classList.add('verbonden', 'is-juist');
        tekenAlles();
        gevonden++;
        if (gevonden === paren.length) { gedaan = true; klaar(true); }
      } else {
        lijnen.push({ l: l, r: r, klasse: 'is-fout-lijn' });
        rijen.L[l].rij.classList.add('is-fout');
        rijen.R[r].rij.classList.add('is-fout');
        paren.forEach(function (p, k) {
          if (!rijen.L[k].rij.classList.contains('verbonden')) lijnen.push({ l: k, r: k, klasse: 'is-juist-lijn verbind-oplossing' });
        });
        tekenAlles();
        gedaan = true;
        var info = item.antwoord ? { toonOplossing: true } : { juist: juistTekst(), toonOplossing: true };
        if (item.uitlegPerSpel) info.uitleg = paren.map(function (p) { return '**' + p.term + '** – ' + p.definitie; }).join('\n');
        klaar(false, info);
      }
    }
    function juistTekst() {
      return paren.map(function (p) { return p.term + ' → ' + p.definitie; }).join('\n');
    }

    veld.appendChild(Spel.vraagEl(item) || document.createComment(''));
    veld.appendChild(bord);
    return function () { window.removeEventListener('resize', tekenAlles); };
  }

  verbinden.verplicht = ['paren'];
  verbinden.controleer = function (item) {
    if (!Array.isArray(item.paren) || item.paren.length < 2) return 'minstens 2 paren nodig';
    for (var i = 0; i < item.paren.length; i++) {
      if (!item.paren[i].term || !item.paren[i].definitie) return 'elk paar heeft een term en een definitie nodig';
    }
    return null;
  };
  verbinden.juistTekst = function (item) {
    return item.paren.map(function (p) { return p.term + ' → ' + p.definitie; }).join('\n');
  };

  Spel.types.verbinden = verbinden;
})();
