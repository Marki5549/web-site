// Конфігурація збірки сайту SCVP Solutions.
// Результат — статичні файли в dist/, які віддає nginx.
import { defineConfig } from "astro/config";
import { SITE_URL } from "./src/config.ts";

export default defineConfig({
  site: SITE_URL,
  output: "static",
  trailingSlash: "always",
  // CSS вбудовується в кожну сторінку: без окремих запитів, що блокують перший показ (PageSpeed: −450 мс на телефоні).
  build: { format: "directory", inlineStylesheets: "always" },
  compressHTML: true,
});
