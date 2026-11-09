// Спільні тексти (меню, підвал, кнопки) і допоміжні функції для двох мов.

export type Lang = "uk" | "en";
export const LANGS: Lang[] = ["uk", "en"];

/** Сторінки сайту. slug "" — головна. */
export const PAGES = [
  "",
  "security",
  "platform",
  "app",
  "management",
  "deployment",
  "incidents",
  "faq",
  "contact",
] as const;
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
      security: "Безпека",
      platform: "Як це працює",
      app: "SCVPPhone",
      management: "Керування",
      deployment: "Розгортання",
      incidents: "Інциденти",
      faq: "Питання",
    },
    cta: "Запросити демо",
    menu: "Меню",
    close: "Закрити",
    skip: "Перейти до змісту",
    langLabel: "Мова",
    footer: {
      tagline:
        "Корпоративні дзвінки та месенджер з наскрізним шифруванням, окремим сервером для кожної компанії й централізованим керуванням пристроями.",
      product: "Продукт",
      company: "Компанія",
      contact: "Контакти",
      rights: "Усі права захищено.",
      honest:
        "Описуємо лише підтверджені властивості системи. Обмеження зазначені окремо.",
    },
  },
  en: {
    htmlLang: "en",
    nav: {
      security: "Security",
      platform: "How it works",
      app: "SCVPPhone",
      management: "Management",
      deployment: "Deployment",
      incidents: "Incidents",
      faq: "FAQ",
    },
    cta: "Request a demo",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    langLabel: "Language",
    footer: {
      tagline:
        "Corporate calls and messaging with end-to-end encryption, a dedicated server per company and centralised device management.",
      product: "Product",
      company: "Company",
      contact: "Contact",
      rights: "All rights reserved.",
      honest:
        "We describe only verified properties of the system. Limitations are stated separately.",
    },
  },
} as const;
