/*
 * sw.js – laat het spel ook offline werken na het eerste bezoek (app op het beginscherm).
 * Code (html/js/css): eerst online nagaan (zonder browsergeheugen), zodat aanpassingen meteen doorkomen; offline de bewaarde versie.
 * Afbeeldingen: uit de bewaarde versie als die er is (sneller, minder mobiele data), anders downloaden en bewaren.
 */
var CACHE = 'bruggenbouw-v3';
var KERN = ['./', 'index.html', 'manifest.webmanifest',
  'css/basis.css', 'css/thema.css', 'css/interactief.css', 'css/thema-dwtd.css',
  'js/config.js', 'js/engine.js', 'js/decor.js', 'js/muziek.js', 'js/app.js', 'js/rekenmachine.js'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(KERN); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  var beeld = /\.(png|jpe?g|svg|gif|webp)$/i.test(new URL(req.url).pathname);
  if (beeld) {
    e.respondWith(caches.match(req).then(function (r) {
      return r || fetch(req).then(function (res) { var k = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, k); }); return res; });
    }));
  } else {
    // cache: 'no-cache' = altijd even bij de server nagaan of er een nieuwere versie is (anders tot 10 min oude code)
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (res) {
      var k = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, k); }); return res;
    }).catch(function () { return caches.match(req, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); }); }));
  }
});
