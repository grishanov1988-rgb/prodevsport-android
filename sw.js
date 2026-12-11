// Минимальный service worker — делает приложение устанавливаемым (PWA/TWA)
var CACHE = 'tt-android-v3';
self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) {
    return c.addAll(['./index.html', './config.js', './push-config.js', './push.js', './vendor/firebase-app.js', './vendor/firebase-messaging.js', './vendor/firebase-app-compat.js', './vendor/firebase-messaging-compat.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png']);
  }).catch(function(){}));
  self.skipWaiting();
});
self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(keys.map(function(k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function() { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function(e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(function(r) {
      var copy = r.clone();
      caches.open(CACHE).then(function(c) { c.put(e.request, copy); }).catch(function(){});
      return r;
    }).catch(function() { return caches.match(e.request).then(function(m) { return m || caches.match('./index.html'); }); })
  );
});
