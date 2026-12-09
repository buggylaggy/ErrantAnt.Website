import type { Dictionary } from "./en";

const nb: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: lær språk ved å lese",
    homeDescription: "En leseapp for språkelever som teller hvert ord du møter, og tar vare på setningene du møtte det i.",
    privacyTitle: "Personvernerklæring · Errant Ant",
    privacyDescription: "Personvernerklæringen for appen Errant Ant.",
    socialAlt: "Errant Ant: Lær språk ved å lese, over et maleri av en åpen bok på en pult i et bibliotek"
  },
  nav: {
    home: "Errant Ant – forside",
    tryPage: "Prøv en side",
    features: "Funksjoner",
    languages: "Språk",
    privacy: "Personvern",
    getOnSteam: "Skaff den på Steam",
    language: "Språk"
  },
  store: {
    getItOn: "Skaff den på",
    demo: "Prøv gratisdemoen",
    microsoftAlt: "Hent den fra Microsoft",
    platforms: "Windows, macOS og Linux på Steam · Windows i Microsoft Store"
  },
  hero: {
    eyebrow: "En leseapp for språkelever",
    tagline: "Lær språk ved å lese.",
    lede: "Les dine egne bøker på språket du lærer. Errant Ant teller hvert ord du møter og hvert ord du slår opp, og farger hvert av dem etter hvor godt du egentlig kan det. Ingen flashkort, ingen vurderinger å holde styr på."
  },
  try: {
    eyebrow: "Prøv en side",
    title: "Se hva du kan, mens du leser.",
    intro: "Ord du fortsatt trenger, skiller seg ut; de du kan, blekner bort. Klikk på et farget ord for å åpne ordpanelet for det, og fortell det så hvordan det gikk.",
    tabsLabel: "Bokens språk",
    countedAs: "telt som {0}",
    howDidYouDo: "Hvordan gikk det?"
  },
  app: {
    knownOf: "kjent · {0} av {1}",
    meaning: "Betydning",
    metIn: "Møtt i",
    didNotKnowIt: "Kjente det ikke",
    knewIt: "Kjente det",
    mastered: "Mestret"
  },
  loop: {
    eyebrow: "Slik fungerer det",
    title: "Læring som holder orden på seg selv.",
    intro: "Ingen kortstokker å bygge og ingen knapper å gi karakter med. Lesingen er øvelsen; Errant Ant fører regnskapet.",
    steps: [
      { title: "Les", text: "Åpne din egen EPUB-, PDF-, TXT- eller Markdown-bok, eller en gratis bok fra Prosjekt Gutenberg. Bla om, og hvert ord på siden teller som møtt." },
      { title: "Slå opp", text: "Klikk på et ord, eller dra over en frase, for å åpne ordpanelet: din betydning, frakoblede ordbøker, en oversettelse og hver setning du har møtt det i." },
      { title: "Se det blekne", text: "Ord du forstår uten hjelp, mister fargen. De du fortsatt trenger, skiller seg ut, så neste side viser deg hvor du skal se." }
    ]
  },
  features: {
    eyebrow: "Funksjoner",
    title: "Laget for folk som leser.",
    items: {
      start: {
        eyebrow: "Startside",
        title: "Ditt eget skrivebord.",
        text: "Boken du leser, ordene du lærer, og tavlene du bygger, som fliser på en malt side. Fest det som betyr noe, og ordne det slik du vil.",
        alt: "Startsiden i Errant Ant: fliser for bøker, ord og tavler over et maleri"
      },
      reader: {
        eyebrow: "Leser og ordpanel",
        title: "Rene sider og et panel for hvert ord.",
        text: "Sidevis lesing med skrift, størrelse og avstand du velger selv. Klikk på et ord for å se hvor godt du kan det, din egen betydning, ordbøker på ordets språk og på engelsk, og setningene du har møtt det i.",
        alt: "En bok åpen i Errant Ants leser med fargede ord og ordpanelet ved siden av"
      },
      translate: {
        eyebrow: "Oversett",
        title: "Oversettelse som blir hos deg.",
        text: "Frakoblede oversettelsespakker kjører på datamaskinen din. Koble til din egen KI, så blir ordene oversatt slik de brukes i setningen. På en Mac kan du slå opp tekst i hvilken som helst app med en snarvei.",
        alt: "Errant Ants Oversett-panel med en setning og oversettelsen av den"
      },
      vocabulary: {
        eyebrow: "Ordforråd og Fraser",
        title: "Alt du har møtt, i rekkefølge.",
        text: "Hvert ord og hver frase med tellingene sine, sortert etter hvor godt du kan dem, når du la dem til, eller når du sist slo dem opp. Hent inn dine egne lister fra tekst, CSV eller TSV.",
        alt: "Ordforråd-siden med ord og hvor godt hvert av dem er kjent"
      },
      map: {
        eyebrow: "Kart",
        title: "Tavler for hvordan ord henger sammen.",
        text: "Legg ut ord, notater, bilder og pennestrøk på uendelige tavler i lag, koble sammen beslektede ord og del en tavle som en fil.",
        alt: "En tavle i Kart med ord koblet sammen rundt røttene sine"
      }
    },
    extras: [
      { title: "Frakoblede ordbøker", text: "Wiktionary på hvert språk og på engelsk, Open English WordNet, JMdict og CC-CEDICT, lastet ned når du slår dem på." },
      { title: "Din egen KI, hvis du vil", text: "Koble til OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq eller en lokal server for å oversette i sammenhengen, generere lesestoff på ditt nivå og høre naturlige stemmer." },
      { title: "Synkronisering på dine premisser", text: "Hold biblioteket ditt i takt mellom datamaskiner via en WebDAV-server du velger selv. Ingen konto hos oss." },
      { title: "Ingen konto, ingen reklame", text: "Bøkene dine og læringen din blir på datamaskinen din. Ingenting å registrere seg for, ingenting som sporer deg." }
    ]
  },
  languages: {
    eyebrow: "Språk",
    title: "Les på {0} språk. Bruk den på alle.",
    text: "Bøker på alle disse språkene blir telt ord for ord, også kinesisk og japansk, og selve appen snakker hvert av dem."
  },
  getIt: {
    title: "Den neste boken din venter.",
    text: "Begynn med gratisdemoen, eller ta med hele biblioteket ditt."
  },
  footer: {
    tagline: "Lær språk ved å lese.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Personvernerklæring",
    contact: "Kontakt"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Personvernerklæring",
    effective: "Gjelder fra 9. desember 2026",
    englishPrevails: "Dette er en oversettelse. Hvis den avviker fra den engelske versjonen, gjelder den engelske versjonen.",
    promiseTitle: "Vi samler ikke inn personopplysninger.",
    promiseText: "Errant Ant krever ingen konto og inneholder ingen analyse, reklame, sporing eller krasjrapportering. Vår eneste server er serveren for den gratis KI-oversettelsen, som bare mottar ordene du ber den oversette, og ikke tar vare på noe som identifiserer deg.",
    sections: [
      {
        title: "Data som lagres på enheten din",
        paragraphs: [
          "Bøkene dine, lesefremdriften, ordforrådet, notatene, tavlene og innstillingene dine, inkludert eventuelle API-nøkler du legger inn, lagres på enheten din. De sendes ikke til oss. Ordbokoppslag og frakoblede oversettelser kjører på enheten din."
        ]
      },
      {
        title: "Internettfunksjoner du velger å bruke",
        paragraphs: ["Errant Ant kobler seg til internett bare når du bruker en funksjon som trenger det:"],
        items: [
          "**Prosjekt Gutenberg** og speilene derfra, når du blar i katalogen eller laster ned en bok.",
          "**GitHub**, når du laster ned en ordbok eller en oversettelsespakke.",
          "**Gratis KI-oversettelse** (Steam-utgaver). Når du oversetter et ord eller et kort uttrykk uten en egen KI-tilkobling, sendes ordet og de to språkene, aldri setningen det står i, til oversettelsesserveren vår hos Cloudflare, sammen med en billett fra Steam som viser at appen kommer fra Steam. Serveren kontrollerer billetten selv, uten å kontakte Valve, og forkaster den, og svarer deretter fra et delt lager av ord og oversettelsene deres eller spør OpenRouter, som bare sender forespørselen til KI-leverandører som ikke tar vare på data. Vi lagrer verken billetten, Steam-ID-en din eller IP-adressen din; Cloudflare ser IP-adressen din som ved enhver forespørsel og bruker den bare til å begrense hvor ofte én adresse kan spørre. Du kan slå den av under Innstillinger → Oversettelse.",
          "**KI-tjenester du kobler til.** Hvis du legger til din egen API-nøkkel for OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq eller en annen kompatibel server og bruker en KI-funksjon, for eksempel Oversett med KI, Generer eller naturlige stemmer, sendes teksten funksjonen trenger (for eksempel et ord og setningen det står i, et avsnitt eller emnet ditt) direkte fra enheten din til den leverandøren, under kontoen din og på leverandørens vilkår. Hvis du kobler til Claude Code eller Codex på datamaskinen din, gir Errant Ant forespørselen videre til det programmet, som sender den til sin leverandør. Vi mottar den aldri.",
          "**Synkronisering.** Hvis du legger til en WebDAV-server, kopieres biblioteket ditt til og fra den serveren, som du velger og kontrollerer."
        ],
        after: "Disse tjenestene mottar det enhver internettforespørsel inneholder, for eksempel IP-adressen din, og behandler det etter sine egne personvernerklæringer."
      },
      {
        title: "Systemoppslag på macOS",
        paragraphs: [
          "Hvis du slår på systemoppslag, leser Errant Ant teksten du har markert, eller den delen av skjermen du velger, bare når du trykker på snarveien for det, og gjenkjenner tekst med Apples Vision-rammeverk på enheten. macOS ber deg om tillatelsene Tilgjengelighet og Skjermopptak som funksjonen trenger. Det som leses, blir på enheten din med mindre du deretter bruker en KI-funksjon som beskrevet ovenfor."
        ]
      },
      {
        title: "Kjøp",
        paragraphs: [
          "Steam og Microsoft Store håndterer kjøp og nedlastinger etter sine egne personvernerklæringer. Errant Ant mottar ingen betalings- eller kontoopplysninger fra dem. Versjonen fra Microsoft Store spør bare butikken om fullversjonen er kjøpt."
        ]
      },
      {
        title: "Slette dataene dine",
        paragraphs: [
          "Du kan når som helst slette biblioteket og læringsdataene dine under Innstillinger → Om → Tilbakestill alle data, slå av den gratis KI-oversettelsen under Innstillinger → Oversettelse, og fjerne API-nøkler og synkroniseringsservere under Innstillinger. For å fjerne alt, inkludert nedlastede ordbøker og oversettelsespakker, avinstallerer du Errant Ant og sletter datamappen. Kopier på en synkroniseringsserver du har lagt til, blir liggende der til du sletter dem."
        ]
      },
      {
        title: "Endringer i denne erklæringen",
        paragraphs: ["Vi kan oppdatere denne erklæringen. Endringer publiseres på denne siden med en ny ikrafttredelsesdato."]
      }
    ],
    contactTitle: "Kontakt oss",
    contactText: "Spørsmål om denne erklæringen:"
  },
  tools: {
    meta: {
      title: "Errant Tools: skjermbilder, tekst fra bilder, oppslag og utklippshistorikk",
      description: "Fire taster for alt på skjermen din: ta og fest skjermbilder, les teksten i bilder, slå opp ord og ta vare på alt du kopierer.",
      privacyTitle: "Personvernerklæring · Errant Tools",
      privacyDescription: "Personvernerklæringen for appen Errant Tools."
    },
    nav: {
      home: "Errant Tools – forside",
      keys: "Taster",
      plans: "Gratis og Pro",
      products: "Produkter"
    },
    hero: {
      eyebrow: "Fra de som lager Errant Ant",
      tagline: "Fire taster for alt på skjermen din.",
      lede: "Ta og fest skjermbilder, les teksten i bilder, slå opp ord og ta vare på alt du kopierer. På datamaskinen din, uten nett.",
      storeSoon: "Kommer snart i Microsoft Store",
      inErrantAnt: "Innebygd i Errant Ant på Steam",
      platforms: "Windows i Microsoft Store · på macOS og Linux følger verktøyene med Errant Ant"
    },
    keys: {
      title: "Én tast for hvert",
      text: "Trykk på den i hvilken som helst app. Dette er tastene den starter med; endre dem når du vil.",
      play: "Vis {0}",
      list: [
        { key: "F1", name: "Skjermbilde", text: "Velg et vindu eller et område, merk det med en penn, en boks eller en pil, og kopier det, lagre det eller fest det over alt annet." },
        { key: "F2", name: "Les tekst", text: "Velg en hvilken som helst del av skjermen med tekst i, et bilde, en video, et låst dokument, og ordene kopieres, klare til å limes inn." },
        { key: "F3", name: "Slå opp", text: "Marker et ord i hvilken som helst app, og betydningen vises ved siden av, fra ordbøker på datamaskinen din." },
        { key: "F4", name: "Utklippstavle", text: "Alt du kopierer, tekst, bilder og filer, tatt vare på og søkbart, én tast unna å bli limt inn igjen." }
      ]
    },
    preview: {
      before: "Le ",
      word: "papillon",
      after: " se pose sur la fleur.",
      meaning: "sommerfugl",
      meaningLabel: "Betydning",
      auto: "Auto",
      language: "Norsk bokmål",
      copied: "Tekst kopiert",
      manager: "Utklippstavlebehandler",
      search: "Søk i kopier",
      secondsAgo: "for {0} s siden",
      minutesAgo: "for {0} min siden",
      text: "Tekst",
      images: "Bilder",
      files: "Filer"
    },
    shots: {
      title: "I bruk",
      alt: [
        "Et utsnitt av en fransk side markert med en ramme, en pil, et smilefjes og et notat",
        "Et avsnitt av en fransk side valgt, teksten kopiert",
        "Betydning, form og eksempler for det valgte franske ordet «explique»",
        "Utklippstavlebehandleren over en fransk side med kopiert tekst, skjermbilder og en fil"
      ]
    },
    plans: {
      title: "Gratis, og Pro når du vil ha mer",
      free: "Gratis",
      freeNote: "Ingen konto, ikke noe nett",
      freeItems: [
        "Skjermbilder du kan kopiere, lagre og feste, opptil 3 festede om gangen",
        "En penn, en boks og en pil i én farge",
        "Oppslag i ordbøker uten nett",
        "De siste 20 kopiene: tekst, bilder og filer, med søk"
      ],
      pro: "Pro",
      proNote: "Ett kjøp som er ditt for alltid",
      proItems: [
        "Alle tegneverktøy, farger, strekbredder og tekst; ubegrenset antall festede",
        "Les tekst i bilder (F2, og i skjermbilder)",
        "Oversettelsespakker for hele setninger, uten nett",
        "Festing, notater og lengre historikk på utklippstavlen",
        "Gjennomskinnelige vinduer og fargetemaer"
      ],
      unlock: "Lås opp Pro i appen via Microsoft Store."
    },
    ant: {
      text: "Lærer du et språk? **Errant Ant** har alle verktøyene innebygd, pluss en leser som husker ordene du kan.",
      link: "Bli kjent med Errant Ant"
    },
    footer: {
      tagline: "Fire taster for alt på skjermen din.",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "Personvernerklæring",
      effective: "Gjelder fra 7. desember 2026",
      promiseTitle: "Vi samler ikke inn personopplysninger.",
      promiseText: "Errant Tools krever ingen konto og inneholder ingen analyse, reklame, sporing, krasjrapportering eller KI. Skjermbildene dine, teksten appen leser, oppslagene dine og utklippshistorikken din blir på enheten din.",
      sections: [
        {
          title: "Data som lagres på enheten din",
          paragraphs: [
            "Utklippshistorikken din (teksten, bildene og filene du kopierer), notatene til den, oppslagshistorikken din og innstillingene dine lagres i Errant Tools' egen datamappe på enheten din, atskilt fra dataene til Errant Ant. Skjermbilder du lagrer, havner i Bilder-mappen din (på macOS der systemet lagrer sine egne skjermbilder), og festede skjermbilder blir bare på skjermen til du lukker dem. Ingenting av dette sendes til oss."
          ]
        },
        {
          title: "Lesing av skjermen og utklippstavlen",
          paragraphs: [
            "Errant Tools ser bare på skjermen når du trykker på tasten for skjermbilde eller tekstlesing, og leser bare teksten du har markert når du trykker på oppslagstasten. Tekst i bilder gjenkjennes på enheten din av modellene som følger med appen. Mens utklippstavlebehandleren er på, tar den vare på det du kopierer; du kan når som helst tømme historikken eller få den tømt etter en tidsplan. På macOS ber systemet deg om tillatelsene Tilgjengelighet og Skjermopptak som funksjonene trenger."
          ]
        },
        {
          title: "Internett",
          paragraphs: [
            "Errant Tools kobler seg til internett bare for å laste ned ordbøkene og oversettelsespakkene du velger, fra **GitHub**, som mottar det enhver internettforespørsel inneholder, for eksempel IP-adressen din, og behandler det etter sin egen personvernerklæring. Oppslag og oversettelser kjører deretter på enheten din."
          ]
        },
        {
          title: "Kjøp",
          paragraphs: [
            "Microsoft Store håndterer nedlastinger og kjøpet av Pro etter sin egen personvernerklæring. Errant Tools spør bare Store om Pro er låst opp, og mottar ingen betalings- eller kontoopplysninger."
          ]
        },
        {
          title: "Slette dataene dine",
          paragraphs: [
            "Du kan når som helst tømme utklippshistorikken i appen. For å fjerne alt, inkludert nedlastede ordbøker og oversettelsespakker, avinstallerer du Errant Tools og sletter datamappen."
          ]
        },
        {
          title: "Endringer i denne erklæringen",
          paragraphs: ["Vi kan oppdatere denne erklæringen. Endringer publiseres på denne siden med en ny ikrafttredelsesdato."]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
  },
  meanings: {
    en: {
      universally: "av alle; i alle tilfeller",
      acknowledged: "anerkjent som sant",
      possession: "besittelse; det å eie noe",
      fortune: "en formue; mye penger",
      "in want of": "som mangler; uten",
      neighbourhood: "nabolaget og folkene som bor der",
      surrounding: "omkringliggende",
      rightful: "som med rette tilhører noen",
      property: "eiendom; noe noen eier"
    },
    fr: {
      "évêque": "biskop",
      vieillard: "gammel mann",
      environ: "omtrent, rundt (med et tall)",
      occupait: "innehadde, hadde (et embete)",
      "siège": "sete; her et bispesete",
      quoique: "selv om",
      "en aucune manière": "på ingen måte",
      bruits: "lyder; her rykter",
      propos: "ytringer, prat",
      "diocèse": "bispedømme"
    },
    de: {
      unruhigen: "urolige",
      "träumen": "drømmer",
      erwachte: "våknet",
      ungeheueren: "uhyre, enorm",
      ungeziefer: "utøy",
      verwandelt: "forvandlet",
      panzerartig: "som en panserplate",
      "gewölbten": "hvelvet, buet",
      "bogenförmigen": "bueformet"
    },
    ja: {
      "吾輩": "jeg (en gammeldags, selvhøytidelig måte å si det på)",
      "名前": "navn",
      "生れた": "ble født",
      "とんと": "(med nektelse) slett ikke",
      "見当": "en idé, en gjetning; 見当がつかぬ: ikke ha noen anelse",
      "薄暗い": "halvmørk, dyster",
      "記憶": "hukommelse; 記憶している: huske"
    }
  }
};

export default nb;
