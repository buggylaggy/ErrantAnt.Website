import { defineConfig } from "astro/config";
import { defaultLocale, locales } from "./src/i18n/locales.ts";

export default defineConfig({
  output: "static",
  site: "https://errantant.com",
  i18n: {
    defaultLocale,
    locales: locales.map((locale) => locale.path),
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false }
  }
});
