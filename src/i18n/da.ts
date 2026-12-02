import type { Dictionary } from "./en";

const da: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: lær sprog ved at læse",
    homeDescription: "En læseapp for sprogelever, der tæller hvert ord, du møder, og gemmer de sætninger, du mødte det i.",
    privacyTitle: "Privatlivspolitik · Errant Ant",
    privacyDescription: "Privatlivspolitikken for appen Errant Ant.",
    socialAlt: "Errant Ant: Lær sprog ved at læse, over et maleri af en åben bog på et skrivebord i et bibliotek"
  },
  nav: {
    home: "Errant Ant – forside",
    tryPage: "Prøv en side",
    features: "Funktioner",
    languages: "Sprog",
    privacy: "Privatliv",
    getOnSteam: "Hent det på Steam",
    language: "Sprog"
  },
  store: {
    getItOn: "Hent det på",
    demo: "Prøv den gratis demo",
    microsoftAlt: "Hent det fra Microsoft",
    platforms: "Windows, macOS og Linux på Steam · Windows i Microsoft Store"
  },
  hero: {
    eyebrow: "En læseapp for sprogelever",
    tagline: "Lær sprog ved at læse.",
    lede: "Læs dine egne bøger på det sprog, du lærer. Errant Ant tæller hvert ord, du møder, og hvert ord, du slår op, og farver hvert enkelt efter, hvor godt du virkelig kender det. Ingen flashcards, ingen vurderinger at holde styr på."
  },
  try: {
    eyebrow: "Prøv en side",
    title: "Se, hvad du kan, mens du læser.",
    intro: "Ord, du stadig mangler, træder frem; dem, du kender, falmer bort. Klik på et farvet ord for at åbne dets ordpanel, og fortæl det så, hvordan det gik.",
    tabsLabel: "Bogens sprog",
    countedAs: "talt som {0}",
    howDidYouDo: "Hvordan gik det?"
  },
  app: {
    knownOf: "kendt · {0} af {1}",
    meaning: "Betydning",
    metIn: "Mødt i",
    didNotKnowIt: "Kendte det ikke",
    knewIt: "Kendte det",
    mastered: "Mestret"
  },
  loop: {
    eyebrow: "Sådan virker det",
    title: "Læring, der passer sig selv.",
    intro: "Ingen kortbunker at bygge og ingen knapper at give karakter med. Læsningen er øvelsen; Errant Ant holder regnskabet.",
    steps: [
      { title: "Læs", text: "Åbn din egen EPUB-, PDF-, TXT- eller Markdown-bog, eller en gratis bog fra Projekt Gutenberg. Vend en side, og hvert ord på den tæller som mødt." },
      { title: "Slå op", text: "Klik på et ord, eller træk hen over en vending, for at åbne dets ordpanel: din betydning, offline-ordbøger, en oversættelse og hver sætning, du har mødt det i." },
      { title: "Se det falme", text: "Ord, du forstår uden hjælp, mister deres farve. Dem, du stadig mangler, træder frem, så den næste side viser dig, hvor du skal kigge." }
    ]
  },
  features: {
    eyebrow: "Funktioner",
    title: "Lavet til folk, der læser.",
    items: {
      start: {
        eyebrow: "Startside",
        title: "Dit eget skrivebord.",
        text: "Bogen, du læser, ordene, du lærer, og tavlerne, du bygger, som felter på en malet side. Fastgør det, der betyder noget, og arrangér det, som du vil.",
        alt: "Startsiden i Errant Ant: felter for bøger, ord og tavler over et maleri"
      },
      reader: {
        eyebrow: "Læser og ordpanel",
        title: "Rene sider og et panel til hvert ord.",
        text: "Sidevis læsning med den skrifttype, størrelse og afstand, du vælger. Klik på et ord for at se, hvor godt du kender det, din egen betydning, ordbøger på ordets sprog og på engelsk og de sætninger, du har mødt det i.",
        alt: "En bog åbnet i Errant Ants læser med farvede ord og ordpanelet ved siden af"
      },
      translate: {
        eyebrow: "Oversæt",
        title: "Oversættelse, der bliver hos dig.",
        text: "Offline-oversættelsespakker kører på din computer. Forbind din egen AI, og ordene bliver oversat, som de bruges i sætningen. På en Mac kan du slå tekst op i enhver app med en genvej.",
        alt: "Errant Ants Oversæt-panel med en sætning og dens oversættelse"
      },
      vocabulary: {
        eyebrow: "Ordforråd og Vendinger",
        title: "Alt, hvad du har mødt, i orden.",
        text: "Hvert ord og hver vending med sine tal, sorteret efter hvor godt du kender dem, hvornår du tilføjede dem, eller hvornår du sidst slog dem op. Hent dine egne lister ind fra tekst, CSV eller TSV.",
        alt: "Siden Ordforråd med ord og hvor godt hvert enkelt er kendt"
      },
      map: {
        eyebrow: "Kort",
        title: "Tavler til den måde, ord hænger sammen på.",
        text: "Læg ord, noter, billeder og penstreger ud på uendelige tavler i lag, forbind beslægtede ord, og del en tavle som en fil.",
        alt: "En tavle i Kort med ord forbundet omkring deres rødder"
      }
    },
    extras: [
      { title: "Offline-ordbøger", text: "Wiktionary på hvert sprog og på engelsk, Open English WordNet, JMdict og CC-CEDICT, hentet, når du slår dem til." },
      { title: "Din egen AI, hvis du vil", text: "Forbind OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq eller en lokal server for at oversætte i kontekst, generere læsestof på dit niveau og høre naturlige stemmer." },
      { title: "Synkronisering på dine præmisser", text: "Hold dit bibliotek ajour på tværs af computere via en WebDAV-server, du selv vælger. Ingen konto hos os." },
      { title: "Ingen konto, ingen reklamer", text: "Dine bøger og din læring bliver på din computer. Intet at tilmelde sig, intet, der sporer dig." }
    ]
  },
  languages: {
    eyebrow: "Sprog",
    title: "Læs på {0} sprog. Brug den på dem alle.",
    text: "Bøger på alle disse sprog bliver talt ord for ord, også kinesisk og japansk, og selve appen taler hvert eneste af dem."
  },
  getIt: {
    title: "Din næste bog venter.",
    text: "Start med den gratis demo, eller tag hele dit bibliotek med."
  },
  footer: {
    tagline: "Lær sprog ved at læse.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Privatlivspolitik",
    contact: "Kontakt"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Privatlivspolitik",
    effective: "Gælder fra 2. december 2026",
    englishPrevails: "Dette er en oversættelse. Hvis den afviger fra den engelske version, gælder den engelske version.",
    promiseTitle: "Vi indsamler ikke personoplysninger.",
    promiseText: "Errant Ant kræver ingen konto og indeholder ingen analyse, reklamer, sporing eller nedbrudsrapportering. Vores eneste server er serveren til den gratis AI-oversættelse, som kun modtager de ord, du beder den om at oversætte, og ikke opbevarer noget, der identificerer dig.",
    sections: [
      {
        title: "Data, der gemmes på din enhed",
        paragraphs: [
          "Dine bøger, din læsefremgang, dit ordforråd, dine noter, tavler og indstillinger, herunder eventuelle API-nøgler, du indtaster, gemmes på din enhed. De sendes ikke til os. Ordbogsopslag og offline-oversættelser kører på din enhed."
        ]
      },
      {
        title: "Internetfunktioner, du vælger at bruge",
        paragraphs: ["Errant Ant opretter kun forbindelse til internettet, når du bruger en funktion, der kræver det:"],
        items: [
          "**Projekt Gutenberg** og dets spejlservere, når du gennemser dets katalog eller henter en bog.",
          "**GitHub**, når du henter en ordbog eller en oversættelsespakke.",
          "**Gratis AI-oversættelse** (Steam-udgaver). Når du oversætter et ord eller en kort vending uden din egen AI-forbindelse, sendes ordet og dets to sprog, aldrig dets sætning, til vores oversættelsesserver hos Cloudflare sammen med en billet fra Steam, der viser, at appen kommer fra Steam. Serveren kontrollerer selv billetten uden at kontakte Valve og kasserer den og svarer derefter fra et fælles lager af ord og deres oversættelser eller spørger OpenRouter, som kun sender forespørgslen til AI-udbydere, der ikke opbevarer data. Vi gemmer hverken billetten, dit Steam-id eller din IP-adresse; Cloudflare ser din IP-adresse som ved enhver forespørgsel og bruger den kun til at begrænse, hvor ofte én adresse kan spørge. Du kan slå den fra under Indstillinger → Oversættelse.",
          "**AI-tjenester, du forbinder.** Hvis du tilføjer din egen API-nøgle til OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq eller en anden kompatibel server og bruger en AI-funktion, såsom Oversæt med AI, Generér eller naturlige stemmer, sendes den tekst, funktionen har brug for (for eksempel et ord og dets sætning, et tekstafsnit eller dit emne), direkte fra din enhed til den udbyder, under din konto og på udbyderens vilkår. Hvis du forbinder Claude Code eller Codex på din computer, giver Errant Ant forespørgslen videre til det program, som sender den til sin udbyder. Vi modtager den aldrig.",
          "**Synkronisering.** Hvis du tilføjer en WebDAV-server, kopieres dit bibliotek til og fra den server, som du vælger og kontrollerer."
        ],
        after: "Disse tjenester modtager det, som enhver internetforespørgsel indeholder, såsom din IP-adresse, og behandler det i henhold til deres egne privatlivspolitikker."
      },
      {
        title: "Systemopslag på macOS",
        paragraphs: [
          "Hvis du slår systemopslag til, læser Errant Ant den tekst, du har markeret, eller den del af skærmen, du vælger, kun når du trykker på genvejen til det, og genkender tekst med Apples Vision-framework på enheden. macOS beder dig om tilladelserne Tilgængelighed og Skærmoptagelse, som funktionen kræver. Det, der læses, bliver på din enhed, medmindre du derefter bruger en AI-funktion som beskrevet ovenfor."
        ]
      },
      {
        title: "Køb",
        paragraphs: [
          "Steam og Microsoft Store håndterer køb og downloads i henhold til deres egne privatlivspolitikker. Errant Ant modtager ingen betalings- eller kontooplysninger fra dem."
        ]
      },
      {
        title: "Sletning af dine data",
        paragraphs: [
          "Du kan til enhver tid slette dit bibliotek og dine læringsdata under Indstillinger → Om → Nulstil alle data, slå den gratis AI-oversættelse fra under Indstillinger → Oversættelse og fjerne API-nøgler og synkroniseringsservere under Indstillinger. For at fjerne alt, også hentede ordbøger og oversættelsespakker, skal du afinstallere Errant Ant og slette dens datamappe. Kopier på en synkroniseringsserver, du har tilføjet, bliver liggende der, indtil du sletter dem."
        ]
      },
      {
        title: "Ændringer af denne politik",
        paragraphs: ["Vi kan opdatere denne politik. Ændringer offentliggøres på denne side med en ny ikrafttrædelsesdato."]
      }
    ],
    contactTitle: "Kontakt os",
    contactText: "Spørgsmål om denne politik:"
  },
  meanings: {
    en: {
      universally: "af alle; i alle tilfælde",
      acknowledged: "anerkendt som sandt",
      possession: "besiddelse; det at eje noget",
      fortune: "en formue; mange penge",
      "in want of": "som mangler; uden",
      neighbourhood: "nabolaget og de mennesker, der bor der",
      surrounding: "omkringliggende",
      rightful: "som med rette tilkommer en",
      property: "ejendom; noget, man ejer"
    },
    fr: {
      "évêque": "biskop",
      vieillard: "gammel mand",
      environ: "omkring, cirka (med et tal)",
      occupait: "beklædte, havde (et embede)",
      "siège": "sæde; her et bispesæde",
      quoique: "selvom",
      "en aucune manière": "på ingen måde",
      bruits: "lyde; her rygter",
      propos: "bemærkninger, snak",
      "diocèse": "stift, bispedømme"
    },
    de: {
      unruhigen: "urolige",
      "träumen": "drømme",
      erwachte: "vågnede",
      ungeheueren: "uhyre, kæmpestor",
      ungeziefer: "utøj",
      verwandelt: "forvandlet",
      panzerartig: "som en panserplade",
      "gewölbten": "hvælvet, buet",
      "bogenförmigen": "bueformet"
    },
    ja: {
      "吾輩": "jeg (en gammeldags, selvhøjtidelig måde at sige det på)",
      "名前": "navn",
      "生れた": "blev født",
      "とんと": "(med nægtelse) slet ikke",
      "見当": "en idé, et gæt; 見当がつかぬ: ikke have nogen anelse",
      "薄暗い": "halvmørk, dyster",
      "記憶": "hukommelse; 記憶している: huske"
    }
  }
};

export default da;
