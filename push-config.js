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

window.TT_FCM_CONFIG = null;
// Пример:
// window.TT_FCM_CONFIG = {
//   apiKey: "AIza...",
//   authDomain: "tretiy-taim.firebaseapp.com",
//   projectId: "tretiy-taim",
//   storageBucket: "tretiy-taim.appspot.com",
//   messagingSenderId: "1234567890",
//   appId: "1:1234567890:web:abc..."
// };

window.TT_FCM_VAPID = null; // публичный VAPID-ключ (строка B...)
