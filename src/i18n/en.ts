/**
 * The site's English text, the source every other language translates. `{0}`, `{1}` are filled in by the page; text
 * between `**` is shown in bold. Names of the app's features and controls follow the app's own locale files.
 */
const en = {
  meta: {
    homeTitle: "Errant Ant: learn languages through reading",
    homeDescription: "A reader for language learners that counts each word you meet and keeps the sentences you met it in.",
    privacyTitle: "Privacy policy · Errant Ant",
    privacyDescription: "The privacy policy of the Errant Ant app.",
    socialAlt: "Errant Ant: Learn languages through reading, over a painting of an open book on a library desk"
  },
  nav: {
    home: "Errant Ant home",
    tryPage: "Try a page",
    features: "Features",
    languages: "Languages",
    privacy: "Privacy",
    getOnSteam: "Get it on Steam",
    language: "Language"
  },
  store: {
    getItOn: "Get it on",
    demo: "Try the free demo",
    microsoftAlt: "Download from the Microsoft Store",
    platforms: "Windows, macOS and Linux on Steam · Windows on the Microsoft Store"
  },
  hero: {
    eyebrow: "A reader for language learners",
    tagline: "Learn languages through reading.",
    lede: "Read your own books in the language you are learning. Errant Ant counts every word you meet and every word you look up, and colors each one by how well you really know it. No flashcards, no ratings to keep."
  },
  try: {
    eyebrow: "Try a page",
    title: "See what you know, as you read.",
    intro: "Words you still need stand out; the ones you know fade away. Click a colored word to open its Word panel, then tell it how you did.",
    tabsLabel: "Book language",
    countedAs: "counted as {0}",
    howDidYouDo: "How did you do?"
  },
  /** The app's own words (UI.Hub.KnownOf, UI.WordPanel.*). */
  app: {
    knownOf: "known · {0} of {1}",
    meaning: "Meaning",
    metIn: "Met in",
    didNotKnowIt: "Didn't know it",
    knewIt: "Knew it",
    mastered: "Mastered"
  },
  loop: {
    eyebrow: "How it works",
    title: "Learning that keeps itself.",
    intro: "No decks to build and no buttons to rate. Reading is the practice; Errant Ant keeps the score.",
    steps: [
      { title: "Read", text: "Open your own EPUB, PDF, TXT or Markdown book, or a free one from Project Gutenberg. Turn a page and every word on it counts as met." },
      { title: "Look up", text: "Click a word, or drag over a phrase, for its Word panel: your meaning, offline dictionaries, a translation and every sentence you met it in." },
      { title: "Watch it fade", text: "Words you understand without help lose their color. The ones you still need stand out, so the next page shows you where to look." }
    ]
  },
  features: {
    eyebrow: "Features",
    title: "Built for people who read.",
    items: {
      start: {
        eyebrow: "Start page",
        title: "A desk of your own.",
        text: "The book you are reading, the words you are learning and the boards you are building, as tiles on a painted page. Pin what matters and arrange it your way.",
        alt: "The Errant Ant start page: tiles for books, words and boards over a painting"
      },
      reader: {
        eyebrow: "Reader and Word panel",
        title: "Clean pages, and a panel for every word.",
        text: "Paged reading in your choice of font, size and spacing. Click a word for how well you know it, your own meaning, dictionaries in its language and in English, and the sentences you met it in.",
        alt: "A book open in the Errant Ant reader with colored words and the Word panel beside it"
      },
      translate: {
        eyebrow: "Translate",
        title: "Translation that stays with you.",
        text: "Offline translation packs run on your computer. Connect your own AI and words are translated as they are used in the sentence. On a Mac, look up text in any app with a shortcut.",
        alt: "The Errant Ant Translate panel with a sentence and its translation"
      },
      vocabulary: {
        eyebrow: "Vocabulary and Phrases",
        title: "Everything you have met, in order.",
        text: "Every word and phrase with its counts, sorted by how well you know it, by when you added it or when you last looked it up. Bring in your own lists from text, CSV or TSV.",
        alt: "The Vocabulary page listing words with how well each is known"
      },
      map: {
        eyebrow: "Map",
        title: "Boards for the way words connect.",
        text: "Lay words, notes, pictures and pen strokes out on endless boards in layers, link related words, and share a board as a file.",
        alt: "A Map board with words linked around their roots"
      }
    },
    extras: [
      { title: "Offline dictionaries", text: "Wiktionary in each language and in English, Open English WordNet, JMdict and CC-CEDICT, downloaded when you turn them on." },
      { title: "Your own AI, if you want it", text: "Connect OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq or a local server to translate in context, generate reading at your level and hear natural voices." },
      { title: "Sync on your terms", text: "Keep your library in step across computers through a WebDAV server you choose. No account with us." },
      { title: "No account, no ads", text: "Your books and your learning stay on your computer. Nothing to sign up for, nothing tracking you." }
    ]
  },
  languages: {
    eyebrow: "Languages",
    title: "Read in {0} languages. Use it in all of them.",
    text: "Books in any of these are counted word by word, Chinese and Japanese included, and the app itself speaks each one."
  },
  getIt: {
    title: "Your next book is waiting.",
    text: "Start with the free demo, or bring your whole library."
  },
  footer: {
    tagline: "Learn languages through reading.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Privacy policy",
    contact: "Contact"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Privacy policy",
    effective: "Effective 2 December 2026",
    /** Shown on translations only. */
    englishPrevails: "This is a translation. If it differs from the English version, the English version applies.",
    promiseTitle: "We do not collect personal data.",
    promiseText: "Errant Ant needs no account and contains no analytics, advertising, tracking or crash reporting. Our only server is the free AI translation's, which receives just the words you ask it to translate and keeps nothing that identifies you.",
    sections: [
      {
        title: "Data stored on your device",
        paragraphs: [
          "Your books, reading progress, vocabulary, notes, boards and settings, including any API keys you enter, are stored on your device. They are not sent to us. Dictionary lookups and offline translations run on your device."
        ]
      },
      {
        title: "Internet features you choose to use",
        paragraphs: ["Errant Ant connects to the internet only when you use a feature that needs it:"],
        items: [
          "**Project Gutenberg** and its mirrors, when you browse its catalog or download a book.",
          "**GitHub**, when you download a dictionary or a translation pack.",
          "**Free AI translation** (Steam builds). When you translate a word or a short phrase without an AI connection of your own, the word and its two languages, never its sentence, are sent to our translation server on Cloudflare, with a ticket from Steam that shows the app came from Steam. The server checks the ticket itself, without contacting Valve, and discards it, then answers from a shared store of words and their translations or asks OpenRouter, which sends the request only to AI providers that keep no data. We store neither the ticket nor your Steam ID nor your IP address; Cloudflare sees your IP address as with any request and uses it only to limit how often one address can ask. You can turn this off in Settings → Translation.",
          "**AI services you connect.** If you add your own API key for OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq or another compatible server and use an AI feature, such as Translate with AI, Generate or natural voices, the text that feature needs (for example a word and its sentence, a passage, or your topic) is sent from your device directly to that provider, under your account and its terms. If you connect Claude Code or Codex on your computer, Errant Ant hands the request to that program, which sends it to its provider. We never receive it.",
          "**Sync.** If you add a WebDAV server, your library is copied to and from that server, which you choose and control."
        ],
        after: "These services receive what any internet request carries, such as your IP address, and handle it under their own privacy policies."
      },
      {
        title: "System lookup on macOS",
        paragraphs: [
          "If you turn on system lookup, Errant Ant reads the text you have selected, or the part of the screen you pick, only when you press its shortcut, and recognizes text with Apple's on-device Vision framework. macOS asks you for the Accessibility and Screen Recording permissions it needs. What it reads stays on your device unless you then use an AI feature as described above."
        ]
      },
      {
        title: "Purchases",
        paragraphs: [
          "Steam and the Microsoft Store handle purchases and downloads under their own privacy policies. Errant Ant receives no payment or account information from them."
        ]
      },
      {
        title: "Deleting your data",
        paragraphs: [
          "You can delete your library and learning data at any time in Settings → About → Reset all data, turn off the free AI translation in Settings → Translation, and remove API keys and sync servers in Settings. To remove everything, including downloaded dictionaries and translation packs, uninstall Errant Ant and delete its data folder. Copies on a sync server you added stay there until you delete them."
        ]
      },
      {
        title: "Changes to this policy",
        paragraphs: ["We may update this policy. Changes are posted on this page with a new effective date."]
      }
    ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[],
    contactTitle: "Contact us",
    contactText: "Questions about this policy:"
  },
  /**
   * The reading sample's meanings in this language, by the book page's language and the term (in lower case, as
   * `src/data/passages.ts` marks it).
   */
  meanings: {
    en: {
      universally: "by everyone; in every case",
      acknowledged: "accepted as true",
      possession: "the state of owning something",
      fortune: "a large amount of money",
      "in want of": "needing; without",
      neighbourhood: "the area around where you live, and the people in it",
      surrounding: "all around",
      rightful: "belonging to someone by right",
      property: "something that someone owns"
    },
    fr: {
      "évêque": "bishop",
      vieillard: "old man",
      environ: "about, around (with a number)",
      occupait: "held, occupied",
      "siège": "seat; here, a bishop's see",
      quoique: "although",
      "en aucune manière": "in no way",
      bruits: "noises; here, rumours",
      propos: "remarks, talk",
      "diocèse": "diocese"
    },
    de: {
      unruhigen: "uneasy, troubled",
      "träumen": "dreams",
      erwachte: "woke up",
      ungeheueren: "monstrous, enormous",
      ungeziefer: "vermin",
      verwandelt: "transformed",
      panzerartig: "like armour plating",
      "gewölbten": "domed, arched",
      "bogenförmigen": "arch-shaped"
    },
    ja: {
      "吾輩": "I (an old, self-important way to say it)",
      "名前": "name",
      "生れた": "was born",
      "とんと": "(with a negative) not at all",
      "見当": "an idea, a guess; 見当がつかぬ: to have no idea",
      "薄暗い": "dim, gloomy",
      "記憶": "memory; 記憶している: to remember"
    }
  } as Record<string, Record<string, string>>
};

export type Dictionary = typeof en;
export default en;
