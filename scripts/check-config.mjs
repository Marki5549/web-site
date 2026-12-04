// Попереджає про значення в src/config.ts, які ще не замінено перед публікацією.
// Не зупиняє збірку (код завершення 0): це нагадування, а не помилка.
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/config.ts", import.meta.url), "utf8");
const issues = [];
src.split("\n").forEach((line, i) => {
  if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // коментарі
  if (line.includes("ЗАМІНИТИ") || line.includes("REPLACE")) issues.push([i + 1, line.trim().slice(0, 90)]);
  else if (line.includes("example.com")) issues.push([i + 1, line.trim().slice(0, 90)]);
});
if (/FORM_ENDPOINT\s*=\s*""/.test(src)) issues.push(["", "FORM_ENDPOINT порожній — форма відкриватиме поштовий клієнт замість надсилання"]);
if (/src:\s*""/.test(src)) issues.push(["", "UMAMI.src порожній — статистика вимкнена (політика про це знає)"]);

if (issues.length) {
  console.warn("\n⚠  Перед публікацією заповніть src/config.ts:");
  for (const [n, l] of issues) console.warn(`   ${n ? "рядок " + n + ": " : ""}${l}`);
  console.warn("");
} else console.log("config: усе заповнено");
