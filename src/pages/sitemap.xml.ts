// sitemap.xml з hreflang-альтернативами (українська і англійська версії кожної сторінки) і датою зміни змісту.
// x-default — англійська версія: її показують тим, чия мова не українська й не англійська.
import type { APIRoute } from "astro";
import { SITE_URL } from "../config";
import { PAGES, LEGAL_SLUGS, href } from "../i18n/ui";
import { TOPIC_SLUGS } from "../data/topics";
import { AUDIENCE_SLUGS, INDUSTRIES_SLUG } from "../data/audiences";
import { lastModified } from "../lib/lastmod";

const abs = (path: string) => new URL(path, SITE_URL).href;
const PRIORITY: Record<string, string> = { "": "1.0", security: "0.9", platform: "0.8", app: "0.8", management: "0.8", incidents: "0.8", deployment: "0.7", faq: "0.7", contact: "0.7", "remote-wipe": "0.8", "on-premise": "0.8", byod: "0.8", compare: "0.9", "secure-calls": "0.8", pricing: "0.9", demo: "0.8", "law-firms": "0.9", accountants: "0.8", clinics: "0.8", investigators: "0.8", executives: "0.8", industries: "0.8" };

export const GET: APIRoute = () => {
  const slugs = [...PAGES, INDUSTRIES_SLUG, ...AUDIENCE_SLUGS, ...TOPIC_SLUGS, ...LEGAL_SLUGS] as string[];
  const entry = (lang: "uk" | "en", slug: string) => {
    const links = [
      `<xhtml:link rel="alternate" hreflang="uk" href="${abs(href("uk", slug))}"/>`,
      `<xhtml:link rel="alternate" hreflang="en" href="${abs(href("en", slug))}"/>`,
      `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(href("en", slug))}"/>`,
    ].join("");
    const pr = PRIORITY[slug] ?? "0.3";
    const lm = lastModified(slug);
    return `<url><loc>${abs(href(lang, slug))}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ""}${links}<priority>${pr}</priority></url>`;
  };
  const urls = slugs.flatMap((s) => [entry("uk", s), entry("en", s)]).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
