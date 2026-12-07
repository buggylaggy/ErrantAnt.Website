/** Facts every language of the site shares: where to get the app and how to reach us. */

export const stores = {
  steam: "https://store.steampowered.com/app/5507590",
  // The demo is installed from the app's own store page (its "Download Errant Ant Demo" button).
  demo: "https://store.steampowered.com/app/5507590",
  microsoft: "https://apps.microsoft.com/detail/9PD02WCJVDQC",
  // Errant Tools' own Microsoft Store listing: null until its name is reserved in Partner Center; the Tools pages say
  // "coming soon" meanwhile.
  toolsMicrosoft: null as string | null
};

export const contact = "dev@buggylaggy.com";

/** The company that makes and sells both apps. */
export const publisher = "Buggy Laggy Limited";
