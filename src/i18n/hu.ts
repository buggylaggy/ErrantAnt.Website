import type { Dictionary } from "./en";

const hu: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: tanulj nyelveket olvasva",
    homeDescription: "Olvasóalkalmazás nyelvtanulóknak, amely megszámol minden szót, amellyel találkozol, és megőrzi a mondatokat, amelyekben találkoztál vele.",
    privacyTitle: "Adatvédelmi irányelvek · Errant Ant",
    privacyDescription: "Az Errant Ant alkalmazás adatvédelmi irányelvei.",
    socialAlt: "Errant Ant: Tanulj nyelveket olvasva – egy festmény előtt, amelyen egy nyitott könyv fekszik egy könyvtári asztalon"
  },
  nav: {
    home: "Az Errant Ant kezdőlapja",
    tryPage: "Próbálj ki egy oldalt",
    features: "Funkciók",
    languages: "Nyelvek",
    privacy: "Adatvédelem",
    getOnSteam: "Szerezd be a Steamen",
    language: "Nyelv"
  },
  store: {
    getItOn: "Elérhető:",
    demo: "Próbáld ki az ingyenes demót",
    microsoftAlt: "Beszerzés a Microsofttól",
    platforms: "Windows, macOS és Linux a Steamen · Windows a Microsoft Store-ban"
  },
  hero: {
    eyebrow: "Olvasóalkalmazás nyelvtanulóknak",
    tagline: "Tanulj nyelveket olvasva.",
    lede: "Olvasd a saját könyveidet azon a nyelven, amelyet tanulsz. Az Errant Ant megszámol minden szót, amellyel találkozol, és minden szót, amelyet kikeresel, és mindegyiket aszerint színezi, mennyire ismered valójában. Nincsenek szókártyák, nincs pontozás, amit vezetned kellene."
  },
  try: {
    eyebrow: "Próbálj ki egy oldalt",
    title: "Lásd, mit tudsz, olvasás közben.",
    intro: "A szavak, amelyekre még szükséged van, kiemelkednek; amelyeket ismersz, elhalványulnak. Kattints egy színes szóra a szópanel megnyitásához, majd mondd el neki, hogyan ment.",
    tabsLabel: "A könyv nyelve",
    countedAs: "{0} szóként számolva",
    howDidYouDo: "Hogy ment?"
  },
  app: {
    knownOf: "ismert · {0} / {1}",
    meaning: "Jelentés",
    metIn: "Előfordulás",
    didNotKnowIt: "Nem tudtam",
    knewIt: "Tudtam",
    mastered: "Elsajátított"
  },
  loop: {
    eyebrow: "Így működik",
    title: "Tanulás, amely magától halad.",
    intro: "Nem kell kártyacsomagot összeállítani, és nincs gomb, amellyel értékelni kellene. Az olvasás maga a gyakorlás; az Errant Ant vezeti a számlát.",
    steps: [
      { title: "Olvass", text: "Nyisd meg a saját EPUB-, PDF-, TXT- vagy Markdown-könyvedet, vagy egy ingyeneset a Project Gutenbergről. Lapozz, és az oldal minden szava találkozásnak számít." },
      { title: "Keress ki", text: "Kattints egy szóra, vagy húzd át az egeret egy kifejezésen, és megnyílik a szópanel: a saját jelentésed, offline szótárak, egy fordítás és minden mondat, amelyben találkoztál vele." },
      { title: "Nézd, ahogy elhalványul", text: "Azok a szavak, amelyeket segítség nélkül értesz, elvesztik a színüket. Amelyekre még szükséged van, kiemelkednek, így a következő oldal megmutatja, hová nézz." }
    ]
  },
  features: {
    eyebrow: "Funkciók",
    title: "Olvasó embereknek készült.",
    items: {
      start: {
        eyebrow: "Kezdőlap",
        title: "Saját íróasztal.",
        text: "A könyv, amelyet olvasol, a szavak, amelyeket tanulsz, és a táblák, amelyeket építesz, csempékként egy festett oldalon. Rögzítsd, ami fontos, és rendezd el a magad módján.",
        alt: "Az Errant Ant kezdőlapja: csempék könyvekhez, szavakhoz és táblákhoz egy festmény előtt"
      },
      reader: {
        eyebrow: "Olvasó és szópanel",
        title: "Tiszta oldalak, és egy panel minden szóhoz.",
        text: "Lapozós olvasás a választott betűtípussal, mérettel és térközzel. Kattints egy szóra, és látod, mennyire ismered, a saját jelentésedet, a szótárakat a szó nyelvén és angolul, valamint a mondatokat, amelyekben találkoztál vele.",
        alt: "Egy könyv megnyitva az Errant Ant olvasójában, színes szavakkal és mellette a szópanellel"
      },
      translate: {
        eyebrow: "Fordítás",
        title: "Fordítás, amely nálad marad.",
        text: "Az offline fordítócsomagok a saját számítógépeden futnak. Csatlakoztasd a saját MI-det, és a szavakat úgy fordítja, ahogyan a mondatban szerepelnek. Macen bármely alkalmazásban kikereshetsz szöveget egy billentyűparanccsal.",
        alt: "Az Errant Ant Fordítás panelje egy mondattal és a fordításával"
      },
      vocabulary: {
        eyebrow: "Szókincs és Kifejezések",
        title: "Minden, amivel találkoztál, rendben.",
        text: "Minden szó és kifejezés a számaival, rendezve aszerint, mennyire ismered, mikor adtad hozzá, vagy mikor kerested ki utoljára. Hozd be a saját listáidat szövegből, CSV-ből vagy TSV-ből.",
        alt: "A Szókincs oldal a szavakkal és azzal, mennyire ismert mindegyik"
      },
      map: {
        eyebrow: "Térkép",
        title: "Táblák arra, ahogyan a szavak összefüggenek.",
        text: "Helyezz el szavakat, jegyzeteket, képeket és tollvonásokat végtelen táblákon, rétegekben, kösd össze a rokon szavakat, és oszd meg a táblát fájlként.",
        alt: "Egy Térkép-tábla a gyökereik köré kapcsolt szavakkal"
      }
    },
    extras: [
      { title: "Offline szótárak", text: "A Wikiszótár minden nyelven és angolul, az Open English WordNet, a JMdict és a CC-CEDICT, amelyek akkor töltődnek le, amikor bekapcsolod őket." },
      { title: "Saját MI, ha szeretnéd", text: "Csatlakoztasd az OpenAI-t, az Anthropicot, az OpenRoutert, a Geminit, a DeepSeeket, a Groqot vagy egy helyi szervert, hogy szövegkörnyezetben fordíts, a szintednek megfelelő olvasnivalót generálj, és természetes hangokat hallj." },
      { title: "Szinkronizálás a te feltételeid szerint", text: "Tartsd összhangban a könyvtáradat a számítógépeid között egy általad választott WebDAV-szerveren keresztül. Nálunk nincs szükség fiókra." },
      { title: "Nincs fiók, nincsenek hirdetések", text: "A könyveid és a tanulásod a számítógépeden maradnak. Nem kell regisztrálni, és semmi sem követ." }
    ]
  },
  languages: {
    eyebrow: "Nyelvek",
    title: "Olvass {0} nyelven. Használd mindegyiken.",
    text: "Az ezek bármelyikén írt könyveket szóról szóra számolja, a kínait és a japánt is beleértve, és maga az alkalmazás is mindegyiken beszél."
  },
  getIt: {
    title: "A következő könyved vár.",
    text: "Kezdd az ingyenes demóval, vagy hozd az egész könyvtáradat."
  },
  footer: {
    tagline: "Tanulj nyelveket olvasva.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Adatvédelmi irányelvek",
    contact: "Kapcsolat"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Adatvédelmi irányelvek",
    effective: "Hatályos: 2026. december 9.",
    englishPrevails: "Ez egy fordítás. Ha eltér az angol változattól, az angol változat az irányadó.",
    promiseTitle: "Nem gyűjtünk személyes adatokat.",
    promiseText: "Az Errant Ant használatához nem kell fiók, és nem tartalmaz analitikát, hirdetést, nyomkövetést vagy hibajelentés-küldést. Egyetlen szerverünk az ingyenes MI-fordításé, amely csak azokat a szavakat kapja meg, amelyeket lefordíttatsz vele, és semmit sem őriz meg, ami azonosítana téged.",
    sections: [
      {
        title: "Az eszközödön tárolt adatok",
        paragraphs: [
          "A könyveid, az olvasási előrehaladásod, a szókincsed, a jegyzeteid, a tábláid és a beállításaid, beleértve az általad megadott API-kulcsokat is, az eszközödön tárolódnak. Az alkalmazás nem küldi el őket nekünk. A szótári keresések és az offline fordítások az eszközödön futnak."
        ]
      },
      {
        title: "Internetes funkciók, amelyeket te választasz",
        paragraphs: ["Az Errant Ant csak akkor csatlakozik az internethez, ha olyan funkciót használsz, amelyhez erre szükség van:"],
        items: [
          "**Project Gutenberg** és tükrei, amikor a katalógusát böngészed vagy letöltesz egy könyvet.",
          "**GitHub**, amikor letöltesz egy szótárat vagy egy fordítócsomagot.",
          "**Ingyenes MI-fordítás** (Steam-kiadások). Ha saját MI-kapcsolat nélkül fordítasz le egy szót vagy egy rövid kifejezést, a szót és a két nyelvét, de soha nem a mondatát, elküldjük a Cloudflare-en futó fordítószerverünkre egy Steamtől kapott jeggyel együtt, amely azt mutatja, hogy az alkalmazás a Steamről származik. A szerver maga ellenőrzi a jegyet, anélkül, hogy kapcsolatba lépne a Valve-val, majd elveti, ezután a szavak és fordításaik közös tárából válaszol, vagy az OpenRoutert kérdezi meg, amely csak olyan MI-szolgáltatóknak küldi el a kérést, amelyek nem őriznek meg adatokat. Nem tároljuk sem a jegyet, sem a Steam-azonosítódat, sem az IP-címedet; a Cloudflare, ahogy minden kérésnél, látja az IP-címedet, és csak arra használja, hogy korlátozza, milyen gyakran kérdezhet egy cím. Ezt a Beállítások → Fordítás pontban kapcsolhatod ki.",
          "**Az általad csatlakoztatott MI-szolgáltatások.** Ha megadod a saját API-kulcsodat az OpenAI, az Anthropic, az OpenRouter, a Google Gemini, a DeepSeek, a Groq vagy egy másik kompatibilis szerver számára, és MI-funkciót használsz, például a Fordítás MI-vel, a Generálás vagy a természetes hangok funkciót, akkor az a szöveg, amelyre az adott funkciónak szüksége van (például egy szó és a mondata, egy szövegrész vagy a témád), közvetlenül az eszközödről jut el az adott szolgáltatóhoz, a te fiókodon keresztül és a szolgáltató feltételei szerint. Ha a számítógépeden lévő Claude Code-ot vagy Codexet csatlakoztatod, az Errant Ant átadja a kérést annak a programnak, amely elküldi azt a saját szolgáltatójának. Mi soha nem kapjuk meg.",
          "**Szinkronizálás.** Ha hozzáadsz egy WebDAV-szervert, a könyvtárad erre a szerverre és onnan vissza másolódik; a szervert te választod és te felügyeled."
        ],
        after: "Ezek a szolgáltatások megkapják mindazt, amit bármely internetes kérés hordoz, például az IP-címedet, és saját adatvédelmi irányelveik szerint kezelik."
      },
      {
        title: "Rendszerszintű keresés macOS-en",
        paragraphs: [
          "Ha bekapcsolod a rendszerszintű keresést, az Errant Ant csak akkor olvassa be a kijelölt szöveget vagy a képernyő általad kiválasztott részét, amikor megnyomod a hozzá tartozó billentyűparancsot, és a szöveget az Apple eszközön futó Vision keretrendszerével ismeri fel. A macOS elkéri tőled a Kisegítő lehetőségek és a Képernyőfelvétel engedélyt, amelyekre szüksége van. Amit beolvas, az az eszközödön marad, hacsak ezután nem használsz egy MI-funkciót a fent leírtak szerint."
        ]
      },
      {
        title: "Vásárlások",
        paragraphs: [
          "A vásárlásokat és a letöltéseket a Steam és a Microsoft Store kezeli, saját adatvédelmi irányelveik szerint. Az Errant Ant semmilyen fizetési vagy fiókadatot nem kap tőlük. A Microsoft Store-os verzió csak azt kérdezi meg az áruháztól, hogy megvásárolták-e a teljes verziót."
        ]
      },
      {
        title: "Az adataid törlése",
        paragraphs: [
          "A könyvtáradat és a tanulási adataidat bármikor törölheted a Beállítások → Névjegy → Minden adat visszaállítása pontban, az ingyenes MI-fordítást a Beállítások → Fordítás pontban kapcsolhatod ki, az API-kulcsokat és a szinkronizálási szervereket pedig a Beállításokban távolíthatod el. Ha mindent el szeretnél távolítani, a letöltött szótárakat és fordítócsomagokat is beleértve, távolítsd el az Errant Antot, és töröld az adatmappáját. Az általad hozzáadott szinkronizálási szerveren lévő másolatok ott maradnak, amíg nem törlöd őket."
        ]
      },
      {
        title: "Az irányelvek módosítása",
        paragraphs: ["Előfordulhat, hogy frissítjük ezeket az irányelveket. A változásokat ezen az oldalon tesszük közzé, új hatálybalépési dátummal."]
      }
    ],
    contactTitle: "Írj nekünk",
    contactText: "Kérdések ezekkel az irányelvekkel kapcsolatban:"
  },
  tools: {
    meta: {
      title: "Errant Tools: képernyőképek, szöveg a képekből, szókeresés és vágólap-előzmények",
      description: "Négy billentyű mindenhez, ami a képernyődön van: készíts és rögzíts képernyőképeket, olvasd ki a képekben lévő szöveget, keress rá szavakra, és őrizz meg mindent, amit másolsz.",
      privacyTitle: "Adatvédelmi irányelvek · Errant Tools",
      privacyDescription: "Az Errant Tools alkalmazás adatvédelmi irányelvei."
    },
    nav: {
      home: "Errant Tools kezdőlap",
      keys: "Billentyűk",
      plans: "Ingyenes és Pro",
      products: "Termékek"
    },
    hero: {
      eyebrow: "Az Errant Ant készítőitől",
      tagline: "Négy billentyű mindenhez, ami a képernyődön van.",
      lede: "Készíts és rögzíts képernyőképeket, olvasd ki a képekben lévő szöveget, keress rá szavakra, és őrizz meg mindent, amit másolsz. A saját gépeden, offline.",
      storeSoon: "Hamarosan a Microsoft Store-ban",
      inErrantAnt: "Az Errant Ant része a Steamen",
      platforms: "Windowsra a Microsoft Store-ban · macOS-en és Linuxon az eszközök az Errant Ant részei"
    },
    keys: {
      title: "Mindegyikhez egy billentyű",
      text: "Nyomd meg bármelyik alkalmazásban. Ezek az alapértelmezett billentyűk; bármikor megváltoztathatod őket.",
      play: "{0} bemutatása",
      list: [
        { key: "F1", name: "Képernyőkép", text: "Válassz ki egy ablakot vagy területet, jelöld meg tollal, kerettel vagy nyíllal, majd másold, mentsd vagy rögzítsd minden más fölé." },
        { key: "F2", name: "Szöveg kiolvasása", text: "Válaszd ki a képernyő bármely szöveget tartalmazó részét, egy képet, egy videót, egy zárolt dokumentumot, és a szavak a vágólapra kerülnek, beillesztésre készen." },
        { key: "F3", name: "Szókeresés", text: "Jelölj ki egy szót bármelyik alkalmazásban, és mellette megjelenik a jelentése a gépeden lévő szótárakból." },
        { key: "F4", name: "Vágólap", text: "Minden, amit másolsz, szöveg, képek és fájlok, megmarad és kereshető, egyetlen billentyűnyire az újbóli beillesztéstől." }
      ]
    },
    preview: {
      before: "Le ",
      word: "papillon",
      after: " se pose sur la fleur.",
      meaning: "pillangó",
      meaningLabel: "Jelentés",
      auto: "Automatikus",
      language: "Magyar",
      copied: "Szöveg másolva",
      manager: "Vágólapkezelő",
      search: "Keresés a másolatokban",
      secondsAgo: "{0} másodperce",
      minutesAgo: "{0} perce",
      text: "Szöveg",
      images: "Képek",
      files: "Fájlok"
    },
    shots: {
      title: "Működés közben",
      alt: [
        "Egy francia oldal kivágása kerettel, nyíllal, mosolygós arccal és jegyzettel megjelölve",
        "Egy francia oldal kijelölt bekezdése, a szövege kimásolva",
        "A kijelölt francia „explique” szó jelentése, alakja és példái",
        "A vágólapkezelő egy francia oldal fölött, másolt szöveggel, képernyőképekkel és egy fájllal"
      ]
    },
    plans: {
      title: "Ingyenes, és Pro, ha többet szeretnél",
      free: "Ingyenes",
      freeNote: "Fiók és hálózat nélkül",
      freeItems: [
        "Képernyőképek másolása, mentése és rögzítése, egyszerre legfeljebb 3 rögzítéssel",
        "Toll, keret és nyíl egy színben",
        "Keresés offline szótárakban",
        "Az utolsó 20 másolat: szöveg, képek és fájlok, kereséssel"
      ],
      pro: "Pro",
      proNote: "Egyszeri vásárlás, örökre a tiéd",
      proItems: [
        "Minden rajzeszköz, szín, vonalvastagság és szöveg; korlátlan rögzítés",
        "Szöveg kiolvasása képekből (F2-vel és a képernyőképeken)",
        "Fordítási csomagok teljes mondatokhoz, offline",
        "Rögzítés a vágólapon, jegyzetek és hosszabb előzmények",
        "Áttetsző ablakok és színsémák"
      ],
      unlock: "A Pro az alkalmazásban oldható fel, a Microsoft Store-on keresztül."
    },
    ant: {
      text: "Nyelvet tanulsz? Az **Errant Ant** minden eszközt beépítve tartalmaz, és van benne egy olvasó is, amely megjegyzi, mely szavakat ismered.",
      link: "Ismerd meg az Errant Antet"
    },
    footer: {
      tagline: "Négy billentyű mindenhez, ami a képernyődön van.",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "Adatvédelmi irányelvek",
      effective: "Hatályos: 2026. december 7.",
      promiseTitle: "Nem gyűjtünk személyes adatokat.",
      promiseText: "Az Errant Toolshoz nem kell fiók, és nincs benne analitika, hirdetés, követés, hibajelentés vagy MI. A képernyőképeid, a kiolvasott szöveg, a kereséseid és a vágólap-előzményeid az eszközödön maradnak.",
      sections: [
        {
          title: "Az eszközödön tárolt adatok",
          paragraphs: [
            "A vágólap-előzményeid (a másolt szövegek, képek és fájlok), a hozzájuk tartozó jegyzetek, a keresési előzményeid és a beállításaid az Errant Tools saját adatmappájában tárolódnak az eszközödön, az Errant Ant adataitól elkülönítve. A mentett képernyőképek a Képek mappádba kerülnek (macOS-en oda, ahová a rendszer a saját képernyőképeit menti), a rögzített képernyőképek pedig csak a képernyődön maradnak, amíg be nem zárod őket. Ezek közül semmit sem küldünk el magunknak."
          ]
        },
        {
          title: "A képernyő és a vágólap olvasása",
          paragraphs: [
            "Az Errant Tools csak akkor néz a képernyőre, amikor megnyomod a képernyőkép- vagy szövegkiolvasó billentyűjét, és csak akkor olvassa be a kijelölt szöveget, amikor megnyomod a keresőbillentyűjét. A képeken lévő szöveget az eszközödön ismerik fel az alkalmazással érkező modellek. Amíg a vágólapkezelő be van kapcsolva, megőrzi, amit másolsz; az előzményeket bármikor törölheted, vagy ütemezetten töröltetheted. macOS-en a rendszer elkéri tőled a Kisegítő lehetőségek és a Képernyőfelvétel engedélyt, amelyekre ezekhez szükség van."
          ]
        },
        {
          title: "Internet",
          paragraphs: [
            "Az Errant Tools csak azért csatlakozik az internethez, hogy letöltse az általad választott szótárakat és fordítási csomagokat a **GitHub**-ról, amely megkapja mindazt, amit bármely internetes kérés hordoz, például az IP-címedet, és a saját adatvédelmi irányelvei szerint kezeli. A keresés és a fordítás ezután az eszközödön fut."
          ]
        },
        {
          title: "Vásárlások",
          paragraphs: [
            "A letöltéseket és a Pro megvásárlását a Microsoft Store kezeli, saját adatvédelmi irányelvei szerint. Az Errant Tools csak azt kérdezi meg a Store-tól, hogy fel van-e oldva a Pro, és semmilyen fizetési vagy fiókadatot nem kap."
          ]
        },
        {
          title: "Az adataid törlése",
          paragraphs: [
            "A vágólap-előzményeket bármikor törölheted az alkalmazásban. Ha mindent el szeretnél távolítani, a letöltött szótárakat és fordítási csomagokat is beleértve, távolítsd el az Errant Toolst, és töröld az adatmappáját."
          ]
        },
        {
          title: "Az irányelvek módosítása",
          paragraphs: ["Előfordulhat, hogy frissítjük ezeket az irányelveket. A változásokat ezen az oldalon tesszük közzé, új hatálybalépési dátummal."]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
  },
  meanings: {
    en: {
      universally: "mindenki által; minden esetben",
      acknowledged: "igaznak elfogadott",
      possession: "birtoklás, valaminek a birtokában lenni",
      fortune: "vagyon, nagy összegű pénz",
      "in want of": "valaminek a híján; szüksége van valamire",
      neighbourhood: "a környék és az ott élő emberek",
      surrounding: "környező",
      rightful: "jog szerint járó, jogos",
      property: "tulajdon, birtok"
    },
    fr: {
      "évêque": "püspök",
      vieillard: "öregember",
      environ: "körülbelül (számmal)",
      occupait: "betöltötte, viselte (tisztséget)",
      "siège": "szék; itt püspöki szék",
      quoique: "noha, bár",
      "en aucune manière": "semmiképpen, egyáltalán nem",
      bruits: "zajok; itt szóbeszéd",
      propos: "megjegyzések, beszéd",
      "diocèse": "egyházmegye"
    },
    de: {
      unruhigen: "nyugtalan",
      "träumen": "álmok",
      erwachte: "felébredt",
      ungeheueren: "szörnyű, hatalmas",
      ungeziefer: "féreg, kártevő",
      verwandelt: "átváltozott",
      panzerartig: "páncélszerű",
      "gewölbten": "domború, boltozatos",
      "bogenförmigen": "ív alakú"
    },
    ja: {
      "吾輩": "én (régies, nagyképű megszólalás)",
      "名前": "név",
      "生れた": "született",
      "とんと": "(tagadással) egyáltalán nem",
      "見当": "elképzelés, sejtés; 見当がつかぬ: fogalma sincs",
      "薄暗い": "félhomályos, borongós",
      "記憶": "emlékezet; 記憶している: emlékszik"
    }
  }
};

export default hu;
