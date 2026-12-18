// Спільні тексти (меню, підвал, кнопки) і допоміжні функції для двох мов.

export type Lang = "uk" | "en";
export const LANGS: Lang[] = ["uk", "en"];

/** Сторінки сайту. slug "" — головна. */
export const PAGES = [
  "",
  "features",
  "security",
  "platform",
  "app",
  "management",
  "deployment",
  "incidents",
  "faq",
  "contact",
  "pricing",
  "demo",
] as const;
export const LEGAL_SLUGS = ["privacy", "terms", "cookies", "legal", "responsible-disclosure"] as const;
export type LegalSlug = (typeof LEGAL_SLUGS)[number];
export type Slug = (typeof PAGES)[number];

/** Адреса сторінки потрібною мовою: українська — без префікса, англійська — /en/. */
export function href(lang: Lang, slug: Slug | string = ""): string {
  const tail = slug ? `${slug}/` : "";
  return lang === "uk" ? `/${tail}` : `/en/${tail}`;
}

export const ui = {
  uk: {
    htmlLang: "uk",
    nav: {
      features: "Можливості",
      security: "Безпека",
      platform: "Як це працює",
      app: "SCVPPhone",
      management: "Керування",
      deployment: "Розгортання",
      incidents: "Інциденти",
      faq: "Питання",
      pricing: "Ціни",
      demo: "Демо",
      audience: "Для кого",
    },
    cta: "Запросити демо",
    menu: "Меню",
    close: "Закрити",
    skip: "Перейти до змісту",
    langLabel: "Мова",
    legalNav: { privacy: "Політика конфіденційності", terms: "Умови використання", cookies: "Cookies і статистика", legal: "Юридична інформація", "responsible-disclosure": "Повідомити про вразливість" },
    footer: {
      tagline:
        "Корпоративні дзвінки та месенджер з наскрізним шифруванням, окремим сервером для кожної компанії й централізованим керуванням пристроями.",
      product: "Продукт",
      solutions: "Рішення",
      company: "Компанія",
      contact: "Контакти",
      legal: "Правова інформація",
      rights: "Усі права захищено.",
      honest:
        "Описуємо лише підтверджені властивості системи. Обмеження зазначені окремо.",
    },
  },
  en: {
    htmlLang: "en",
    nav: {
      features: "Features",
      security: "Security",
      platform: "How it works",
      app: "SCVPPhone",
      management: "Management",
      deployment: "Deployment",
      incidents: "Incidents",
      faq: "FAQ",
      pricing: "Pricing",
      demo: "Demo",
      audience: "Who it’s for",
    },
    cta: "Request a demo",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    langLabel: "Language",
    legalNav: { privacy: "Privacy policy", terms: "Terms of use", cookies: "Cookies & analytics", legal: "Legal information", "responsible-disclosure": "Report a vulnerability" },
    footer: {
      tagline:
        "Corporate calls and messaging with end-to-end encryption, a dedicated server per company and centralised device management.",
      product: "Product",
      solutions: "Solutions",
      company: "Company",
      contact: "Contact",
      legal: "Legal",
      rights: "All rights reserved.",
      honest:
        "We describe only verified properties of the system. Limitations are stated separately.",
    },
  },
} as const;
