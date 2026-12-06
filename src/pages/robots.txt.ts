// robots.txt: дозволяє індексацію пошуковим і ШІ-системам, вказує sitemap.
// Групи з іменами ботів не змінюють поведінку (за замовчуванням усе дозволено), але фіксують намір
// і дають змогу точково закрити окремого бота, не чіпаючи решту.
import type { APIRoute } from "astro";
import { SITE_URL } from "../config";

// Боти, що відповідають на запити людей і шукають у реальному часі (видимість у відповідях ШІ)
const SEARCH_AND_ASSISTANT = [
  "OAI-SearchBot", // пошук ChatGPT
  "ChatGPT-User", // відкриття сторінок на прохання користувача ChatGPT
  "Claude-SearchBot", // пошук Claude
  "Claude-User", // відкриття сторінок на прохання користувача Claude
  "PerplexityBot", // індексація Perplexity
  "Perplexity-User",
  "DuckAssistBot",
  "MistralAI-User",
  "Googlebot", // також живить AI Overviews і Gemini
  "Bingbot", // індекс, на якому працюють Copilot і пошук ChatGPT
  "Applebot",
];
// Боти збору даних для навчання моделей. Дозволені; щоб заборонити — перенесіть ім'я в Disallow нижче.
const TRAINING = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Meta-ExternalAgent", "Amazonbot"];

export const GET: APIRoute = () => {
  const group = (names: string[], comment: string) =>
    `# ${comment}\n${names.map((n) => `User-agent: ${n}`).join("\n")}\nAllow: /\nDisallow: /api/\n`;
  const body = [
    "# SCVP Solutions — https://" + new URL(SITE_URL).host,
    "# Індексація дозволена, у тому числі ШІ-системам. Зміст також описано в /llms.txt і /llms-full.txt.",
    "",
    "# /api/ — службова адреса форми (лише POST), сторінок там немає. Правило повторено в кожній групі:",
    "# бот, для якого є власна група, правил групи * не читає.",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    group(SEARCH_AND_ASSISTANT, "Пошук і ШІ-асистенти"),
    group(TRAINING, "Збір даних для навчання моделей"),
    `Sitemap: ${new URL("/sitemap.xml", SITE_URL).href}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
