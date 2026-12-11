// ============================================================
//  PUSH-КЛИЕНТ (FCM) для Android/PWA-версии.
//  Firebase SDK подключён ЛОКАЛЬНО из ./vendor — работает
//  даже если CDN Google заблокирован/недоступен.
//  Возвращает Promise со строковым статусом:
//  ok | denied | refused | unsupported | not_configured |
//  import_fail | sw_fail | token_fail | send_fail | network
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

    var appMod, msgMod, messaging;
    return Promise.all([
      import('./vendor/firebase-app.js'),
      import('./vendor/firebase-messaging.js')
    ]).catch(function () { return Promise.reject('import_fail'); }).then(function (mods) {
      appMod = mods[0]; msgMod = mods[1];
      var app = appMod.initializeApp(cfg);
      messaging = msgMod.getMessaging(app);

      // Сообщения, пришедшие при открытом приложении — тостом
      msgMod.onMessage(messaging, function (payload) {
        var n = payload.notification || {};
        if (n.body && typeof window.showToast === 'function') window.showToast(n.body, 'info');
      });

      return navigator.serviceWorker.register('firebase-messaging-sw.js').catch(function () {
        return Promise.reject('sw_fail');
      });
    }).then(function (reg) {
      return msgMod.getToken(messaging, { vapidKey: vapid, serviceWorkerRegistration: reg }).catch(function () {
        return Promise.reject('token_fail');
      });
    }).then(function (token) {
      if (!token) return 'token_fail';
      localStorage.setItem('tt_push_asked', '1');
      return window.callServer('miniApp_registerPushToken', window.CHAT_ID, window.USER_NAME, token, 'android')
        .then(function () { return 'ok'; })
        .catch(function () { return 'send_fail'; }); // токен есть, сервер не ответил
    }).catch(function (err) {
      if (typeof err === 'string') return err;
      return 'network';
    });
  };
})();
