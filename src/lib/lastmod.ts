// Дата останньої зміни змісту сторінки — для <lastmod> у sitemap.xml і dateModified у JSON-LD.
// Береться з історії git: час останнього коміту файлів, з яких складається зміст сторінки
// (зміни оформлення чи спільних компонентів дату не зсувають). Тому збирати сайт треба ПІСЛЯ коміту.
// Юридичні сторінки беруть явну дату LEGAL.updated. Без git або для незакомічених файлів — undefined (поле не виводиться).
import { execFileSync } from "node:child_process";
import { LEGAL } from "../config";
import { LEGAL_SLUGS } from "../i18n/ui";
import { TOPIC_SLUGS } from "../data/topics";
import { AUDIENCE_SLUGS, INDUSTRIES_SLUG } from "../data/audiences";

const V = (name: string) => `src/views/${name}.astro`;
const SOURCES: Record<string, string[]> = {
  "": [V("Home"), "src/data/incidents.ts", "src/data/features.ts"],
  features: [V("Features"), "src/data/features.ts"],
  security: [V("Security")],
  platform: [V("Platform")],
  app: [V("App")],
  management: [V("Management")],
  deployment: [V("Deployment")],
  incidents: [V("Incidents"), "src/data/incidents.ts"],
  faq: [V("Faq"), "src/data/faq.ts"],
  contact: [V("Contact")],
};

function gitDate(files: string[]): string | undefined {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return out || undefined;
  } catch {
    return undefined;
  }
}

const cache = new Map<string, string | undefined>();
export function lastModified(slug: string): string | undefined {
  if (cache.has(slug)) return cache.get(slug);
  let d: string | undefined;
  if ((LEGAL_SLUGS as readonly string[]).includes(slug)) d = LEGAL.updated;
  else if ((TOPIC_SLUGS as readonly string[]).includes(slug)) d = gitDate(["src/data/topics.ts", V("Topic")]);
  else if ((AUDIENCE_SLUGS as readonly string[]).includes(slug) || slug === INDUSTRIES_SLUG) d = gitDate(["src/data/audiences.ts", "src/data/incidents.ts", V("Audience"), V("Industries")]);
  else if (slug in SOURCES) d = gitDate(SOURCES[slug]);
  cache.set(slug, d);
  return d;
}
