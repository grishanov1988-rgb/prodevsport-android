// ============================================================
//  КОНФИГУРАЦИЯ ФРОНТЕНДА (Telegram Mini App)
//  Файл публичный — НЕ храните здесь секреты!
// ============================================================

// URL Supabase Edge Function (заменил Google Apps Script)
const API_URL = "https://wtiiokkgemyozclnallj.supabase.co/functions/v1/miniapp";

// Username вашего бота без @ — для ссылок-приглашений в приватные лиги
const BOT_USERNAME = "devsport_bot";

// Экспорт для внутреннего использования (не переопределяет существующие)
window.API_URL = window.API_URL || API_URL;
window.BOT_USERNAME = window.BOT_USERNAME || BOT_USERNAME;

// ============================================================
//  📢 РЕКЛАМА ADSGRAM — ВСТАВЬТЕ СВОИ BLOCK ID
//  Кабинет: https://partner.adsgram.ai
//  Платформа → Ad blocks → «<> Show code» → Copy BlockID
//
//  1) REWARDED — видео за награду (+50 XP пользователю).
//     Заработок небольшой, но пользователь сам выбирает смотреть.
//  2) INTERSTITIAL — полноэкранная реклама между экранами.
//     Основной заработок. В приложении показывается не чаще
//     раза в 3 минуты и не более 4 раз за сессию.
//  Оставьте 'XXXX' — реклама просто не будет показываться.
// ============================================================
const ADSGRAM_BLOCK_REWARDED = "63782";      // ← Rewarded Block ID
const ADSGRAM_BLOCK_INTERSTITIAL = "63783";  // ← Interstitial Block ID

window.ADSGRAM_BLOCK_REWARDED = window.ADSGRAM_BLOCK_REWARDED || ADSGRAM_BLOCK_REWARDED;

// ============================================================
//  🔐 ВХОД ЧЕРЕЗ GOOGLE (Android/TWA)
//  OAuth 2.0 Client ID (тип «Web application») из Google Cloud Console:
//  APIs & Services → Credentials → Create OAuth client ID.
//  В «Authorized JavaScript origins» добавь домен приложения,
//  например https://grishanov1988-rgb.github.io
//  Пока пусто — кнопка Google на экране входа скрыта.
// ============================================================
const GOOGLE_CLIENT_ID = "1029780327665-j94aeon16sm1a9oq6e9nbou083ocfc31.apps.googleusercontent.com";  // ← вставь Client ID, например "123456-xxxx.apps.googleusercontent.com"
window.GOOGLE_CLIENT_ID = window.GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID;
window.ADSGRAM_BLOCK_INTERSTITIAL = window.ADSGRAM_BLOCK_INTERSTITIAL || ADSGRAM_BLOCK_INTERSTITIAL;

// ⚠️ Авто-показ межстраничной рекламы (при переключении вкладок).
// ОТКЛЮЧЕНО (false): AdsGram отклонил платформу по п.5/п.7 правил —
// реклама без явного согласия пользователя запрещена.
// НЕ включайте без письменного одобрения AdsGram.
window.ADSGRAM_INTERSTITIAL_ENABLED = window.ADSGRAM_INTERSTITIAL_ENABLED !== undefined
  ? window.ADSGRAM_INTERSTITIAL_ENABLED
  : false;
