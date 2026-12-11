// ============================================================
//  PUSH-КЛИЕНТ (FCM) для Android/PWA-версии.
//  Firebase SDK подключён ЛОКАЛЬНО из ./vendor — работает
//  даже если CDN Google заблокирован/недоступен.
//  Возвращает Promise со строковым статусом:
//  ok | denied | refused | unsupported | not_configured |
//  import_fail | sw_fail | token_fail | send_fail |
//  либо "этап|текст ошибки" для диагностики.
// ============================================================
(function () {
  function fail(stage, err) {
    var m = err && err.message ? err.message : String(err);
    return stage + '|' + m;
  }

  window.initPush = function () {
    var cfg = window.TT_FCM_CONFIG;
    var vapid = window.TT_FCM_VAPID;
    if (!cfg || !cfg.apiKey || !vapid) return Promise.resolve('not_configured');
    if (!('Notification' in window) || !('serviceWorker' in navigator)) return Promise.resolve('unsupported');
    if (typeof window.callServer !== 'function') return Promise.resolve('unsupported');
    if (Notification.permission === 'denied') return Promise.resolve('denied');
    // Не дёргаем пользователя повторно, если уже отказал
    if (Notification.permission !== 'granted' && localStorage.getItem('tt_push_asked') === '1') return Promise.resolve('refused');

    var msgMod, messaging;
    return Promise.all([
      import('./vendor/firebase-app.js'),
      import('./vendor/firebase-messaging.js')
    ]).then(function (mods) {
      var app;
      try {
        app = mods[0].getApps().length ? mods[0].getApp() : mods[0].initializeApp(cfg);
      } catch (e) { return fail('init', e); }
      msgMod = mods[1];
      try {
        messaging = msgMod.getMessaging(app);
        msgMod.onMessage(messaging, function (payload) {
          var n = payload.notification || {};
          if (n.body && typeof window.showToast === 'function') window.showToast(n.body, 'info');
        });
      } catch (e) { return fail('messaging', e); }

      return navigator.serviceWorker.register('firebase-messaging-sw.js').then(function (reg) {
        return msgMod.getToken(messaging, { vapidKey: vapid, serviceWorkerRegistration: reg })
          .catch(function (e) { return fail('token', e); });
      }, function (e) { return fail('sw', e); });
    }).then(function (res) {
      // Строка с '|' — диагностический отказ; обычная строка — это сам FCM-токен
      if (typeof res === 'string' && res.indexOf('|') > -1) return res;
      var token = res;
      if (!token) return 'token|пустой токен';
      localStorage.setItem('tt_push_asked', '1');
      return window.callServer('miniApp_registerPushToken', window.CHAT_ID, window.USER_NAME, token, 'android')
        .then(function () { return 'ok'; })
        .catch(function (e) { return fail('send', e); });
    }).catch(function (e) {
      if (typeof e === 'string') return e;
      return fail('import', e);
    });
  };
})();
