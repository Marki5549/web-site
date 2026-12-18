// 17.12: тарифи SCVP (рішення Марка). Лише план Hosted — окремий сервер на VPS під контролем SCVP Solutions.
// Ціни в доларах США на місяць, без ПДВ. Ліцензія — один активний пристрій (див. Deployment).
// Enterprise: понад 50 ліцензій або сервер у клієнта (Sovereign) — «ціна за запитом», цифри не показуємо.
// Ті самі дані використовують /pricing/, головна, /compare/ і llms.txt — міняти лише тут.
import type { Lang } from "../i18n/ui";

export interface Plan {
  id: string;
  name: string;
  licences: number;
  /** Ціна на місяць, $; null — «ціна за запитом». */
  price: number | null;
  highlight?: boolean;
  licencesLabel: string;
  priceLabel: string;
  unitLabel: string;
  points: string[];
}

const RAW = [
  { id: "team", name: "Team", licences: 10, price: 129 },
  { id: "business", name: "Business", licences: 25, price: 299, highlight: true },
  { id: "pro", name: "Pro", licences: 50, price: 549 },
  { id: "enterprise", name: "Enterprise", licences: 51, price: null },
] as const;

/** Найменша ціна — для «від $129» на інших сторінках. */
export const PRICE_FROM = { price: 129, licences: 10, perLicence: 12.9 };

const money = (n: number, lang: Lang) =>
  lang === "uk" ? n.toFixed(2).replace(".", ",") : n.toFixed(2);

// Лише те, що вже описано на сайті (Deployment, Features): жодних нових обіцянок сервісу без рішення Марка.
const POINTS: Record<Lang, Record<string, string[]>> = {
  uk: {
    team: ["Окремий сервер для компанії", "Усі функції: дзвінки, повідомлення, файли, портал", "Віддалене стирання й режим «Тривога»", "Оновлення сервера — наші"],
    business: ["Усе з Team", "Для відділу чи невеликої фірми", "Нижча ціна за ліцензію"],
    pro: ["Усе з Business", "Для кількох відділів чи офісів", "Найнижча ціна за ліцензію"],
    enterprise: ["Понад 50 ліцензій", "Або сервер у вашій інфраструктурі (Sovereign)", "Оновлення й підтримка — за договором"],
  },
  en: {
    team: ["A dedicated server for your company", "Every feature: calls, messages, files, portal", "Remote wipe and Emergency mode", "Server updates by us"],
    business: ["Everything in Team", "For a department or a small firm", "A lower price per licence"],
    pro: ["Everything in Business", "For several departments or offices", "The lowest price per licence"],
    enterprise: ["More than 50 licences", "Or a server in your own infrastructure (Sovereign)", "Updates and support by contract"],
  },
};

export const PLANS: Record<Lang, Plan[]> = {
  uk: RAW.map((p) => ({
    ...p,
    licencesLabel: p.price === null ? "понад 50 ліцензій або ваш сервер" : `${p.licences} ліцензій`,
    priceLabel: p.price === null ? "" : String(p.price),
    unitLabel: p.price === null ? "розрахуємо під ваші умови" : `$${money(p.price / p.licences, "uk")} за ліцензію`,
    points: POINTS.uk[p.id],
  })),
  en: RAW.map((p) => ({
    ...p,
    licencesLabel: p.price === null ? "more than 50 licences or your own server" : `${p.licences} licences`,
    priceLabel: p.price === null ? "" : String(p.price),
    unitLabel: p.price === null ? "priced for your conditions" : `$${money(p.price / p.licences, "en")} per licence`,
    points: POINTS.en[p.id],
  })),
};
