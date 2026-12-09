/*
 * Type "slepen": sleep elk stuk naar het juiste doel. Eén fout gesleept stuk = fout.
 * Een stuk dat naast elk doel losgelaten wordt, keert gewoon terug (geen straf).
 *   doelen:  [ { id: 'lm1', label: 'LM1' }, ... ]
 *   stukken: [ { label: 'Tandem + gelijkmatig verdeelde last', doel: 'lm1' }, ... ]
 *   Meerdere stukken mogen naar hetzelfde doel.
 *   Stukken met hetzelfde label zijn uitwisselbaar (bv. twee keer 'T1' naar twee verschillende doelen).
 *   Stukken en doelen worden bij elk spel door elkaar gezet (schudden: false = doelen in vaste volgorde).
 *
 * Met figuur: geef een afbeelding en positioneer de doelen in % (zoals bij "aanduiden"):
 *   afbeelding: 'img/brug-voorbeeld.svg'
 *   doelen: [ { id: 'pijler', x: 46, y: 40, b: 8, h: 35, label: 'Pijler' }, ... ]
 *   (het label wordt dan niet op de figuur getoond, enkel in de feedback)
 *
 * Met illustratie: illustratie: 'img/...' toont een figuur boven de doelen om naar te kijken
 *   (bv. een tekening met nummers; de doelen zijn dan gewone vakjes eronder).
 */
(function () {
  'use strict';
  var el = Spel.el;

  function slepen(item, veld, klaar, ctx) {
    var metFiguur = !!item.afbeelding;
    var doelGebied = metFiguur
      ? el('div', { class: 'figuur' }, el('img', { src: item.afbeelding, alt: '', draggable: 'false' }))
      : el('div', { class: 'doelen' + (item.illustratie ? ' doelen-compact' : '') });

    // Doelen zonder figuur staan telkens in een andere volgorde (tenzij schudden: false)
    var doelLijst = (metFiguur || item.schudden === false) ? item.doelen : Spel.schud(item.doelen);
    var doelEls = {};
    doelLijst.forEach(function (d) {
      var de = el('div', { class: 'doel' + (metFiguur ? ' doel-op-figuur' : '') + (metFiguur && ctx.toonZones ? ' zone-debug' : '') },
        metFiguur ? null : el('span', { class: 'doel-label', text: d.label }));
      if (metFiguur) Spel.pos(de, d);
      doelGebied.appendChild(de);
      doelEls[d.id] = de;
    });

    var bak = el('div', { class: 'stukken' });
    var geplaatst = 0, gedaan = false;
    // Stukken met hetzelfde label zijn uitwisselbaar: een 'T1' mag naar elk doel van een 'T1'.
    var open = item.stukken.slice();
    function past(s, id) {
      for (var i = 0; i < open.length; i++) {
        if (open[i].label === s.label && open[i].doel === id) { open.splice(i, 1); return true; }
      }
      return false;
    }

    function doelOp(x, y) {
      var ids = Object.keys(doelEls);
      for (var i = 0; i < ids.length; i++) {
        var r = doelEls[ids[i]].getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return ids[i];
      }
      return null;
    }
    function markeer(id) {
      Object.keys(doelEls).forEach(function (k) { doelEls[k].classList.toggle('hover', k === id); });
    }

    Spel.schud(item.stukken).forEach(function (s) {
      var se = el('div', { class: 'stuk', text: s.label });
      bak.appendChild(se);

      se.addEventListener('pointerdown', function (e) {
        if (gedaan || se.classList.contains('geplaatst')) return;
        e.preventDefault();
        se.setPointerCapture(e.pointerId);
        var r = se.getBoundingClientRect();
        var dx = e.clientX - r.left, dy = e.clientY - r.top;
        se.style.width = r.width + 'px';
        se.classList.add('sleept');
        zet(e);

        function zet(ev) { se.style.left = (ev.clientX - dx) + 'px'; se.style.top = (ev.clientY - dy) + 'px'; }
        function beweeg(ev) { zet(ev); markeer(doelOp(ev.clientX, ev.clientY)); }
        function los(ev) {
          se.removeEventListener('pointermove', beweeg);
          se.removeEventListener('pointerup', los);
          se.removeEventListener('pointercancel', los);
          se.classList.remove('sleept');
          se.style.left = se.style.top = se.style.width = '';
          markeer(null);
          if (gedaan) return;
          var id = ev.type === 'pointercancel' ? null : doelOp(ev.clientX, ev.clientY);
          if (!id) return;                                   // terug naar de bak
          if (past(s, id)) {
            doelEls[id].appendChild(se);
            se.classList.add('geplaatst', 'is-juist');
            geplaatst++;
            if (geplaatst === item.stukken.length) { gedaan = true; klaar(true); }
          } else {
            doelEls[id].appendChild(se);
            se.classList.add('geplaatst', 'is-fout');
            doelEls[id].classList.add('is-fout');
            gedaan = true;
            klaar(false);
          }
        }
        se.addEventListener('pointermove', beweeg);
        se.addEventListener('pointerup', los);
        se.addEventListener('pointercancel', los);
      });
    });

    veld.appendChild(Spel.vraagEl(item) || document.createComment(''));
    if (metFiguur) Spel.begrensFiguur(doelGebied);
    veld.appendChild(doelGebied);
    veld.appendChild(bak);
  }

  slepen.verplicht = ['doelen', 'stukken'];
  slepen.controleer = function (item) {
    var ids = item.doelen.map(function (d) { return d.id; });
    for (var i = 0; i < item.stukken.length; i++) {
      if (ids.indexOf(item.stukken[i].doel) < 0) return 'stuk "' + item.stukken[i].label + '" verwijst naar onbekend doel "' + item.stukken[i].doel + '"';
    }
    return null;
  };
  slepen.juistTekst = function (item) {
    var naam = {};
    item.doelen.forEach(function (d) { naam[d.id] = d.label || d.id; });
    return item.stukken.map(function (s) { return s.label + ' → ' + naam[s.doel]; }).join('\n');
  };

  Spel.types.slepen = slepen;
})();
