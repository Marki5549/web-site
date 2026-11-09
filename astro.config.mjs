// Конфігурація збірки сайту SCVP Solutions.
// Результат — статичні файли в dist/, які віддає nginx.
import { defineConfig } from "astro/config";
import { SITE_URL } from "./src/config.ts";

export default defineConfig({
  site: SITE_URL,
  output: "static",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
  compressHTML: true,
});
