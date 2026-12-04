// Повідомити пошуковики (Bing, Yandex, Seznam, Naver…) про всі сторінки сайту через IndexNow.
// Запускати з Mac ПІСЛЯ того, як нову збірку викладено на сервер:  node scripts/indexnow.mjs
// Ключ — файл public/<ключ>.txt (публічний за задумом протоколу: доводить, що сайт наш). Новий ключ: openssl rand -hex 16.
import { readFileSync, readdirSync } from "node:fs";

const HOST = "scvpsolutions.com";
const keyFile = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("Немає public/<ключ>.txt");
const key = keyFile.replace(".txt", "");
const urls = [...readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

// Спершу переконатися, що ключ уже лежить на сайті, інакше IndexNow відхилить запит.
const check = await fetch(`https://${HOST}/${key}.txt`);
if (!check.ok || (await check.text()).trim() !== key) throw new Error(`Ключ не знайдено на https://${HOST}/${key}.txt — спершу викладіть сайт`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} адрес → HTTP ${res.status}${res.status === 200 || res.status === 202 ? " (прийнято)" : " " + (await res.text())}`);
