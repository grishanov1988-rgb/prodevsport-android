// ============================================================
//  КОНФИГ FIREBASE CLOUD MESSAGING (PUSH-УВЕДОМЛЕНИЯ)
//  Файл публичный — здесь НЕТ секретов, только публичный ключ.
//
//  КАК ПОЛУЧИТЬ (одноразово, ~10 минут):
//  1. https://console.firebase.google.com → «Добавить проект»
//     (можно внутри существующего Google-аккаунта).
//  2. Project settings → «Ваши приложения» → добавить
//     «Веб-приложение» → скопировать объект firebaseConfig
//     и вставить ниже в TT_FCM_CONFIG.
//  3. Project settings → Cloud Messaging → «Сертификаты веб-push»
//     → «Создать пару ключей» → вставить публичный ключ
//     (начинается с B... длинная строка) в TT_FCM_VAPID.
//  4. Project settings → Service accounts →
//     «Создать новый закрытый ключ» → JSON целиком в секрет
//     Supabase Edge Function:
//       supabase secrets set FCM_SERVICE_ACCOUNT_JSON='{...}'
//
//  Пока TT_FCM_CONFIG = null — пуши молча отключены,
//  приложение работает как раньше.
// ============================================================

// Кладём конфиг в window (страница) ИЛИ self (service worker) —
// иначе importScripts внутри SW падает с "window is not defined"
// и весь firebase-messaging-sw.js не регистрируется.
var TT_GLOBAL = (typeof window !== 'undefined') ? window : self;

TT_GLOBAL.TT_FCM_CONFIG = {
  apiKey: "AIzaSyDA4OYki1VGIPHauZ-mtHPymCdE65ZX7TI",
  authDomain: "tretiy-taim.firebaseapp.com",
  projectId: "tretiy-taim",
  storageBucket: "tretiy-taim.firebasestorage.app",
  messagingSenderId: "113376518728",
  appId: "1:113376518728:web:5379161d4f527bebd6ae7d"
};

TT_GLOBAL.TT_FCM_VAPID = "BHEikigU6fIolcl8_YMjO_c610skaO16AWDPPdRPs9p-C5lYDyNif6C2owzi10HQZWlmA-Z81-xVaTo61D5V9Ek";
