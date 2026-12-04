// Приймач заявок із форми сайту → Telegram-бот.
// Без залежностей: потрібен лише Node.js 18+. Слухає тільки 127.0.0.1; назовні його виставляє nginx (/api/lead).
//
// Токен бота й id чату беруться ТІЛЬКИ зі змінних середовища (файл /etc/scvp-leads.env на сервері).
// У репозиторії й у браузері їх немає. Зміст заявок не пишеться ні в журнал, ні на диск.
//
// Змінні:
//   TELEGRAM_BOT_TOKEN   токен від BotFather
//   TELEGRAM_CHAT_ID     id чату чи групи, куди слати заявки
//   ALLOWED_HOSTS        дозволені домени сайту через кому (за замовчуванням scvpsolutions.com,www.scvpsolutions.com)
//   PORT, HOST           за замовчуванням 3101 і 127.0.0.1
//   DRY_RUN=1            не слати в Telegram, а друкувати заявку в консоль (для перевірки без бота)
//   TELEGRAM_API_BASE    лише для тестів (адреса імітації Telegram)

import http from "node:http";

const env = process.env;
const PORT = Number(env.PORT || 3101);
const HOST = env.HOST || "127.0.0.1";
const DRY = env.DRY_RUN === "1";
const TOKEN = env.TELEGRAM_BOT_TOKEN || "";
const CHAT = env.TELEGRAM_CHAT_ID || "";
const API = env.TELEGRAM_API_BASE || "https://api.telegram.org";
const HOSTS = (env.ALLOWED_HOSTS || "scvpsolutions.com,www.scvpsolutions.com").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
if (DRY) HOSTS.push("localhost", "127.0.0.1");

const MAX_BODY = 16 * 1024;
const PER_IP = { count: Number(env.RATE_PER_IP || 5), windowMs: 60 * 60 * 1000 };
const GLOBAL = { count: Number(env.RATE_GLOBAL || 60), windowMs: 60 * 60 * 1000 };

if (!DRY && (!TOKEN || !CHAT)) {
  console.error("TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID не задані (або увімкніть DRY_RUN=1). Зупиняюсь.");
  process.exit(1);
}

/* ---------- обмеження частоти (у пам'яті) ---------- */
const hits = new Map(); // ip → [timestamps]
let globalHits = [];
const recent = (arr, windowMs, now) => arr.filter((t) => now - t < windowMs);
function allowed(ip) {
  const now = Date.now();
  globalHits = recent(globalHits, GLOBAL.windowMs, now);
  const mine = recent(hits.get(ip) || [], PER_IP.windowMs, now);
  if (globalHits.length >= GLOBAL.count || mine.length >= PER_IP.count) return false;
  mine.push(now);
  globalHits.push(now);
  hits.set(ip, mine);
  return true;
}
setInterval(() => {
  const now = Date.now();
  for (const [ip, arr] of hits) {
    const r = recent(arr, PER_IP.windowMs, now);
    r.length ? hits.set(ip, r) : hits.delete(ip);
  }
}, 10 * 60 * 1000).unref();

/* ---------- перевірка вмісту ---------- */
const clean = (v, max) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/\r\n?/g, "\n").trim().slice(0, max) : "";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(b) {
  if (!b || typeof b !== "object") return null;
  if (clean(b.website, 200)) return "bot"; // пастка для ботів: приховане поле
  if (b.consent !== true) return null;
  const d = {
    name: clean(b.name, 100),
    company: clean(b.company, 150),
    email: clean(b.email, 150),
    phone: clean(b.phone, 60),
    role: clean(b.role, 100),
    size: clean(b.size, 40),
    deployment: clean(b.deployment, 40),
    message: clean(b.message, 2000),
    lang: clean(b.lang, 5),
    page: clean(b.page, 100),
  };
  if (!d.name || !d.company || !EMAIL.test(d.email)) return null;
  return d;
}

