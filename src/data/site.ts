/** Facts the pages share: the app's own description, where to get it, and the languages it reads and speaks. */

export const about = "A reader for language learners that counts each word you meet and keeps the sentences you met it in.";

export const stores = {
  steam: "https://store.steampowered.com/app/5507590",
  // The demo is installed from the app's own store page (its "Download Errant Ant Demo" button).
  demo: "https://store.steampowered.com/app/5507590",
  microsoft: "https://apps.microsoft.com/detail/9PD02WCJVDQC"
};

export const contact = "dev@buggylaggy.com";

/** The learning languages, in the app's order (`BookLanguage.Offered`), each in its own name. The interface speaks all of them too. */
export const languages: { code: string; name: string }[] = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "es", name: "Español" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
  { code: "ru", name: "Русский" },
  { code: "uk", name: "Українська" },
  { code: "cs", name: "Čeština" },
  { code: "da", name: "Dansk" },
  { code: "nl", name: "Nederlands" },
  { code: "fi", name: "Suomi" },
  { code: "el", name: "Ελληνικά" },
  { code: "hu", name: "Magyar" },
  { code: "nb", name: "Norsk bokmål" },
  { code: "pl", name: "Polski" },
  { code: "ro", name: "Română" },
  { code: "sv", name: "Svenska" },
  { code: "tr", name: "Türkçe" },
  { code: "ko", name: "한국어" },
  { code: "ja", name: "日本語" },
  { code: "zh-Hans", name: "简体中文" },
  { code: "zh-Hant", name: "繁體中文" }
];
