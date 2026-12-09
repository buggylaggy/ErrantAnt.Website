import type { Dictionary } from "./en";

const cs: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: učte se jazyky čtením",
    homeDescription: "Čtečka pro studenty jazyků, která počítá každé slovo, na které narazíte, a uchovává věty, ve kterých jste ho potkali.",
    privacyTitle: "Zásady ochrany osobních údajů · Errant Ant",
    privacyDescription: "Zásady ochrany osobních údajů aplikace Errant Ant.",
    socialAlt: "Errant Ant: učte se jazyky čtením – na obraze otevřené knihy na stole v knihovně"
  },
  nav: {
    home: "Errant Ant – domů",
    tryPage: "Vyzkoušet stránku",
    features: "Funkce",
    languages: "Jazyky",
    privacy: "Soukromí",
    getOnSteam: "Získat na Steamu",
    language: "Jazyk"
  },
  store: {
    getItOn: "Získejte na",
    demo: "Vyzkoušet demo zdarma",
    microsoftAlt: "Stáhnout z Microsoft Store",
    platforms: "Windows, macOS a Linux na Steamu · Windows v obchodě Microsoft Store"
  },
  hero: {
    eyebrow: "Čtečka pro studenty jazyků",
    tagline: "Učte se jazyky čtením.",
    lede: "Čtěte své vlastní knihy v jazyce, který se učíte. Errant Ant počítá každé slovo, na které narazíte, i každé, které si vyhledáte, a obarví je podle toho, jak dobře je doopravdy znáte. Žádné kartičky, žádné známkování."
  },
  try: {
    eyebrow: "Vyzkoušejte stránku",
    title: "Co znáte, uvidíte už při čtení.",
    intro: "Slova, která ještě potřebujete, vystupují, a ta, která znáte, blednou. Klikněte na barevné slovo, otevřete jeho panel slova a řekněte mu, jak vám to šlo.",
    tabsLabel: "Jazyk knihy",
    countedAs: "počítáno jako {0}",
    howDidYouDo: "Jak vám to šlo?"
  },
  app: {
    knownOf: "známé · {0} z {1}",
    meaning: "Význam",
    metIn: "Potkáno v",
    didNotKnowIt: "Neznal jsem",
    knewIt: "Znal jsem",
    mastered: "Zvládnuté"
  },
  loop: {
    eyebrow: "Jak to funguje",
    title: "Učení, které se vede samo.",
    intro: "Žádné balíčky k sestavování, žádná tlačítka k hodnocení. Čtení samo je procvičováním; skóre si vede Errant Ant.",
    steps: [
      { title: "Čtěte", text: "Otevřete svou knihu ve formátu EPUB, PDF, TXT nebo Markdown, nebo knihu zdarma z Projektu Gutenberg. Otočte stránku a každé slovo na ní se započítá jako potkané." },
      { title: "Vyhledávejte", text: "Klikněte na slovo nebo přetáhněte přes frázi a otevře se panel slova: váš význam, offline slovníky, překlad a každá věta, ve které jste ho potkali." },
      { title: "Sledujte, jak bledne", text: "Slova, kterým rozumíte bez pomoci, ztrácejí barvu. Ta, která ještě potřebujete, vystupují, takže další stránka vám sama ukáže, kam se dívat." }
    ]
  },
  features: {
    eyebrow: "Funkce",
    title: "Vytvořeno pro ty, kdo čtou.",
    items: {
      start: {
        eyebrow: "Úvodní stránka",
        title: "Váš vlastní pracovní stůl.",
        text: "Kniha, kterou čtete, slova, která se učíte, a tabule, které tvoříte, jako dlaždice na malované stránce. Připněte si, na čem vám záleží, a uspořádejte si vše po svém.",
        alt: "Úvodní stránka Errant Ant: dlaždice s knihami, slovy a tabulemi na obraze"
      },
      reader: {
        eyebrow: "Čtečka a panel slova",
        title: "Čisté stránky a panel pro každé slovo.",
        text: "Stránkované čtení s písmem, velikostí a řádkováním podle vaší volby. Klikněte na slovo a uvidíte, jak dobře ho znáte, svůj vlastní význam, slovníky v jeho jazyce i v angličtině a věty, ve kterých jste ho potkali.",
        alt: "Kniha otevřená ve čtečce Errant Ant s barevnými slovy a panelem slova vedle"
      },
      translate: {
        eyebrow: "Přeložit",
        title: "Překlad, který zůstává u vás.",
        text: "Offline balíčky překladu běží na vašem počítači. Připojte vlastní AI a slova se přeloží tak, jak jsou ve větě použita. Na Macu můžete pomocí klávesové zkratky vyhledat text v jakékoli aplikaci.",
        alt: "Panel „Přeložit“ v Errant Ant s větou a jejím překladem"
      },
      vocabulary: {
        eyebrow: "Slovní zásoba a Fráze",
        title: "Vše, co jste potkali, pěkně popořadě.",
        text: "Každé slovo a fráze s počty, seřazené podle toho, jak dobře je znáte, kdy jste je přidali nebo kdy jste je naposledy vyhledali. Importujte vlastní seznamy z textu, CSV nebo TSV.",
        alt: "Stránka „Slovní zásoba“ se seznamem slov a tím, jak dobře znáte každé z nich"
      },
      map: {
        eyebrow: "Mapa",
        title: "Tabule pro to, jak spolu slova souvisejí.",
        text: "Rozložte slova, poznámky, obrázky a tahy perem ve vrstvách na nekonečné tabule, propojte příbuzná slova a sdílejte tabuli jako soubor.",
        alt: "Tabule na Mapě se slovy propojenými kolem svých kořenů"
      }
    },
    extras: [
      { title: "Offline slovníky", text: "Wikislovník v každém jazyce i v angličtině, Open English WordNet, JMdict a CC-CEDICT, stažené, jakmile je zapnete." },
      { title: "Vlastní AI, pokud chcete", text: "Připojte OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq nebo místní server a překládejte v kontextu, generujte texty na své úrovni a poslouchejte přirozené hlasy." },
      { title: "Synchronizace podle vás", text: "Udržujte svou knihovnu stejnou na více počítačích přes server WebDAV, který si sami vyberete. Žádný účet u nás." },
      { title: "Žádný účet, žádné reklamy", text: "Vaše knihy i vaše učení zůstávají ve vašem počítači. Nikde se neregistrujete a nic vás nesleduje." }
    ]
  },
  languages: {
    eyebrow: "Jazyky",
    title: "Čtěte v {0} jazycích. Aplikaci používejte v kterémkoli z nich.",
    text: "Knihy v kterémkoli z těchto jazyků se počítají slovo po slovu, včetně čínštiny a japonštiny, a samotná aplikace mluví každým z nich."
  },
  getIt: {
    title: "Vaše další kniha už čeká.",
    text: "Začněte bezplatným demem, nebo si přineste celou svou knihovnu."
  },
  footer: {
    tagline: "Učte se jazyky čtením.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Zásady ochrany osobních údajů",
    contact: "Kontakt"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Zásady ochrany osobních údajů",
    effective: "Účinné od 9. prosince 2026",
    englishPrevails: "Toto je překlad. Pokud se liší od anglické verze, platí anglická verze.",
    promiseTitle: "Neshromažďujeme osobní údaje.",
    promiseText: "Errant Ant nevyžaduje účet a neobsahuje žádnou analytiku, reklamu, sledování ani hlášení pádů. Náš jediný server je server bezplatného překladu pomocí AI, který přijímá jen slova, o jejichž překlad ho požádáte, a neuchovává nic, co by vás identifikovalo.",
    sections: [
      {
        title: "Data uložená ve vašem zařízení",
        paragraphs: [
          "Vaše knihy, postup ve čtení, slovní zásoba, poznámky, tabule a nastavení, včetně klíčů API, které zadáte, jsou uloženy ve vašem zařízení. Nejsou odesílány nám. Vyhledávání ve slovnících a offline překlady probíhají ve vašem zařízení."
        ]
      },
      {
        title: "Internetové funkce, které se rozhodnete používat",
        paragraphs: ["Errant Ant se připojuje k internetu, jen když používáte funkci, která to potřebuje:"],
        items: [
          "**Projekt Gutenberg** a jeho zrcadla, když procházíte jeho katalog nebo stahujete knihu.",
          "**GitHub**, když stahujete slovník nebo balíček překladu.",
          "**Bezplatný překlad pomocí AI** (verze ze Steamu). Když překládáte slovo nebo krátké slovní spojení bez vlastního připojení k AI, odešle se slovo a jeho dva jazyky, nikdy ne jeho věta, na náš překladový server u Cloudflare spolu s tiketem ze Steamu, který ukazuje, že aplikace pochází ze Steamu. Server ověří tiket sám, aniž by kontaktoval společnost Valve, a zahodí ho, poté odpoví ze sdíleného úložiště slov a jejich překladů, nebo se obrátí na OpenRouter, který požadavek posílá jen poskytovatelům AI, kteří neuchovávají žádná data. Neukládáme tiket, vaše Steam ID ani vaši IP adresu; Cloudflare vidí vaši IP adresu jako u každého požadavku a používá ji jen k omezení toho, jak často může jedna adresa žádat. Můžete ho vypnout v Nastavení → Překlad.",
          "**Služby AI, které připojíte.** Pokud přidáte vlastní klíč API pro OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq nebo jiný kompatibilní server a použijete funkci AI, například překlad pomocí AI, generování nebo přirozené hlasy, text, který tato funkce potřebuje (například slovo a jeho věta, úryvek nebo vaše téma), se odešle z vašeho zařízení přímo tomuto poskytovateli, pod vaším účtem a podle jeho podmínek. Pokud připojíte Claude Code nebo Codex ve svém počítači, Errant Ant předá požadavek tomuto programu, který ho odešle svému poskytovateli. My ho nikdy nedostáváme.",
          "**Synchronizace.** Pokud přidáte server WebDAV, vaše knihovna se kopíruje na tento server a z něj; tento server vybíráte a spravujete vy."
        ],
        after: "Tyto služby dostávají to, co nese každý internetový požadavek, například vaši IP adresu, a nakládají s tím podle svých vlastních zásad ochrany osobních údajů."
      },
      {
        title: "Systémové vyhledávání v macOS",
        paragraphs: [
          "Pokud zapnete systémové vyhledávání, Errant Ant přečte text, který jste vybrali, nebo část obrazovky, kterou zvolíte, pouze když stisknete jeho zkratku, a text rozpozná pomocí frameworku Vision od společnosti Apple, který běží přímo v zařízení. macOS vás požádá o oprávnění „Zpřístupnění“ a „Nahrávání obrazovky“, která k tomu potřebuje. To, co přečte, zůstává ve vašem zařízení, pokud poté nepoužijete funkci AI, jak je popsáno výše."
        ]
      },
      {
        title: "Nákupy",
        paragraphs: [
          "Nákupy a stahování zajišťují Steam a Microsoft Store podle svých vlastních zásad ochrany osobních údajů. Errant Ant od nich nedostává žádné platební údaje ani údaje o účtu. Verze z Microsoft Store se obchodu jen ptá, zda byla plná verze zakoupena."
        ]
      },
      {
        title: "Smazání vašich dat",
        paragraphs: [
          "Svou knihovnu a data o učení můžete kdykoli smazat v Nastavení → O aplikaci → Obnovit všechna data, bezplatný překlad pomocí AI vypnout v Nastavení → Překlad a klíče API a synchronizační servery odebrat v Nastavení. Chcete-li odstranit vše, včetně stažených slovníků a balíčků překladu, odinstalujte Errant Ant a smažte jeho složku s daty. Kopie na synchronizačním serveru, který jste přidali, tam zůstanou, dokud je nesmažete."
        ]
      },
      {
        title: "Změny těchto zásad",
        paragraphs: ["Tyto zásady můžeme aktualizovat. Změny zveřejníme na této stránce s novým datem účinnosti."]
      }
    ],
    contactTitle: "Kontaktujte nás",
    contactText: "Dotazy k těmto zásadám:"
  },
  tools: {
    meta: {
      title: "Errant Tools: snímky obrazovky, text z obrázků, vyhledávání slov a historie schránky",
      description: "Čtyři klávesy pro cokoli na vaší obrazovce: pořizujte a připínejte snímky obrazovky, čtěte text v obrázcích, vyhledávejte slova a uchovejte vše, co zkopírujete.",
      privacyTitle: "Zásady ochrany osobních údajů · Errant Tools",
      privacyDescription: "Zásady ochrany osobních údajů aplikace Errant Tools."
    },
    nav: {
      home: "Úvodní stránka Errant Tools",
      keys: "Klávesy",
      plans: "Zdarma a Pro",
      products: "Produkty"
    },
    hero: {
      eyebrow: "Od tvůrců Errant Ant",
      tagline: "Čtyři klávesy pro cokoli na vaší obrazovce.",
      lede: "Pořizujte a připínejte snímky obrazovky, čtěte text v obrázcích, vyhledávejte slova a uchovejte vše, co zkopírujete. Ve vašem počítači, offline.",
      storeSoon: "Brzy v Microsoft Store",
      inErrantAnt: "Součástí Errant Ant ve službě Steam",
      platforms: "Windows v Microsoft Store · v macOS a Linuxu jsou nástroje součástí Errant Ant"
    },
    keys: {
      title: "Na každou věc jedna klávesa",
      text: "Stiskněte ji v jakékoli aplikaci. Toto jsou výchozí klávesy; můžete je kdykoli změnit.",
      play: "Ukázat {0}",
      list: [
        { key: "F1", name: "Snímek obrazovky", text: "Vyberte okno nebo oblast, označte je perem, rámečkem nebo šipkou a pak je zkopírujte, uložte nebo připněte nad všechna okna." },
        { key: "F2", name: "Číst text", text: "Vyberte jakoukoli část obrazovky s textem, obrázek, video, uzamčený dokument, a slova se zkopírují, připravená k vložení." },
        { key: "F3", name: "Vyhledat", text: "Označte slovo v jakékoli aplikaci a vedle něj se objeví jeho význam ze slovníků ve vašem počítači." },
        { key: "F4", name: "Schránka", text: "Vše, co zkopírujete, text, obrázky i soubory, je uchováno a prohledatelné a jednou klávesou znovu vložené." }
      ]
    },
    preview: {
      before: "Le ",
      word: "papillon",
      after: " se pose sur la fleur.",
      meaning: "motýl",
      meaningLabel: "Význam",
      auto: "Automaticky",
      language: "Čeština",
      copied: "Text zkopírován",
      manager: "Správce schránky",
      search: "Hledat v kopiích",
      secondsAgo: "před {0} s",
      minutesAgo: "před {0} min",
      text: "Text",
      images: "Obrázky",
      files: "Soubory"
    },
    shots: {
      title: "V akci",
      alt: [
        "Výřez francouzské stránky označený rámečkem, šipkou, smajlíkem a poznámkou",
        "Vybraný odstavec francouzské stránky, jeho text zkopírovaný",
        "Význam, tvar a příklady vybraného francouzského slova „explique“",
        "Správce schránky nad francouzskou stránkou se zkopírovaným textem, snímky obrazovky a souborem"
      ]
    },
    plans: {
      title: "Zdarma, a Pro, když chcete víc",
      free: "Zdarma",
      freeNote: "Bez účtu, bez sítě",
      freeItems: [
        "Snímky obrazovky ke zkopírování, uložení a připnutí, až 3 připnuté najednou",
        "Pero, rámeček a šipka v jedné barvě",
        "Vyhledávání v offline slovnících",
        "Posledních 20 kopií: text, obrázky a soubory, s hledáním"
      ],
      pro: "Pro",
      proNote: "Jeden nákup, navždy váš",
      proItems: [
        "Všechny kreslicí nástroje, barvy, tloušťky a text; neomezené připínání",
        "Čtení textu v obrázcích (F2 i ve snímcích obrazovky)",
        "Balíčky překladu pro celé věty, offline",
        "Připínání ve schránce, poznámky a delší historie",
        "Průsvitná okna a barevná schémata"
      ],
      unlock: "Odemkněte Pro v aplikaci přes Microsoft Store."
    },
    ant: {
      text: "Učíte se jazyk? **Errant Ant** má všechny tyto nástroje vestavěné a navíc čtečku, která si pamatuje slova, která znáte.",
      link: "Seznamte se s Errant Ant"
    },
    footer: {
      tagline: "Čtyři klávesy pro cokoli na vaší obrazovce.",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "Zásady ochrany osobních údajů",
      effective: "Účinné od 7. prosince 2026",
      promiseTitle: "Neshromažďujeme žádné osobní údaje.",
      promiseText: "Errant Tools nepotřebuje účet a neobsahuje žádnou analytiku, reklamu, sledování, hlášení pádů ani AI. Vaše snímky obrazovky, text, který přečte, vaše vyhledávání a historie schránky zůstávají ve vašem zařízení.",
      sections: [
        {
          title: "Data uložená ve vašem zařízení",
          paragraphs: [
            "Historie schránky (text, obrázky a soubory, které zkopírujete), její poznámky, historie vyhledávání a nastavení se ukládají do vlastní datové složky Errant Tools ve vašem zařízení, odděleně od dat Errant Ant. Snímky obrazovky, které uložíte, se ukládají do složky Obrázky (v macOS tam, kam systém ukládá vlastní snímky obrazovky), a připnuté snímky obrazovky zůstávají jen na obrazovce, dokud je nezavřete. Nic z toho se nám neodesílá."
          ]
        },
        {
          title: "Čtení obrazovky a schránky",
          paragraphs: [
            "Errant Tools se na obrazovku dívá jen tehdy, když stisknete jeho klávesu pro snímek obrazovky nebo čtení textu, a vybraný text čte jen tehdy, když stisknete jeho klávesu pro vyhledávání. Text v obrázcích se rozpoznává ve vašem zařízení pomocí modelů, které jsou součástí aplikace. Když je správce schránky zapnutý, uchovává to, co zkopírujete; historii můžete kdykoli vymazat nebo nechat mazat podle plánu. V macOS vás systém požádá o oprávnění „Zpřístupnění“ a „Nahrávání obrazovky“, která k tomu jsou potřeba."
          ]
        },
        {
          title: "Internet",
          paragraphs: [
            "Errant Tools se připojuje k internetu jen ke stažení slovníků a balíčků překladu, které si vyberete, ze služby **GitHub**, která dostává to, co nese každý internetový požadavek, například vaši IP adresu, a zachází s tím podle svých vlastních zásad ochrany osobních údajů. Vyhledávání a překlady pak probíhají ve vašem zařízení."
          ]
        },
        {
          title: "Nákupy",
          paragraphs: [
            "Stahování a nákup Pro zajišťuje Microsoft Store podle svých vlastních zásad ochrany osobních údajů. Errant Tools se Store pouze ptá, zda je Pro odemčené, a nedostává žádné platební údaje ani údaje o účtu."
          ]
        },
        {
          title: "Smazání vašich dat",
          paragraphs: [
            "Historii schránky můžete v aplikaci kdykoli vymazat. Chcete-li odstranit vše, včetně stažených slovníků a balíčků překladu, odinstalujte Errant Tools a smažte jeho složku s daty."
          ]
        },
        {
          title: "Změny těchto zásad",
          paragraphs: ["Tyto zásady můžeme aktualizovat. Změny zveřejníme na této stránce s novým datem účinnosti."]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
  },
  meanings: {
    en: {
      universally: "všemi; v každém případě",
      acknowledged: "uznávaný za pravdivý",
      possession: "vlastnictví, držení něčeho",
      fortune: "jmění, velké peníze",
      "in want of": "potřebující; bez",
      neighbourhood: "okolí; oblast kolem bydliště a lidé v ní",
      surrounding: "okolní",
      rightful: "právoplatný, náležející právem",
      property: "majetek, vlastnictví"
    },
    fr: {
      "évêque": "biskup",
      vieillard: "stařec",
      environ: "asi, přibližně (s číslem)",
      occupait: "zastával, zaujímal",
      "siège": "sídlo; zde biskupský stolec",
      quoique: "ačkoli",
      "en aucune manière": "nijak, v žádném případě",
      bruits: "zvuky; zde pověsti",
      propos: "řeči, poznámky",
      "diocèse": "diecéze"
    },
    de: {
      unruhigen: "neklidný",
      "träumen": "sny",
      erwachte: "probudil se",
      ungeheueren: "obludný, obrovský",
      ungeziefer: "havěť",
      verwandelt: "proměněný",
      panzerartig: "jako pancíř",
      "gewölbten": "klenutý",
      "bogenförmigen": "obloukovitý"
    },
    ja: {
      "吾輩": "já (starobylý, nadutý způsob, jak to říct)",
      "名前": "jméno",
      "生れた": "narodil se",
      "とんと": "(se záporem) vůbec ne",
      "見当": "představa, odhad; 見当がつかぬ: nemít tušení",
      "薄暗い": "šerý, pološerý",
      "記憶": "paměť; 記憶している: pamatovat si"
    }
  }
};

export default cs;
