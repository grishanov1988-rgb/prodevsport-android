// Service Worker Firebase Cloud Messaging — фоновые push-уведомления.
// Регистрируется только когда в push-config.js заполнен TT_FCM_CONFIG.
// Firebase SDK хранится локально в /vendor — не зависим от CDN gstatic
importScripts('vendor/firebase-app-compat.js');
importScripts('vendor/firebase-messaging-compat.js');
importScripts('push-config.js');

if (self.TT_FCM_CONFIG && self.TT_FCM_CONFIG.apiKey) {
  firebase.initializeApp(self.TT_FCM_CONFIG);
  var messaging = firebase.messaging();
  messaging.onBackgroundMessage(function (payload) {
    var n = payload.notification || {};
    self.registration.showNotification(n.title || 'Третий Тайм', {
      body: n.body || '',
      icon: 'icons/icon-192.png',
      badge: 'icons/icon-192.png',
      data: payload.data || {}
    });
  });
}

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].url.indexOf(self.location.origin) === 0 && 'focus' in list[i]) return list[i].focus();
      }
      if (clients.openWindow) return clients.openWindow('./');
    })
  );
});
