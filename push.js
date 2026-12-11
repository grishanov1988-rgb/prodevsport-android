// ============================================================
//  PUSH-КЛИЕНТ (FCM) для Android/PWA-версии.
//  Вызывается после bootstrap(). Если конфиг не заполнен —
//  ничего не делает. Первый запуск спрашивает разрешение
//  на уведомления, дальше токен обновляется сам.
// ============================================================
(function () {
  window.initPush = function () {
    var cfg = window.TT_FCM_CONFIG;
    var vapid = window.TT_FCM_VAPID;
    if (!cfg || !cfg.apiKey || !vapid) return;                 // пуши не настроены
    if (!('Notification' in window) || !('serviceWorker' in navigator)) return;
    if (typeof window.callServer !== 'function') return;
    if (Notification.permission === 'denied') return;
    // Не дёргаем пользователя повторно, если уже отказал
    if (Notification.permission !== 'granted' && localStorage.getItem('tt_push_asked') === '1') return;

    Promise.all([
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js')
    ]).then(function (mods) {
      var appMod = mods[0], msgMod = mods[1];
      var app = appMod.initializeApp(cfg);
      var messaging = msgMod.getMessaging(app);

      // Сообщения, пришедшие при открытом приложении — тостом
      msgMod.onMessage(messaging, function (payload) {
        var n = payload.notification || {};
        if (n.body && typeof window.showToast === 'function') window.showToast(n.body, 'info');
      });

      return navigator.serviceWorker.register('firebase-messaging-sw.js').then(function (reg) {
        return msgMod.getToken(messaging, { vapidKey: vapid, serviceWorkerRegistration: reg });
      }).then(function (token) {
        if (!token) return;
        localStorage.setItem('tt_push_asked', '1');
        return window.callServer('miniApp_registerPushToken', window.CHAT_ID, window.USER_NAME, token, 'android')
          .catch(function () {});
      });
    }).catch(function () { /* офлайн/блокировка CDN — молча пропускаем */ });
  };
})();
