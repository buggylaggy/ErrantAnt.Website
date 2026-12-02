import type { Dictionary } from "./en";

const sv: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: lär dig språk genom att läsa",
    homeDescription: "En läsapp för språkinlärare som räknar varje ord du möter och sparar meningarna du mötte det i.",
    privacyTitle: "Integritetspolicy · Errant Ant",
    privacyDescription: "Integritetspolicyn för appen Errant Ant.",
    socialAlt: "Errant Ant: Lär dig språk genom att läsa, över en målning av en uppslagen bok på ett skrivbord i ett bibliotek"
  },
  nav: {
    home: "Errant Ant – startsida",
    tryPage: "Prova en sida",
    features: "Funktioner",
    languages: "Språk",
    privacy: "Integritet",
    getOnSteam: "Skaffa den på Steam",
    language: "Språk"
  },
  store: {
    getItOn: "Skaffa den på",
    demo: "Prova gratisdemon",
    microsoftAlt: "Hämta från Microsoft",
    platforms: "Windows, macOS och Linux på Steam · Windows i Microsoft Store"
  },
  hero: {
    eyebrow: "En läsapp för språkinlärare",
    tagline: "Lär dig språk genom att läsa.",
    lede: "Läs dina egna böcker på språket du lär dig. Errant Ant räknar varje ord du möter och varje ord du slår upp, och färgar vart och ett efter hur väl du verkligen kan det. Inga flashcards, inga betyg att hålla koll på."
  },
  try: {
    eyebrow: "Prova en sida",
    title: "Se vad du kan medan du läser.",
    intro: "Ord du fortfarande behöver sticker ut; de du kan bleknar bort. Klicka på ett färgat ord för att öppna dess ordpanel och berätta sedan hur det gick.",
    tabsLabel: "Bokens språk",
    countedAs: "räknat som {0}",
    howDidYouDo: "Hur gick det?"
  },
  app: {
    knownOf: "kända · {0} av {1}",
    meaning: "Betydelse",
    metIn: "Mött i",
    didNotKnowIt: "Kunde det inte",
    knewIt: "Kunde det",
    mastered: "Behärskat"
  },
  loop: {
    eyebrow: "Så fungerar det",
    title: "Inlärning som sköter sig själv.",
    intro: "Inga kortlekar att bygga och inga knappar att betygsätta med. Läsningen är övningen; Errant Ant för protokollet.",
    steps: [
      { title: "Läs", text: "Öppna din egen EPUB-, PDF-, TXT- eller Markdown-bok, eller en gratis bok från Projekt Gutenberg. Vänd blad så räknas varje ord på sidan som mött." },
      { title: "Slå upp", text: "Klicka på ett ord, eller dra över en fras, för att öppna dess ordpanel: din betydelse, offlineordböcker, en översättning och varje mening du har mött det i." },
      { title: "Se det blekna", text: "Ord du förstår utan hjälp tappar sin färg. De du fortfarande behöver sticker ut, så nästa sida visar dig var du ska titta." }
    ]
  },
  features: {
    eyebrow: "Funktioner",
    title: "Gjord för människor som läser.",
    items: {
      start: {
        eyebrow: "Startsida",
        title: "Ett eget skrivbord.",
        text: "Boken du läser, orden du lär dig och tavlorna du bygger, som brickor på en målad sida. Fäst det som är viktigt och ordna det på ditt sätt.",
        alt: "Startsidan i Errant Ant: brickor för böcker, ord och tavlor över en målning"
      },
      reader: {
        eyebrow: "Läsare och ordpanel",
        title: "Rena sidor och en panel för varje ord.",
        text: "Sidvis läsning med typsnitt, storlek och avstånd som du väljer. Klicka på ett ord för att se hur väl du kan det, din egen betydelse, ordböcker på ordets språk och på engelska, och meningarna du har mött det i.",
        alt: "En bok öppen i Errant Ants läsare med färgade ord och ordpanelen bredvid"
      },
      translate: {
        eyebrow: "Översätt",
        title: "Översättning som stannar hos dig.",
        text: "Offlinepaket för översättning körs på din dator. Anslut din egen AI så översätts orden så som de används i meningen. På en Mac kan du slå upp text i vilken app som helst med ett kortkommando.",
        alt: "Errant Ants Översätt-panel med en mening och dess översättning"
      },
      vocabulary: {
        eyebrow: "Ordförråd och Fraser",
        title: "Allt du har mött, i ordning.",
        text: "Varje ord och fras med sina siffror, sorterade efter hur väl du kan dem, när du lade till dem eller när du senast slog upp dem. Ta in dina egna listor från text, CSV eller TSV.",
        alt: "Sidan Ordförråd med ord och hur väl vart och ett är känt"
      },
      map: {
        eyebrow: "Karta",
        title: "Tavlor för hur ord hänger ihop.",
        text: "Lägg ut ord, anteckningar, bilder och pennstreck på oändliga tavlor i lager, länka besläktade ord och dela en tavla som en fil.",
        alt: "En tavla i Karta med ord länkade kring sina rötter"
      }
    },
    extras: [
      { title: "Offlineordböcker", text: "Wiktionary på varje språk och på engelska, Open English WordNet, JMdict och CC-CEDICT, nedladdade när du slår på dem." },
      { title: "Din egen AI, om du vill", text: "Anslut OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq eller en lokal server för att översätta i sammanhanget, generera läsning på din nivå och höra naturliga röster." },
      { title: "Synkronisering på dina villkor", text: "Håll ditt bibliotek i takt mellan datorer via en WebDAV-server som du väljer. Inget konto hos oss." },
      { title: "Inget konto, ingen reklam", text: "Dina böcker och din inlärning stannar på din dator. Inget att registrera sig för, inget som spårar dig." }
    ]
  },
  languages: {
    eyebrow: "Språk",
    title: "Läs på {0} språk. Använd den på alla.",
    text: "Böcker på vart och ett av dessa språk räknas ord för ord, kinesiska och japanska inräknade, och själva appen talar vart och ett av dem."
  },
  getIt: {
    title: "Din nästa bok väntar.",
    text: "Börja med gratisdemon, eller ta med hela ditt bibliotek."
  },
  footer: {
    tagline: "Lär dig språk genom att läsa.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Integritetspolicy",
    contact: "Kontakt"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Integritetspolicy",
    effective: "Gäller från och med den 2 december 2026",
    englishPrevails: "Detta är en översättning. Om den skiljer sig från den engelska versionen gäller den engelska versionen.",
    promiseTitle: "Vi samlar inte in personuppgifter.",
    promiseText: "Errant Ant kräver inget konto och innehåller ingen analys, reklam, spårning eller kraschrapportering. Vår enda server är servern för den gratis AI-översättningen, som bara tar emot de ord du ber den översätta och inte behåller något som identifierar dig.",
    sections: [
      {
        title: "Data som lagras på din enhet",
        paragraphs: [
          "Dina böcker, ditt läsförlopp, ditt ordförråd, dina anteckningar, tavlor och inställningar, inklusive eventuella API-nycklar du anger, lagras på din enhet. De skickas inte till oss. Ordboksuppslag och offlineöversättningar körs på din enhet."
        ]
      },
      {
        title: "Internetfunktioner som du väljer att använda",
        paragraphs: ["Errant Ant ansluter till internet bara när du använder en funktion som kräver det:"],
        items: [
          "**Projekt Gutenberg** och dess speglar, när du bläddrar i dess katalog eller laddar ned en bok.",
          "**GitHub**, när du laddar ned en ordbok eller ett översättningspaket.",
          "**Gratis AI-översättning** (Steam-versioner). När du översätter ett ord eller en kort fras utan en egen AI-anslutning skickas ordet och dess två språk, aldrig dess mening, till vår översättningsserver hos Cloudflare, tillsammans med en biljett från Steam som visar att appen kommer från Steam. Servern kontrollerar biljetten själv, utan att kontakta Valve, och kasserar den och svarar sedan från ett delat lager av ord och deras översättningar eller frågar OpenRouter, som bara skickar begäran till AI-leverantörer som inte behåller några data. Vi lagrar varken biljetten, ditt Steam-ID eller din IP-adress; Cloudflare ser din IP-adress som vid varje begäran och använder den bara för att begränsa hur ofta en adress kan fråga. Du kan stänga av den under Inställningar → Översättning.",
          "**AI-tjänster som du ansluter.** Om du lägger till din egen API-nyckel för OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq eller en annan kompatibel server och använder en AI-funktion, till exempel Översätt med AI, Generera eller naturliga röster, skickas den text som funktionen behöver (till exempel ett ord och dess mening, ett textavsnitt eller ditt ämne) direkt från din enhet till den leverantören, under ditt konto och enligt dess villkor. Om du ansluter Claude Code eller Codex på din dator lämnar Errant Ant över begäran till det programmet, som skickar den till sin leverantör. Vi tar aldrig emot den.",
          "**Synkronisering.** Om du lägger till en WebDAV-server kopieras ditt bibliotek till och från den servern, som du väljer och kontrollerar."
        ],
        after: "Dessa tjänster tar emot det som varje internetbegäran för med sig, till exempel din IP-adress, och hanterar det enligt sina egna integritetspolicyer."
      },
      {
        title: "Systemuppslag på macOS",
        paragraphs: [
          "Om du slår på systemuppslag läser Errant Ant texten du har markerat, eller den del av skärmen du väljer, bara när du trycker på dess kortkommando, och känner igen text med Apples Vision-ramverk på enheten. macOS ber dig om behörigheterna Hjälpmedel och Skärminspelning som funktionen behöver. Det som läses stannar på din enhet om du inte sedan använder en AI-funktion enligt beskrivningen ovan."
        ]
      },
      {
        title: "Köp",
        paragraphs: [
          "Steam och Microsoft Store hanterar köp och nedladdningar enligt sina egna integritetspolicyer. Errant Ant får inga betalnings- eller kontouppgifter från dem."
        ]
      },
      {
        title: "Radera dina data",
        paragraphs: [
          "Du kan när som helst radera ditt bibliotek och dina inlärningsdata under Inställningar → Om → Återställ alla data, stänga av den gratis AI-översättningen under Inställningar → Översättning, och ta bort API-nycklar och synkroniseringsservrar under Inställningar. För att ta bort allt, inklusive nedladdade ordböcker och översättningspaket, avinstallerar du Errant Ant och raderar dess datamapp. Kopior på en synkroniseringsserver som du har lagt till finns kvar där tills du raderar dem."
        ]
      },
      {
        title: "Ändringar i denna policy",
        paragraphs: ["Vi kan komma att uppdatera denna policy. Ändringar publiceras på denna sida med ett nytt datum för ikraftträdande."]
      }
    ],
    contactTitle: "Kontakta oss",
    contactText: "Frågor om denna policy:"
  },
  meanings: {
    en: {
      universally: "av alla; i alla fall",
      acknowledged: "erkänd som sann",
      possession: "besittning; det att äga något",
      fortune: "en förmögenhet; mycket pengar",
      "in want of": "i behov av; utan",
      neighbourhood: "grannskapet och människorna som bor där",
      surrounding: "omgivande, runtomkring",
      rightful: "som med rätta tillhör någon",
      property: "egendom; något som någon äger"
    },
    fr: {
      "évêque": "biskop",
      vieillard: "gammal man",
      environ: "ungefär, omkring (med ett tal)",
      occupait: "innehade, hade (ett ämbete)",
      "siège": "säte; här ett biskopssäte",
      quoique: "fastän",
      "en aucune manière": "på intet sätt",
      bruits: "ljud; här rykten",
      propos: "yttranden, prat",
      "diocèse": "stift"
    },
    de: {
      unruhigen: "oroliga",
      "träumen": "drömmar",
      erwachte: "vaknade",
      ungeheueren: "väldig, enorm",
      ungeziefer: "ohyra",
      verwandelt: "förvandlad",
      panzerartig: "som ett pansar",
      "gewölbten": "välvd, kupig",
      "bogenförmigen": "bågformad"
    },
    ja: {
      "吾輩": "jag (ett gammaldags, högtravande sätt att säga det)",
      "名前": "namn",
      "生れた": "föddes",
      "とんと": "(med negation) inte alls",
      "見当": "en aning, en gissning; 見当がつかぬ: inte ha någon aning",
      "薄暗い": "skum, dunkel",
      "記憶": "minne; 記憶している: minnas"
    }
  }
};

export default sv;
