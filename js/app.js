/*
 * app.js – het spel als app op de gsm:
 *   - registreert sw.js (offline spelen na het eerste bezoek)
 *   - toont op het startscherm een knop "Zet op je gsm als app" (Android/Chrome: installeert meteen;
 *     iPhone/Safari: korte uitleg via Deel → Zet op beginscherm). Verdwijnt als het spel al als app draait.
 */
(function () {
  'use strict';
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () { /* geen offline */ }); });
    // Nieuwe versie van het spel geïnstalleerd? Herlaad meteen als de speler in het menu staat (nooit midden in een spel).
    var hadController = !!navigator.serviceWorker.controller, herladen = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController || herladen) { hadController = true; return; }
      if (document.querySelector('.scherm-start')) { herladen = true; location.reload(); }
    });
  }
  var alsApp = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var iOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var gsm = /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent) || iOS;
  var uitstel = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); uitstel = e; plaats(); });
  window.addEventListener('appinstalled', function () { uitstel = null; alsApp = true; var k = document.querySelector('.app-knop'); if (k) k.remove(); });

  function uitleg() {
    var bestaand = document.querySelector('.app-uitleg');
    if (bestaand) { bestaand.remove(); return; }
    var p = document.createElement('div');
    p.className = 'app-uitleg';
    p.innerHTML = iOS
      ? '<strong>Zo zet je het spel op je iPhone:</strong><ol><li>Tik onderaan in Safari op <b>Deel</b> (vierkantje met pijl omhoog).</li><li>Kies <b>Zet op beginscherm</b>.</li><li>Tik op <b>Voeg toe</b>. Het spel staat nu als app tussen je apps.</li></ol>'
      : '<strong>Zo zet je het spel op je gsm:</strong><ol><li>Tik rechtsboven in je browser op <b>⋮</b> (menu).</li><li>Kies <b>App installeren</b> of <b>Toevoegen aan startscherm</b>.</li><li>Bevestig. Het spel staat nu als app tussen je apps.</li></ol>';
    var knop = document.querySelector('.app-knop');
    knop.insertAdjacentElement('afterend', p);
  }
  function plaats() {
    if (alsApp || (!gsm && !uitstel)) return;
    var sch = document.querySelector('.scherm-start');
    if (!sch || sch.querySelector('.app-knop')) return;
    var k = document.createElement('button');
    k.type = 'button'; k.className = 'app-knop'; k.textContent = '📲 Zet op je gsm als app';
    k.addEventListener('click', function () {
      if (uitstel) { uitstel.prompt(); uitstel.userChoice.then(function () { uitstel = null; }); }
      else uitleg();
    });
    var info = sch.querySelector('.info');
    if (info) info.insertAdjacentElement('afterend', k); else sch.appendChild(k);
  }
  // het startscherm wordt telkens opnieuw opgebouwd: knop dan opnieuw plaatsen
  document.addEventListener('DOMContentLoaded', function () {
    var app = document.getElementById('app');
    if (!app) return;
    new MutationObserver(plaats).observe(app, { childList: true });
    plaats();
  });
})();