function format(d) {
  const row = (k, v) => (v ? `${k}: ${v}\n` : "");
  return (
    `🆕 Новий запит на демо · scvpsolutions.com\n\n` +
    row("Ім'я", d.name) +
    row("Компанія", d.company) +
    row("Пошта", d.email) +
    row("Телефон / Telegram", d.phone) +
    row("Посада", d.role) +
    row("Команда", d.size) +
    row("Розгортання", d.deployment) +
    row("Мова сайту", d.lang) +
    row("Сторінка", d.page) +
    (d.message ? `\nПовідомлення:\n${d.message}` : "")
  );
}

async function sendTelegram(text) {
  if (DRY) {
    console.log("[DRY_RUN] заявка:\n" + text + "\n");
    return true;
  }
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 8000);
  try {
    // Без parse_mode: текст іде як є, розмітка від відвідувача не виконується.
    const res = await fetch(`${API}/bot${TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT, text, disable_web_page_preview: true }),
      signal: ctl.signal,
    });
    if (!res.ok) console.error(`Telegram відповів ${res.status}`);
    return res.ok;
  } catch (e) {
    console.error("Не вдалося звернутися до Telegram:", e.name === "AbortError" ? "таймаут" : "помилка мережі");
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- HTTP ---------- */
const json = (res, code, obj) => {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  res.end(JSON.stringify(obj));
};
const clientIp = (req) => {
  const sock = req.socket.remoteAddress || "";
  const fromProxy = sock === "127.0.0.1" || sock === "::1" || sock === "::ffff:127.0.0.1";
  return (fromProxy && String(req.headers["x-real-ip"] || "").trim()) || sock;
};
const hostOf = (v) => {
  try { return new URL(v).hostname.toLowerCase(); } catch { return ""; }
};

const server = http.createServer((req, res) => {
  const url = (req.url || "").split("?")[0].replace(/(.)\/+$/, "$1");

  // CORS потрібен лише в режимі розробки (сайт на localhost:4321, сервіс на :3101). У продакшені все на одному домені.
  if (DRY && HOSTS.includes(hostOf(req.headers.origin || ""))) {
    res.setHeader("Access-Control-Allow-Origin", req.headers.origin);
    res.setHeader("Access-Control-Allow-Headers", "content-type");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }
  }

  if (url === "/api/lead/health" && req.method === "GET") {
    return json(res, 200, { ok: true, telegram: DRY ? "dry-run" : "configured" });
  }
  if (url !== "/api/lead") return json(res, 404, { error: "not_found" });
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "method_not_allowed" });
  }
  if (!HOSTS.includes(hostOf(req.headers.origin || ""))) return json(res, 403, { error: "forbidden" });
  if (!String(req.headers["content-type"] || "").toLowerCase().startsWith("application/json")) return json(res, 415, { error: "unsupported_media_type" });

  let size = 0;
  const chunks = [];
  let aborted = false;
  req.on("data", (c) => {
    size += c.length;
    if (size > MAX_BODY) {
      aborted = true;
      json(res, 413, { error: "too_large" });
      req.destroy();
      return;
    }
    chunks.push(c);
  });
  req.on("end", async () => {
    if (aborted) return;
    let body;
    try { body = JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { return json(res, 400, { error: "invalid" }); }
    const d = validate(body);
    if (d === "bot") return json(res, 200, { ok: true }); // бот не дізнається, що його відсіяно
    if (!d) return json(res, 400, { error: "invalid" });
    if (!allowed(clientIp(req))) {
      res.setHeader("Retry-After", "3600");
      return json(res, 429, { error: "rate_limited" });
    }
    const ok = await sendTelegram(format(d));
    return ok ? json(res, 200, { ok: true }) : json(res, 502, { error: "delivery_failed" });
  });
  req.on("error", () => {});
});

server.headersTimeout = 10_000;
server.requestTimeout = 15_000;
server.listen(PORT, HOST, () => console.log(`leads: слухаю ${HOST}:${PORT}${DRY ? " (DRY_RUN)" : ""}`));
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => server.close(() => process.exit(0)));
