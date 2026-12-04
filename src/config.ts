import { readFileSync } from "node:fs";

// Налаштування сайту. Значення, які треба замінити перед публікацією, позначено «ЗАМІНИТИ».

/** Повна адреса сайту, без слеша в кінці. ЗАМІНИТИ на реальний домен. */
export const SITE_URL = "https://scvpsolutions.com";

/** Пошта для запитів (запасний шлях, якщо форма недоступна). ЗАМІНИТИ. */
export const CONTACT_EMAIL = "scvpsolutions@gmail.com";

/**
 * Куди форма «Запросити демо» надсилає заявку (POST, JSON).
 * Порожньо — форма пропонує написати на пошту замість надсилання.
 * Пізніше тут буде адреса обробника, який пересилає заявки в Telegram-бот.
 */
// У режимі розробки (npm run dev) форма стукає прямо в локальний сервіс: DRY_RUN=1 node server/leads.mjs
export const FORM_ENDPOINT = (import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV ? "http://127.0.0.1:3101/api/lead" : "/api/lead";

/**
 * Umami (власний сервер статистики). Порожні значення — статистика вимкнена.
 * src — адреса скрипта, наприклад "https://stats.example.com/script.js".
 * websiteId — ідентифікатор сайту з панелі Umami.
 */
export const UMAMI = {
  src: "https://stats.scvpsolutions.com/script.js",
  websiteId: "4165bdfe-6bc9-4058-ab93-59a509423a65",
};

/** Прямі контакти: показуються на сторінці «Контакти», у футері, в юридичній інформації й структурованих даних. */
export const CONTACTS = {
  telegram: "SilentSCVP", // без @
  phone: "+380739474788",
  phoneDisplay: "+380 73 947 47 88",
};

export const COMPANY = "SCVP Solutions";
export const APP_NAME = "SCVPPhone";

/**
 * Скриншоти застосунку SCVPPhone. Поки порожньо — сайт показує намальовані екрани.
 * Коли будуть готові: покладіть PNG у public/screens/ і вкажіть шлях, наприклад "/screens/call.png".
 * Рекомендований розмір: 1179×2556 (iPhone 15/16) або подібний 9:19.5.
 */
export const APP_SCREENS = {
  hero: "", // головна, блок «Складові системи»
  call: "", // екран дзвінка з кодом безпеки
  chat: "", // розмова з файлом
  security: "", // «Безпека розмови»
  lock: "", // екран PIN
  contacts: "", // контакти
};

/**
 * Особисті реквізити (назва, податковий номер, адреса) беруться з файлу `private.json` у корені проєкту.
 * Файл НЕ потрапляє в git (див. .gitignore), бо репозиторій публічний. Зразок — private.example.json.
 * Якщо файлу немає, у текстах з'являються заглушки [ЗАМІНИТИ].
 */
type Private = { entity?: string; regNo?: string; address?: string };
const PRIVATE: Private = (() => {
  try {
    return JSON.parse(readFileSync(`${process.cwd()}/private.json`, "utf8"));
  } catch {
    return {};
  }
})();

/**
 * Юридичні дані власника сайту. Підставляються в Політику конфіденційності, Умови використання
 * й «Юридичну інформацію». Усе, що в квадратних дужках, — ЗАМІНИТИ перед публікацією.
 */
export const LEGAL = {
  entity: PRIVATE.entity ?? "[ЗАМІНИТИ / REPLACE: повна назва юридичної особи або ФОП / full legal name]",
  regNo: PRIVATE.regNo ?? "[ЗАМІНИТИ / REPLACE: код ЄДРПОУ або РНОКПП / registration number]",
  address: PRIVATE.address ?? "[ЗАМІНИТИ / REPLACE: юридична адреса / registered address]",
  country: "Україна / Ukraine",
  // Типове формулювання для власника з України; споживачів не позбавляє захисту права країни їхнього проживання.
  // Як і решту юридичних текстів, варто показати юристу.
  governingLaw: {
    uk: "право України; спори розглядають суди України за встановленою законом підсудністю, що не позбавляє споживача захисту, який надають обов'язкові норми права країни його проживання",
    en: "the law of Ukraine; disputes are resolved by the competent courts of Ukraine, without depriving consumers of the protection of the mandatory laws of their country of residence",
  },
  /** Дата останнього оновлення юридичних текстів (YYYY-MM-DD). */
  updated: "2026-12-04",
};

/** Пошта для повідомлень про вразливості (security.txt і сторінка Responsible disclosure). ЗАМІНИТИ. */
export const SECURITY_EMAIL = "scvpsolutions@gmail.com";

/**
 * Строки зберігання, які названо в Політиці конфіденційності.
 * Мають збігатися з реальністю: перевірте налаштування nginx (журнали) і Umami.
 */
export const RETENTION = {
  requestsMonths: 24, // заявки з форми: після останнього контакту
  logsDays: 30, // журнали вебсервера (IP, URL, час)
  analyticsMonths: 24, // подієва статистика Umami
};

/** Профілі компанії для структурованих даних (sameAs), наприклад LinkedIn. Порожньо — не виводиться. */
export const SAME_AS: string[] = [];
