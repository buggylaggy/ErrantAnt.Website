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
    effective: "Effective 9 December 2026",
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
          "Steam and the Microsoft Store handle purchases and downloads under their own privacy policies. Errant Ant receives no payment or account information from them. The Microsoft Store version only asks the Store whether the full version has been bought."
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
  /** Errant Tools' pages (`/tools/` and `/tools/privacy/`). Key names (F1–F4) and product names are not translated. */
  tools: {
    meta: {
      title: "Errant Tools: screenshots, text from pictures, lookup and clipboard history",
      description: "Four keys for whatever is on your screen: take and pin screenshots, read the text in pictures, look words up and keep everything you copy.",
      privacyTitle: "Privacy policy · Errant Tools",
      privacyDescription: "The privacy policy of the Errant Tools app."
    },
    nav: {
      home: "Errant Tools home",
      keys: "Keys",
      plans: "Free and Pro",
      products: "Products"
    },
    hero: {
      eyebrow: "From the makers of Errant Ant",
      tagline: "Four keys for whatever is on your screen.",
      lede: "Take and pin screenshots, read the text in pictures, look words up and keep everything you copy. On your computer, offline.",
      storeSoon: "Coming soon to the Microsoft Store",
      inErrantAnt: "Inside Errant Ant on Steam",
      platforms: "Windows on the Microsoft Store · on macOS and Linux, the tools come with Errant Ant"
    },
    keys: {
      title: "One key for each",
      text: "Press it in any app. These are the keys it starts with; change them whenever you like.",
      play: "Show {0}",
      list: [
        { key: "F1", name: "Screenshot", text: "Pick a window or a region, mark it with a pen, a box or an arrow, then copy it, save it or pin it on top of everything." },
        { key: "F2", name: "Read text", text: "Pick any part of the screen with text in it, a picture, a video, a locked document, and the words are copied, ready to paste." },
        { key: "F3", name: "Look up", text: "Select a word in any app and its meaning appears beside it, from dictionaries on your computer." },
        { key: "F4", name: "Clipboard", text: "Everything you copy, text, pictures and files, kept and searchable, one key away from being pasted again." }
      ]
    },
    /**
     * The words inside the moving previews, copied from the app's own locale file (keys in brackets), so a page shows the
     * sentence the app's preview shows in that language: a sentence in another language, its word's meaning in this one.
     */
    preview: {
      before: "Le ", // UI.Tools.PreviewBefore
      word: "papillon", // UI.Tools.PreviewWord
      after: " se pose sur la fleur.", // UI.Tools.PreviewAfter
      meaning: "butterfly", // UI.Tools.PreviewWordMeaning
      meaningLabel: "Meaning", // UI.WordPanel.ExplainMeaning
      auto: "Auto", // UI.Translate.Auto
      language: "English", // the page language's own name, as the panel's target list shows it
      copied: "Text copied", // UI.Clipboard.CopiedTextKind
      manager: "Clipboard manager", // UI.Clipboard.Manager
      search: "Search copies", // UI.Clipboard.Search
      secondsAgo: "{0} s ago", // UI.Clipboard.SecondsAgo
      minutesAgo: "{0} min ago", // UI.Clipboard.MinutesAgo
      text: "Text", // UI.Clipboard.KindText
      images: "Images", // UI.Clipboard.KindImages
      files: "Files" // UI.Clipboard.KindFiles
    },
    /** The "See it in use" row: each tool's real screenshot over a French reading page, in the keys' order (F1–F4). */
    shots: {
      title: "See it in use",
      alt: [
        "A region of a French page, marked with a box, an arrow, a smiley and a note",
        "A paragraph of a French page picked, its text copied",
        "The meaning, form and examples of the selected French word “explique”",
        "The clipboard manager over a French page, with copied text, screenshots and a file"
      ]
    },
    plans: {
      title: "Free, and Pro when you want more",
      free: "Free",
      freeNote: "No account, no network",
      freeItems: [
        "Screenshots to copy, save and pin, up to 3 pins at once",
        "A pen, a box and an arrow in one color",
        "Lookup in offline dictionaries",
        "The last 20 copies: text, pictures and files, with search"
      ],
      pro: "Pro",
      proNote: "One purchase, yours to keep",
      proItems: [
        "Every drawing tool, color, width and text; unlimited pins",
        "Read text in pictures (F2, and in screenshots)",
        "Translation packs for whole sentences, offline",
        "Clipboard pins, notes and a longer history",
        "Translucent windows and color schemes"
      ],
      unlock: "Unlock Pro in the app, through the Microsoft Store."
    },
    ant: {
      text: "Learning a language? **Errant Ant** has every tool built in, plus a reader that remembers the words you know.",
      link: "Meet Errant Ant"
    },
    footer: {
      tagline: "Four keys for whatever is on your screen.",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "Privacy policy",
      effective: "Effective 7 December 2026",
      promiseTitle: "We do not collect personal data.",
      promiseText: "Errant Tools needs no account and contains no analytics, advertising, tracking, crash reporting or AI. Your screenshots, the text it reads, your lookups and your clipboard history stay on your device.",
      sections: [
        {
          title: "Data stored on your device",
          paragraphs: [
            "Your clipboard history (the text, pictures and files you copy), its notes, your lookup history and your settings are stored in Errant Tools' own data folder on your device, apart from Errant Ant's data. Screenshots you save go to your Pictures folder (on macOS, where the system saves its own screenshots), and pinned screenshots stay only on your screen until you close them. None of this is sent to us."
          ]
        },
        {
          title: "Reading the screen and the clipboard",
          paragraphs: [
            "Errant Tools looks at the screen only when you press its screenshot or text-reading key, and reads the text you have selected only when you press its lookup key. Text in pictures is recognized on your device by the models that come with the app. While the clipboard manager is on, it keeps what you copy; you can clear the history at any time or have it cleared on a schedule. On macOS, the system asks you for the Accessibility and Screen Recording permissions these need."
          ]
        },
        {
          title: "Internet",
          paragraphs: [
            "Errant Tools connects to the internet only to download the dictionaries and translation packs you choose, from **GitHub**, which receives what any internet request carries, such as your IP address, and handles it under its own privacy policy. Lookups and translations then run on your device."
          ]
        },
        {
          title: "Purchases",
          paragraphs: [
            "The Microsoft Store handles downloads and the Pro purchase under its own privacy policy. Errant Tools only asks the Store whether Pro is unlocked, and receives no payment or account information."
          ]
        },
        {
          title: "Deleting your data",
          paragraphs: [
            "You can clear the clipboard history in the app at any time. To remove everything, including downloaded dictionaries and translation packs, uninstall Errant Tools and delete its data folder."
          ]
        },
        {
          title: "Changes to this policy",
          paragraphs: ["We may update this policy. Changes are posted on this page with a new effective date."]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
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
