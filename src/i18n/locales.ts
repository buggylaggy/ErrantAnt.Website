/**
 * The site's languages: the app's 23 interface languages, each with the path segment its pages live under (none for
 * English), its HTML language tag, the app locale file its terms come from, and its own name.
 */
export interface SiteLocale {
  /** The path segment and Astro locale: "" pages for English live at the root. */
  path: string;
  /** The `lang` and `hreflang` tag. */
  tag: string;
  /** The app's locale file (`ErrantAnt/src/ErrantAnt.App/Resources/Tunables/Locales/<app>.json`). */
  app: string;
  name: string;
}

export const locales: SiteLocale[] = [
  { path: "en", tag: "en", app: "en-US", name: "English" },
  { path: "fr", tag: "fr", app: "fr-FR", name: "Français" },
  { path: "de", tag: "de", app: "de-DE", name: "Deutsch" },
  { path: "es", tag: "es", app: "es-ES", name: "Español" },
  { path: "it", tag: "it", app: "it-IT", name: "Italiano" },
  { path: "pt-br", tag: "pt-BR", app: "pt-BR", name: "Português (Brasil)" },
  { path: "ru", tag: "ru", app: "ru-RU", name: "Русский" },
  { path: "uk", tag: "uk", app: "uk-UA", name: "Українська" },
  { path: "cs", tag: "cs", app: "cs-CZ", name: "Čeština" },
  { path: "da", tag: "da", app: "da-DK", name: "Dansk" },
  { path: "nl", tag: "nl", app: "nl-NL", name: "Nederlands" },
  { path: "fi", tag: "fi", app: "fi-FI", name: "Suomi" },
  { path: "el", tag: "el", app: "el-GR", name: "Ελληνικά" },
  { path: "hu", tag: "hu", app: "hu-HU", name: "Magyar" },
  { path: "nb", tag: "nb", app: "nb-NO", name: "Norsk bokmål" },
  { path: "pl", tag: "pl", app: "pl-PL", name: "Polski" },
  { path: "ro", tag: "ro", app: "ro-RO", name: "Română" },
  { path: "sv", tag: "sv", app: "sv-SE", name: "Svenska" },
  { path: "tr", tag: "tr", app: "tr-TR", name: "Türkçe" },
  { path: "ko", tag: "ko", app: "ko-KR", name: "한국어" },
  { path: "ja", tag: "ja", app: "ja-JP", name: "日本語" },
  { path: "zh-cn", tag: "zh-CN", app: "zh-CN", name: "简体中文" },
  { path: "zh-tw", tag: "zh-TW", app: "zh-TW", name: "繁體中文" }
];

export const defaultLocale = "en";

/** The site's pages: Errant Ant's home and privacy policy, and Errant Tools' (under `tools/`). */
export type SitePage = "home" | "privacy" | "tools" | "toolsPrivacy";

const pagePaths: Record<SitePage, string> = { home: "", privacy: "privacy/", tools: "tools/", toolsPrivacy: "tools/privacy/" };

/** Every page, as the routes under `src/pages/` build them in each language. */
export const sitePages = Object.keys(pagePaths) as SitePage[];

/** The address of `page` in the language at `path`. */
export const pageUrl = (path: string, page: SitePage) => `${path === defaultLocale ? "/" : `/${path}/`}${pagePaths[page]}`;

/** Whether `page` is one of Errant Tools' pages. */
export const isToolsPage = (page: SitePage) => page === "tools" || page === "toolsPrivacy";

export const localeOf = (path: string | undefined) => locales.find((locale) => locale.path === path) ?? locales[0];
