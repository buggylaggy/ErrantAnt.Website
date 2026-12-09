import type { Dictionary } from "./en";

const fi: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: opi kieliä lukemalla",
    homeDescription: "Lukusovellus kielenoppijoille: se laskee jokaisen kohtaamasi sanan ja säilyttää lauseet, joissa kohtasit sen.",
    privacyTitle: "Tietosuojakäytäntö · Errant Ant",
    privacyDescription: "Errant Ant -sovelluksen tietosuojakäytäntö.",
    socialAlt: "Errant Ant: Opi kieliä lukemalla, maalauksen päällä, jossa avoin kirja lepää kirjaston pöydällä"
  },
  nav: {
    home: "Errant Antin etusivu",
    tryPage: "Kokeile sivua",
    features: "Ominaisuudet",
    languages: "Kielet",
    privacy: "Tietosuoja",
    getOnSteam: "Hanki Steamista",
    language: "Kieli"
  },
  store: {
    getItOn: "Saatavilla:",
    demo: "Kokeile ilmaista demoa",
    microsoftAlt: "Hanki se Microsoftilta",
    platforms: "Windows, macOS ja Linux Steamissa · Windows Microsoft Storessa"
  },
  hero: {
    eyebrow: "Lukusovellus kielenoppijoille",
    tagline: "Opi kieliä lukemalla.",
    lede: "Lue omia kirjojasi kielellä, jota opettelet. Errant Ant laskee jokaisen kohtaamasi ja jokaisen hakemasi sanan ja värittää jokaisen sen mukaan, kuinka hyvin todella osaat sen. Ei muistikortteja, ei arvosanoja, joista pitää kirjaa."
  },
  try: {
    eyebrow: "Kokeile sivua",
    title: "Näe, mitä osaat, lukiessasi.",
    intro: "Sanat, joita vielä tarvitset, erottuvat; osaamasi haalistuvat pois. Avaa värillisen sanan sanapaneeli napsauttamalla sitä ja kerro sitten, miten meni.",
    tabsLabel: "Kirjan kieli",
    countedAs: "laskettu sanaksi {0}",
    howDidYouDo: "Miten meni?"
  },
  app: {
    knownOf: "tunnettu · {0} / {1}",
    meaning: "Merkitys",
    metIn: "Kohdattu täällä",
    didNotKnowIt: "En tiennyt",
    knewIt: "Tiesin",
    mastered: "Hallittu"
  },
  loop: {
    eyebrow: "Näin se toimii",
    title: "Oppimista, joka hoitaa itse itsensä.",
    intro: "Ei korttipakkoja koottavaksi eikä painikkeita arviointiin. Lukeminen on harjoitusta; Errant Ant pitää kirjaa.",
    steps: [
      { title: "Lue", text: "Avaa oma EPUB-, PDF-, TXT- tai Markdown-kirjasi tai ilmainen kirja Project Gutenbergista. Käännä sivua, niin jokainen sen sana lasketaan kohdatuksi." },
      { title: "Hae", text: "Napsauta sanaa tai vedä fraasin yli, niin saat sen sanapaneelin: oman merkityksesi, offline-sanakirjat, käännöksen ja jokaisen lauseen, jossa olet kohdannut sen." },
      { title: "Katso sen haalistuvan", text: "Sanat, jotka ymmärrät ilman apua, menettävät värinsä. Ne, joita vielä tarvitset, erottuvat, joten seuraava sivu näyttää, mihin katsoa." }
    ]
  },
  features: {
    eyebrow: "Ominaisuudet",
    title: "Tehty ihmisille, jotka lukevat.",
    items: {
      start: {
        eyebrow: "Aloitussivu",
        title: "Oma työpöytäsi.",
        text: "Kirja, jota luet, sanat, joita opettelet, ja taulut, joita rakennat, ruutuina maalatulla sivulla. Kiinnitä se, mikä on tärkeää, ja järjestä kaikki haluamallasi tavalla.",
        alt: "Errant Antin aloitussivu: ruudut kirjoille, sanoille ja tauluille maalauksen päällä"
      },
      reader: {
        eyebrow: "Lukunäkymä ja sanapaneeli",
        title: "Selkeät sivut ja paneeli jokaiselle sanalle.",
        text: "Sivuittaista lukemista valitsemallasi fontilla, koolla ja välistyksellä. Napsauta sanaa, niin näet, kuinka hyvin osaat sen, oman merkityksesi, sanakirjat sanan omalla kielellä ja englanniksi sekä lauseet, joissa olet kohdannut sen.",
        alt: "Kirja auki Errant Antin lukunäkymässä, värillisiä sanoja ja sanapaneeli vieressä"
      },
      translate: {
        eyebrow: "Käännä",
        title: "Käännös, joka pysyy luonasi.",
        text: "Offline-käännöspaketit toimivat omalla tietokoneellasi. Yhdistä oma tekoälysi, niin sanat käännetään sen mukaan, miten niitä lauseessa käytetään. Macilla voit hakea tekstiä mistä tahansa sovelluksesta pikanäppäimellä.",
        alt: "Errant Antin Käännä-paneeli, jossa on lause ja sen käännös"
      },
      vocabulary: {
        eyebrow: "Sanasto ja Fraasit",
        title: "Kaikki, mitä olet kohdannut, järjestyksessä.",
        text: "Jokainen sana ja fraasi lukuineen, lajiteltuna sen mukaan, kuinka hyvin osaat sen, milloin lisäsit sen tai milloin viimeksi hait sitä. Tuo omat listasi tekstistä, CSV:stä tai TSV:stä.",
        alt: "Sanasto-sivu, jossa näkyvät sanat ja kuinka hyvin kukin tunnetaan"
      },
      map: {
        eyebrow: "Kartta",
        title: "Taulut sille, miten sanat liittyvät toisiinsa.",
        text: "Aseta sanoja, muistiinpanoja, kuvia ja kynänvetoja loputtomille tauluille kerroksittain, linkitä toisiinsa liittyvät sanat ja jaa taulu tiedostona.",
        alt: "Kartta-taulu, jossa sanat on linkitetty juuriensa ympärille"
      }
    },
    extras: [
      { title: "Offline-sanakirjat", text: "Wikisanakirja jokaisella kielellä ja englanniksi, Open English WordNet, JMdict ja CC-CEDICT, ladattuina, kun otat ne käyttöön." },
      { title: "Oma tekoälysi, jos haluat", text: "Yhdistä OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq tai paikallinen palvelin, niin voit kääntää asiayhteydessä, luoda tasollesi sopivaa luettavaa ja kuulla luonnollisia ääniä." },
      { title: "Synkronointi omilla ehdoillasi", text: "Pidä kirjastosi ajan tasalla eri tietokoneilla valitsemasi WebDAV-palvelimen kautta. Ei tiliä meillä." },
      { title: "Ei tiliä, ei mainoksia", text: "Kirjasi ja oppimisesi pysyvät tietokoneellasi. Ei mitään rekisteröitävää, ei mitään, mikä seuraisi sinua." }
    ]
  },
  languages: {
    eyebrow: "Kielet",
    title: "Lue {0} kielellä. Käytä sitä niillä kaikilla.",
    text: "Kirjat millä tahansa näistä kielistä lasketaan sana sanalta, myös kiina ja japani, ja itse sovellus puhuu niitä kaikkia."
  },
  getIt: {
    title: "Seuraava kirjasi odottaa.",
    text: "Aloita ilmaisella demolla tai tuo koko kirjastosi."
  },
  footer: {
    tagline: "Opi kieliä lukemalla.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Tietosuojakäytäntö",
    contact: "Yhteystiedot"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Tietosuojakäytäntö",
    effective: "Voimassa 9.12.2026 alkaen",
    englishPrevails: "Tämä on käännös. Jos se poikkeaa englanninkielisestä versiosta, sovelletaan englanninkielistä versiota.",
    promiseTitle: "Emme kerää henkilötietoja.",
    promiseText: "Errant Ant ei vaadi tiliä, eikä se sisällä analytiikkaa, mainontaa, seurantaa tai kaatumisraportointia. Ainoa palvelimemme on ilmaisen tekoälykäännöksen palvelin, joka vastaanottaa vain sanat, jotka pyydät sitä kääntämään, eikä säilytä mitään, mikä tunnistaa sinut.",
    sections: [
      {
        title: "Laitteellesi tallennetut tiedot",
        paragraphs: [
          "Kirjasi, lukemisen edistyminen, sanastosi, muistiinpanosi, taulusi ja asetuksesi, mukaan lukien antamasi API-avaimet, tallennetaan laitteellesi. Niitä ei lähetetä meille. Sanakirjahaut ja offline-käännökset suoritetaan laitteellasi."
        ]
      },
      {
        title: "Internet-ominaisuudet, joita päätät käyttää",
        paragraphs: ["Errant Ant muodostaa yhteyden internetiin vain, kun käytät ominaisuutta, joka tarvitsee sitä:"],
        items: [
          "**Project Gutenberg** ja sen peilipalvelimet, kun selaat sen luetteloa tai lataat kirjan.",
          "**GitHub**, kun lataat sanakirjan tai käännöspaketin.",
          "**Ilmainen tekoälykäännös** (Steam-versiot). Kun käännät sanan tai lyhyen ilmauksen ilman omaa tekoälyyhteyttä, sana ja sen kaksi kieltä, ei koskaan sen lausetta, lähetetään Cloudflaressa toimivalle käännöspalvelimellemme yhdessä Steamin tiketin kanssa, joka osoittaa, että sovellus on peräisin Steamista. Palvelin tarkistaa tiketin itse ottamatta yhteyttä Valveen ja hävittää sen ja vastaa sitten sanojen ja niiden käännösten jaetusta varastosta tai kysyy OpenRouterilta, joka lähettää pyynnön vain tekoälypalveluntarjoajille, jotka eivät säilytä tietoja. Emme tallenna tikettiä, Steam-tunnustasi emmekä IP-osoitettasi; Cloudflare näkee IP-osoitteesi kuten minkä tahansa pyynnön yhteydessä ja käyttää sitä vain rajoittaakseen, kuinka usein yhdestä osoitteesta voi kysyä. Voit kytkeä sen pois päältä kohdassa Asetukset → Käännös.",
          "**Yhdistämäsi tekoälypalvelut.** Jos lisäät oman API-avaimesi OpenAI:lle, Anthropicille, OpenRouterille, Google Geminille, DeepSeekille, Groqille tai muulle yhteensopivalle palvelimelle ja käytät tekoälyominaisuutta, kuten Käännä tekoälyllä, Luo tai luonnolliset äänet, ominaisuuden tarvitsema teksti (esimerkiksi sana ja sen lause, tekstikatkelma tai aiheesi) lähetetään laitteeltasi suoraan kyseiselle palveluntarjoajalle omalla tililläsi ja sen ehtojen mukaisesti. Jos yhdistät tietokoneellasi olevan Claude Coden tai Codexin, Errant Ant välittää pyynnön kyseiselle ohjelmalle, joka lähettää sen omalle palveluntarjoajalleen. Me emme koskaan vastaanota sitä.",
          "**Synkronointi.** Jos lisäät WebDAV-palvelimen, kirjastosi kopioidaan kyseiselle palvelimelle ja sieltä takaisin. Palvelimen valitset ja sitä hallitset sinä."
        ],
        after: "Nämä palvelut vastaanottavat sen, mitä mikä tahansa internetpyyntö sisältää, kuten IP-osoitteesi, ja käsittelevät sitä omien tietosuojakäytäntöjensä mukaisesti."
      },
      {
        title: "Järjestelmähaku macOS:ssä",
        paragraphs: [
          "Jos otat järjestelmähaun käyttöön, Errant Ant lukee valitsemasi tekstin tai valitsemasi näytön osan vain, kun painat sen pikanäppäintä, ja tunnistaa tekstin Applen laitteella toimivalla Vision-kehyksellä. macOS pyytää sinulta Käyttöapu- ja Näytön tallennus -luvat, joita se tarvitsee. Se, mitä luetaan, pysyy laitteellasi, ellet sen jälkeen käytä tekoälyominaisuutta edellä kuvatulla tavalla."
        ]
      },
      {
        title: "Ostot",
        paragraphs: [
          "Steam ja Microsoft Store hoitavat ostot ja lataukset omien tietosuojakäytäntöjensä mukaisesti. Errant Ant ei saa niiltä maksu- tai tilitietoja. Microsoft Storen versio kysyy kaupalta vain, onko täysversio ostettu."
        ]
      },
      {
        title: "Tietojesi poistaminen",
        paragraphs: [
          "Voit poistaa kirjastosi ja oppimistietosi milloin tahansa kohdassa Asetukset → Tietoja → Nollaa kaikki tiedot, kytkeä ilmaisen tekoälykäännöksen pois päältä kohdassa Asetukset → Käännös sekä poistaa API-avaimet ja synkronointipalvelimet Asetuksista. Jos haluat poistaa kaiken, myös ladatut sanakirjat ja käännöspaketit, poista Errant Antin asennus ja poista sen datakansio. Lisäämälläsi synkronointipalvelimella olevat kopiot säilyvät siellä, kunnes poistat ne."
        ]
      },
      {
        title: "Muutokset tähän käytäntöön",
        paragraphs: ["Voimme päivittää tätä käytäntöä. Muutokset julkaistaan tällä sivulla uuden voimaantulopäivän kanssa."]
      }
    ],
    contactTitle: "Ota yhteyttä",
    contactText: "Kysymyksiä tästä käytännöstä:"
  },
  tools: {
    meta: {
      title: "Errant Tools: kuvakaappaukset, teksti kuvista, sanahaku ja leikepöydän historia",
      description: "Neljä näppäintä kaikkeen, mitä näytölläsi on: ota ja kiinnitä kuvakaappauksia, lue kuvien teksti, hae sanoja ja säilytä kaikki, mitä kopioit.",
      privacyTitle: "Tietosuojakäytäntö · Errant Tools",
      privacyDescription: "Errant Tools -sovelluksen tietosuojakäytäntö."
    },
    nav: {
      home: "Errant Toolsin etusivu",
      keys: "Näppäimet",
      plans: "Ilmainen ja Pro",
      products: "Tuotteet"
    },
    hero: {
      eyebrow: "Errant Antin tekijöiltä",
      tagline: "Neljä näppäintä kaikkeen, mitä näytölläsi on.",
      lede: "Ota ja kiinnitä kuvakaappauksia, lue kuvien teksti, hae sanoja ja säilytä kaikki, mitä kopioit. Omalla tietokoneellasi, ilman verkkoa.",
      storeSoon: "Tulossa pian Microsoft Storeen",
      inErrantAnt: "Mukana Errant Antissa Steamissa",
      platforms: "Windows Microsoft Storessa · macOS:ssä ja Linuxissa työkalut tulevat Errant Antin mukana"
    },
    keys: {
      title: "Jokaiselle oma näppäin",
      text: "Paina sitä missä tahansa sovelluksessa. Nämä ovat oletusnäppäimet; vaihda ne milloin haluat.",
      play: "Näytä {0}",
      list: [
        { key: "F1", name: "Kuvakaappaus", text: "Valitse ikkuna tai alue, merkitse se kynällä, laatikolla tai nuolella ja kopioi, tallenna tai kiinnitä se kaiken muun päälle." },
        { key: "F2", name: "Lue teksti", text: "Valitse mikä tahansa näytön kohta, jossa on tekstiä, kuva, video tai lukittu asiakirja, ja sanat kopioidaan liitettäviksi." },
        { key: "F3", name: "Hae", text: "Valitse sana missä tahansa sovelluksessa, niin sen merkitys tulee viereen tietokoneellasi olevista sanakirjoista." },
        { key: "F4", name: "Leikepöytä", text: "Kaikki, mitä kopioit, tekstit, kuvat ja tiedostot, tallessa ja haettavissa, yhden näppäimen päässä uudesta liittämisestä." }
      ]
    },
    preview: {
      before: "Le ",
      word: "papillon",
      after: " se pose sur la fleur.",
      meaning: "perhonen",
      meaningLabel: "Merkitys",
      auto: "Automaattinen",
      language: "Suomi",
      copied: "Teksti kopioitu",
      manager: "Leikepöydän hallinta",
      search: "Hae kopioista",
      secondsAgo: "{0} s sitten",
      minutesAgo: "{0} min sitten",
      text: "Teksti",
      images: "Kuvat",
      files: "Tiedostot"
    },
    shots: {
      title: "Käytössä",
      alt: [
        "Ranskankielisen sivun alue merkittynä kehyksellä, nuolella, hymiöllä ja muistiinpanolla",
        "Ranskankielisen sivun kappale valittuna, sen teksti kopioitu",
        "Valitun ranskalaisen sanan ”explique” merkitys, muoto ja esimerkit",
        "Leikepöydän hallinta ranskankielisen sivun päällä: kopioitua tekstiä, kuvakaappauksia ja tiedosto"
      ]
    },
    plans: {
      title: "Ilmainen, ja Pro kun haluat enemmän",
      free: "Ilmainen",
      freeNote: "Ei tiliä, ei verkkoa",
      freeItems: [
        "Kuvakaappaukset kopioitavaksi, tallennettavaksi ja kiinnitettäviksi, enintään 3 kiinnitettyä kerralla",
        "Kynä, laatikko ja nuoli yhdellä värillä",
        "Sanahaku offline-sanakirjoista",
        "20 viimeisintä kopiota: tekstit, kuvat ja tiedostot, hakutoiminnolla"
      ],
      pro: "Pro",
      proNote: "Yksi ostos, pysyvästi sinun",
      proItems: [
        "Kaikki piirtotyökalut, värit, viivanleveydet ja teksti; rajattomasti kiinnitettyjä",
        "Lue teksti kuvista (F2 ja kuvakaappauksissa)",
        "Käännöspaketit kokonaisille lauseille, ilman verkkoa",
        "Leikepöydän kiinnitykset, muistiinpanot ja pidempi historia",
        "Läpikuultavat ikkunat ja värimaailmat"
      ],
      unlock: "Avaa Pro sovelluksessa Microsoft Storen kautta."
    },
    ant: {
      text: "Opetteletko kieltä? **Errant Antissa** on kaikki työkalut valmiina sekä lukuohjelma, joka muistaa osaamasi sanat.",
      link: "Tutustu Errant Antiin"
    },
    footer: {
      tagline: "Neljä näppäintä kaikkeen, mitä näytölläsi on.",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "Tietosuojakäytäntö",
      effective: "Voimassa 7.12.2026 alkaen",
      promiseTitle: "Emme kerää henkilötietoja.",
      promiseText: "Errant Tools ei vaadi tiliä, eikä se sisällä analytiikkaa, mainontaa, seurantaa, kaatumisraportointia tai tekoälyä. Kuvakaappauksesi, sovelluksen lukema teksti, sanahakusi ja leikepöydän historiasi pysyvät laitteellasi.",
      sections: [
        {
          title: "Laitteellesi tallennetut tiedot",
          paragraphs: [
            "Leikepöydän historiasi (kopioimasi tekstit, kuvat ja tiedostot), sen muistiinpanot, hakuhistoriasi ja asetuksesi tallennetaan Errant Toolsin omaan datakansioon laitteellasi, erillään Errant Antin tiedoista. Tallentamasi kuvakaappaukset menevät Kuvat-kansioosi (macOS:ssä sinne, minne järjestelmä tallentaa omat kuvakaappauksensa), ja kiinnitetyt kuvakaappaukset pysyvät vain näytölläsi, kunnes suljet ne. Mitään tästä ei lähetetä meille."
          ]
        },
        {
          title: "Näytön ja leikepöydän lukeminen",
          paragraphs: [
            "Errant Tools katsoo näyttöä vain, kun painat sen kuvakaappaus- tai tekstinlukunäppäintä, ja lukee valitsemasi tekstin vain, kun painat sen hakunäppäintä. Kuvien teksti tunnistetaan laitteellasi sovelluksen mukana tulevilla malleilla. Kun leikepöydän hallinta on päällä, se säilyttää kopioimasi; voit tyhjentää historian milloin tahansa tai antaa sen tyhjentyä aikataulun mukaan. macOS:ssä järjestelmä pyytää sinulta Käyttöapu- ja Näytön tallennus -luvat, joita nämä tarvitsevat."
          ]
        },
        {
          title: "Internet",
          paragraphs: [
            "Errant Tools muodostaa internetyhteyden vain ladatakseen valitsemasi sanakirjat ja käännöspaketit **GitHubista**, joka vastaanottaa sen, mitä mikä tahansa internetpyyntö sisältää, kuten IP-osoitteesi, ja käsittelee sitä oman tietosuojakäytäntönsä mukaisesti. Sanahaut ja käännökset toimivat sen jälkeen laitteellasi."
          ]
        },
        {
          title: "Ostot",
          paragraphs: [
            "Microsoft Store hoitaa lataukset ja Pro-oston oman tietosuojakäytäntönsä mukaisesti. Errant Tools kysyy Storelta vain, onko Pro avattu, eikä saa maksu- tai tilitietoja."
          ]
        },
        {
          title: "Tietojesi poistaminen",
          paragraphs: [
            "Voit tyhjentää leikepöydän historian sovelluksessa milloin tahansa. Jos haluat poistaa kaiken, myös ladatut sanakirjat ja käännöspaketit, poista Errant Toolsin asennus ja poista sen datakansio."
          ]
        },
        {
          title: "Muutokset tähän käytäntöön",
          paragraphs: ["Voimme päivittää tätä käytäntöä. Muutokset julkaistaan tällä sivulla uuden voimaantulopäivän kanssa."]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
  },
  meanings: {
    en: {
      universally: "yleisesti; kaikkien mielestä",
      acknowledged: "tunnustettu todeksi",
      possession: "omistaminen; hallussapito",
      fortune: "suuri omaisuus, paljon rahaa",
      "in want of": "jonkin tarpeessa; vailla",
      neighbourhood: "naapurusto ja sen asukkaat",
      surrounding: "ympäröivä",
      rightful: "oikeutettu, oikeuden mukaan kuuluva",
      property: "omaisuus; jonkun omistama asia"
    },
    fr: {
      "évêque": "piispa",
      vieillard: "vanha mies",
      environ: "noin, suunnilleen (luvun yhteydessä)",
      occupait: "hoiti (virkaa), oli (virassa)",
      "siège": "istuin; tässä piispanistuin",
      quoique: "vaikka",
      "en aucune manière": "ei millään tavalla",
      bruits: "äänet; tässä huhut",
      propos: "puheet, huomautukset",
      "diocèse": "hiippakunta"
    },
    de: {
      unruhigen: "levottomat",
      "träumen": "unet",
      erwachte: "heräsi",
      ungeheueren: "hirviömäinen, valtava",
      ungeziefer: "syöpäläinen",
      verwandelt: "muuttunut, muuttanut muotoaan",
      panzerartig: "panssarimainen",
      "gewölbten": "kupera, holvimainen",
      "bogenförmigen": "kaarenmuotoinen"
    },
    ja: {
      "吾輩": "minä (vanhahtava, mahtipontinen tapa sanoa)",
      "名前": "nimi",
      "生れた": "syntyi",
      "とんと": "(kiellon kanssa) ei lainkaan",
      "見当": "aavistus, arvaus; 見当がつかぬ: ei olla aavistustakaan",
      "薄暗い": "hämärä, synkkä",
      "記憶": "muisti; 記憶している: muistaa"
    }
  }
};

export default fi;
