// ============================================================
//  PUSH-КЛИЕНТ (FCM) для Android/PWA-версии.
//  Вызывается после bootstrap(). Возвращает Promise со
//  строковым статусом: ok | denied | unsupported | not_configured
//  — чтобы UI (переключатель в профиле) мог показать результат.
// ============================================================
(function () {
  window.initPush = function () {
    var cfg = window.TT_FCM_CONFIG;
    var vapid = window.TT_FCM_VAPID;
    if (!cfg || !cfg.apiKey || !vapid) return Promise.resolve('not_configured');
    if (!('Notification' in window) || !('serviceWorker' in navigator)) return Promise.resolve('unsupported');
    if (typeof window.callServer !== 'function') return Promise.resolve('unsupported');
    if (Notification.permission === 'denied') return Promise.resolve('denied');
    // Не дёргаем пользователя повторно, если уже отказал
    if (Notification.permission !== 'granted' && localStorage.getItem('tt_push_asked') === '1') return Promise.resolve('refused');

    return Promise.all([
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
        if (!token) return 'no_token';
        localStorage.setItem('tt_push_asked', '1');
        return window.callServer('miniApp_registerPushToken', window.CHAT_ID, window.USER_NAME, token, 'android')
          .then(function () { return 'ok'; })
          .catch(function () { return 'ok_local'; }); // токен есть, сервер ответил с ошибкой
      });
    }).catch(function () { return 'network'; }); // офлайн/блокировка CDN
  };
})();
