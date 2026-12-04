// Запуск: node server/test/leads.test.mjs  (потрібен Node 18+). Імітує Telegram, реального токена не треба.
import http from "node:http";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dir = path.dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? "OK   " : "FAIL ") + m); };

// --- імітація Telegram ---
const tg = { requests: [], status: 200 };
const mock = http.createServer((req, res) => {
  let b = ""; req.on("data", (c) => (b += c));
  req.on("end", () => { tg.requests.push({ url: req.url, body: JSON.parse(b || "{}") }); res.writeHead(tg.status, { "Content-Type": "application/json" }); res.end('{"ok":true}'); });
});
await new Promise((r) => mock.listen(0, "127.0.0.1", r));
const mockPort = mock.address().port;

// --- сервіс ---
const PORT = 3190;
const logs = [];
const child = spawn("node", [path.join(dir, "../leads.mjs")], {
  env: { ...process.env, PORT: String(PORT), TELEGRAM_BOT_TOKEN: "TEST-TOKEN-123", TELEGRAM_CHAT_ID: "-100999", TELEGRAM_API_BASE: `http://127.0.0.1:${mockPort}`, RATE_PER_IP: "5", RATE_GLOBAL: "50" },
});
child.stdout.on("data", (d) => logs.push(String(d)));
child.stderr.on("data", (d) => logs.push(String(d)));
await new Promise((r) => setTimeout(r, 600));

const base = `http://127.0.0.1:${PORT}`;
const good = { name: "Олена Коваль", company: "Law & Partners", email: "olena@example.com", phone: "@olena", role: "Партнер", size: "10–50", deployment: "Hosted", message: "<b>Привіт</b> & тест\nдруга лінія", lang: "uk", page: "/contact/", consent: true, website: "" };
const post = (body, headers = {}, raw) =>
  fetch(base + "/api/lead", { method: "POST", headers: { "Content-Type": "application/json", Origin: "https://scvpsolutions.com", "X-Real-IP": headers.ip || "203.0.113.1", ...headers }, body: raw ?? JSON.stringify(body) });

let r = await fetch(base + "/api/lead/health");
ok(r.status === 200 && (await r.json()).ok, "health: 200");
r = await post(good);
ok(r.status === 200 && (await r.json()).ok === true, "коректна заявка → 200 {ok:true}");
const sent = tg.requests[0];
ok(sent?.url === "/botTEST-TOKEN-123/sendMessage", "запит іде на /bot<токен>/sendMessage");
ok(sent?.body.chat_id === "-100999", "chat_id береться зі змінної середовища");
ok(sent?.body.parse_mode === undefined, "parse_mode не задано: розмітка від відвідувача не виконується");
ok(/Олена Коваль/.test(sent?.body.text) && /olena@example.com/.test(sent?.body.text) && /<b>Привіт<\/b> & тест\nдруга лінія/.test(sent?.body.text), "у повідомленні всі поля, текст без змін");

const n0 = tg.requests.length;
ok((await post({ ...good, website: "spam.com" })).status === 200 && tg.requests.length === n0, "заповнена пастка (honeypot) → 200, але в Telegram нічого не йде");
ok((await post({ ...good, email: "не-пошта" })).status === 400, "некоректна пошта → 400");
ok((await post({ ...good, name: "" })).status === 400, "порожнє ім'я → 400");
ok((await post({ ...good, consent: false })).status === 400, "без згоди → 400");
ok((await post({ ...good, consent: "true" })).status === 400, "згода не булева → 400");
ok((await post(null, {}, "це не json")).status === 400, "не-JSON → 400");
ok((await post(good, { Origin: "https://evil.example" })).status === 403, "чужий Origin → 403");
ok((await fetch(base + "/api/lead", { method: "POST", headers: { "Content-Type": "application/json", "X-Real-IP": "203.0.113.2" }, body: JSON.stringify(good) })).status === 403, "без Origin → 403");
ok((await post(good, { "Content-Type": "text/plain" })).status === 415, "Content-Type не JSON → 415");
ok((await fetch(base + "/api/lead", { headers: { Origin: "https://scvpsolutions.com" } })).status === 405, "GET → 405");
ok((await fetch(base + "/інше")).status === 404, "невідомий шлях → 404");
r = await post({ ...good, message: "x".repeat(20000) });
ok([413, 400].includes(r.status) || (r.status === 200 && tg.requests.at(-1).body.text.length < 4096), "завеликий запит не ламає сервіс (обрізається або відхиляється)");
const long = tg.requests.at(-1);
ok(long && long.body.text.length < 4096 || r.status === 413, "повідомлення в Telegram коротше за ліміт 4096");

// ліміт на IP: 5 за годину з однієї адреси
const ip = "198.51.100.7";
let codes = [];
for (let i = 0; i < 7; i++) codes.push((await post(good, { ip })).status);
ok(codes.slice(0, 5).every((c) => c === 200) && codes[5] === 429 && codes[6] === 429, `ліміт на IP: ${codes.join(",")} (5 пройшли, далі 429)`);
ok((await post(good, { ip: "198.51.100.8" })).status === 200, "інша IP не страждає від ліміту сусіда");

// збій Telegram
tg.status = 500;
r = await post(good, { ip: "198.51.100.9" });
ok(r.status === 502 && (await r.json()).error === "delivery_failed", "Telegram відповів 500 → 502 (форма покаже помилку)");
tg.status = 200;

// у журналі не має бути ні токена, ні змісту заявок
const all = logs.join("");
ok(!all.includes("TEST-TOKEN-123"), "токен не потрапляє в журнал");
ok(!all.includes("olena@example.com") && !all.includes("Law & Partners"), "зміст заявок не потрапляє в журнал");

child.kill(); mock.close();
console.log(`\n${pass} OK, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
