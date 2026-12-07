import type { APIRoute } from "astro";
import { contact, publisher, stores } from "../data/site";
import en from "../i18n/en";
import { defaultLocale, locales, pageUrl } from "../i18n/locales";

/**
 * The site in brief for AI agents (the llms.txt convention, llmstxt.org): both apps, their platforms, pages and stores,
 * in the English pages' own words.
 */
export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const tools = en.tools;
  const lines = [
    "# Errant Ant and Errant Tools",
    "",
    `> ${en.meta.homeTitle}. ${en.meta.homeDescription} Errant Tools, from the same makers: ${tools.meta.description}`,
    "",
    `Both apps are made by ${publisher} (contact: ${contact}). The site is in ${locales.length} languages; the English pages are listed here.`,
    "",
    "## Errant Ant",
    "",
    en.hero.lede,
    "",
    `Platforms: ${en.store.platforms}.`,
    "",
    `- [Errant Ant home](${absolute(pageUrl(defaultLocale, "home"))}): ${en.meta.homeDescription}`,
    `- [${en.footer.privacy}](${absolute(pageUrl(defaultLocale, "privacy"))}): ${en.privacy.promiseTitle}`,
    `- [${en.footer.steam}](${stores.steam}): Windows, macOS and Linux; ${en.store.demo.toLowerCase()} from the same page`,
    `- [${en.footer.microsoft}](${stores.microsoft}): Windows`,
    "",
    "## Errant Tools",
    "",
    tools.hero.lede,
    "",
    ...tools.keys.list.map((tool) => `- ${tool.key} ${tool.name}: ${tool.text}`),
    "",
    stores.toolsMicrosoft ? `Platforms: ${tools.hero.platforms}.` : `Platforms: Windows (${tools.hero.storeSoon}) · ${tools.hero.platforms.split(" · ")[1]}.`,
    "",
    `- [Errant Tools home](${absolute(pageUrl(defaultLocale, "tools"))}): ${tools.meta.description}`,
    `- [${en.footer.privacy}](${absolute(pageUrl(defaultLocale, "toolsPrivacy"))}): ${tools.privacy.promiseTitle}`,
    ...(stores.toolsMicrosoft ? [`- [${en.footer.microsoft}](${stores.toolsMicrosoft}): Windows`] : []),
    "",
    "## Optional",
    "",
    `- [Sitemap](${absolute("/sitemap.xml")}): every page in every language`,
    ...locales.filter((locale) => locale.path !== defaultLocale).map((locale) => `- [${locale.name}](${absolute(pageUrl(locale.path, "home"))})`),
    ""
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
