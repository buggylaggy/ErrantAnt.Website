import type { Dictionary } from "./en";

const de: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: Sprachen lernen durch Lesen",
    homeDescription: "Eine Lese-App für Sprachlernende, die jedes Wort zählt, dem du begegnest, und die Sätze aufbewahrt, in denen du ihm begegnet bist.",
    privacyTitle: "Datenschutzerklärung · Errant Ant",
    privacyDescription: "Die Datenschutzerklärung der App Errant Ant.",
    socialAlt: "Errant Ant: Sprachen lernen durch Lesen, über dem Gemälde eines aufgeschlagenen Buchs auf einem Bibliothekstisch"
  },
  nav: {
    home: "Errant Ant – Startseite",
    tryPage: "Eine Seite ausprobieren",
    features: "Funktionen",
    languages: "Sprachen",
    privacy: "Datenschutz",
    getOnSteam: "Jetzt auf Steam",
    language: "Sprache"
  },
  store: {
    getItOn: "Jetzt auf",
    demo: "Kostenlose Demo testen",
    microsoftAlt: "Aus dem Microsoft Store herunterladen",
    platforms: "Windows, macOS und Linux auf Steam · Windows im Microsoft Store"
  },
  hero: {
    eyebrow: "Eine Lese-App für Sprachlernende",
    tagline: "Sprachen lernen durch Lesen.",
    lede: "Lies deine eigenen Bücher in der Sprache, die du lernst. Errant Ant zählt jedes Wort, dem du begegnest, und jedes Wort, das du nachschlägst, und färbt jedes danach, wie gut du es wirklich kennst. Keine Karteikarten, keine Bewertungen, die du pflegen musst."
  },
  try: {
    eyebrow: "Eine Seite ausprobieren",
    title: "Sieh beim Lesen, was du schon weißt.",
    intro: "Wörter, die du noch brauchst, stechen hervor; die, die du kennst, verblassen. Klicke auf ein farbiges Wort, um es im Wortfenster zu öffnen, und sag ihm dann, wie es lief.",
    tabsLabel: "Sprache des Buchs",
    countedAs: "gezählt als {0}",
    howDidYouDo: "Wie lief es?"
  },
  app: {
    knownOf: "bekannt · {0} von {1}",
    meaning: "Bedeutung",
    metIn: "Gelesen in",
    didNotKnowIt: "Nicht gewusst",
    knewIt: "Gewusst",
    mastered: "Beherrscht"
  },
  loop: {
    eyebrow: "So funktioniert es",
    title: "Lernen, das von selbst Buch führt.",
    intro: "Keine Kartenstapel zum Anlegen, keine Knöpfe zum Bewerten. Das Lesen ist die Übung; Errant Ant führt Buch.",
    steps: [
      { title: "Lesen", text: "Öffne dein eigenes Buch als EPUB, PDF, TXT oder Markdown oder ein kostenloses aus dem Projekt Gutenberg. Blättere um, und jedes Wort auf der Seite zählt als gelesen." },
      { title: "Nachschlagen", text: "Klicke auf ein Wort oder ziehe über eine Wendung, um das Wortfenster dazu zu öffnen: deine Bedeutung, Offline-Wörterbücher, eine Übersetzung und jeden Satz, in dem du darauf gestoßen bist." },
      { title: "Verblassen sehen", text: "Wörter, die du ohne Hilfe verstehst, verlieren ihre Farbe. Die, die du noch brauchst, stechen hervor, und so zeigt dir die nächste Seite, wohin du schauen solltest." }
    ]
  },
  features: {
    eyebrow: "Funktionen",
    title: "Gemacht für Menschen, die lesen.",
    items: {
      start: {
        eyebrow: "Startseite",
        title: "Ein Schreibtisch nur für dich.",
        text: "Das Buch, das du gerade liest, die Wörter, die du lernst, und die Tafeln, die du baust, als Kacheln auf einer gemalten Seite. Hefte an, was dir wichtig ist, und ordne es so an, wie du willst.",
        alt: "Die Startseite von Errant Ant: Kacheln für Bücher, Wörter und Tafeln über einem Gemälde"
      },
      reader: {
        eyebrow: "Lesen und Wortfenster",
        title: "Klare Seiten und ein Fenster für jedes Wort.",
        text: "Seitenweises Lesen in Schriftart, Größe und Abständen deiner Wahl. Klicke auf ein Wort und sieh, wie gut du es kennst, deine eigene Bedeutung, Wörterbücher in seiner Sprache und auf Englisch und die Sätze, in denen du ihm begegnet bist.",
        alt: "Ein aufgeschlagenes Buch in Errant Ant mit farbigen Wörtern und dem Wortfenster daneben"
      },
      translate: {
        eyebrow: "Übersetzen",
        title: "Übersetzung, die bei dir bleibt.",
        text: "Offline-Übersetzungspakete laufen auf deinem Computer. Verbinde deine eigene KI, und Wörter werden so übersetzt, wie sie im Satz verwendet werden. Auf dem Mac schlägst du Text in jeder App per Tastenkürzel nach.",
        alt: "Der Bereich Übersetzen in Errant Ant mit einem Satz und seiner Übersetzung"
      },
      vocabulary: {
        eyebrow: "Wortschatz und Wendungen",
        title: "Alles, was dir begegnet ist, geordnet.",
        text: "Jedes Wort und jede Wendung mit ihren Zählungen, sortiert danach, wie gut du sie kennst, wann du sie hinzugefügt oder wann du sie zuletzt nachgeschlagen hast. Bring deine eigenen Listen als Text, CSV oder TSV mit.",
        alt: "Die Seite Wortschatz mit Wörtern und wie gut jedes davon bekannt ist"
      },
      map: {
        eyebrow: "Karte",
        title: "Tafeln dafür, wie Wörter zusammenhängen.",
        text: "Lege Wörter, Notizen, Bilder und Stiftstriche in Ebenen auf endlosen Tafeln aus, verknüpfe verwandte Wörter und teile eine Tafel als Datei.",
        alt: "Eine Tafel auf der Karte mit Wörtern, die um ihre Wurzeln herum verknüpft sind"
      }
    },
    extras: [
      { title: "Offline-Wörterbücher", text: "Wiktionary in jeder Sprache und auf Englisch, Open English WordNet, JMdict und CC-CEDICT, heruntergeladen, sobald du sie einschaltest." },
      { title: "Deine eigene KI, wenn du willst", text: "Verbinde OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq oder einen lokalen Server, um im Kontext zu übersetzen, Lesetexte auf deinem Niveau zu generieren und natürliche Stimmen zu hören." },
      { title: "Synchronisierung zu deinen Bedingungen", text: "Halte deine Bibliothek auf allen Computern auf demselben Stand, über einen WebDAV-Server deiner Wahl. Kein Konto bei uns." },
      { title: "Kein Konto, keine Werbung", text: "Deine Bücher und dein Lernen bleiben auf deinem Computer. Nichts, wofür du dich anmelden musst, nichts, was dich verfolgt." }
    ]
  },
  languages: {
    eyebrow: "Sprachen",
    title: "Lies in {0} Sprachen. Nutze die App in jeder davon.",
    text: "Bücher in jeder dieser Sprachen werden Wort für Wort gezählt, Chinesisch und Japanisch eingeschlossen, und die App selbst spricht jede davon."
  },
  getIt: {
    title: "Dein nächstes Buch wartet schon.",
    text: "Fang mit der kostenlosen Demo an oder bring deine ganze Bibliothek mit."
  },
  footer: {
    tagline: "Sprachen lernen durch Lesen.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Datenschutzerklärung",
    contact: "Kontakt"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Datenschutzerklärung",
    effective: "Gültig ab 9. Dezember 2026",
    englishPrevails: "Dies ist eine Übersetzung. Weicht sie von der englischen Fassung ab, gilt die englische Fassung.",
    promiseTitle: "Wir erheben keine personenbezogenen Daten.",
    promiseText: "Errant Ant braucht kein Konto und enthält keine Analyse, keine Werbung, kein Tracking und keine Absturzberichte. Unser einziger Server ist der für die kostenlose KI-Übersetzung, der nur die Wörter empfängt, die du übersetzen lassen möchtest, und nichts aufbewahrt, was dich identifiziert.",
    sections: [
      {
        title: "Auf deinem Gerät gespeicherte Daten",
        paragraphs: [
          "Deine Bücher, dein Lesefortschritt, dein Wortschatz, deine Notizen, Tafeln und Einstellungen, einschließlich aller API-Schlüssel, die du eingibst, werden auf deinem Gerät gespeichert. Sie werden nicht an uns gesendet. Wörterbuchabfragen und Offline-Übersetzungen laufen auf deinem Gerät."
        ]
      },
      {
        title: "Internetfunktionen, die du selbst wählst",
        paragraphs: ["Errant Ant verbindet sich nur dann mit dem Internet, wenn du eine Funktion nutzt, die es braucht:"],
        items: [
          "**Projekt Gutenberg** und seine Spiegelserver, wenn du seinen Katalog durchsuchst oder ein Buch herunterlädst.",
          "**GitHub**, wenn du ein Wörterbuch oder ein Übersetzungspaket herunterlädst.",
          "**Kostenlose KI-Übersetzung** (Steam-Versionen). Wenn du ein Wort oder eine kurze Wendung ohne eigene KI-Verbindung übersetzt, werden das Wort und seine beiden Sprachen, nie sein Satz, an unseren Übersetzungsserver bei Cloudflare gesendet, zusammen mit einem Ticket von Steam, das zeigt, dass die App von Steam stammt. Der Server prüft das Ticket selbst, ohne Valve zu kontaktieren, und verwirft es und antwortet dann aus einem gemeinsamen Bestand von Wörtern und ihren Übersetzungen oder fragt OpenRouter, das die Anfrage nur an KI-Anbieter sendet, die keine Daten aufbewahren. Wir speichern weder das Ticket noch deine Steam-ID noch deine IP-Adresse; Cloudflare sieht deine IP-Adresse wie bei jeder Anfrage und nutzt sie nur, um zu begrenzen, wie oft eine Adresse anfragen kann. Du kannst sie unter Einstellungen → Übersetzung ausschalten.",
          "**KI-Dienste, die du verbindest.** Wenn du deinen eigenen API-Schlüssel für OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq oder einen anderen kompatiblen Server hinzufügst und eine KI-Funktion nutzt, etwa Mit KI übersetzen, Generieren oder natürliche Stimmen, wird der Text, den diese Funktion braucht (zum Beispiel ein Wort und sein Satz, eine Textpassage oder dein Thema), direkt von deinem Gerät an diesen Anbieter gesendet, unter deinem Konto und zu dessen Bedingungen. Wenn du Claude Code oder Codex auf deinem Computer verbindest, übergibt Errant Ant die Anfrage an dieses Programm, das sie an seinen Anbieter sendet. Wir erhalten sie nie.",
          "**Synchronisierung.** Wenn du einen WebDAV-Server hinzufügst, wird deine Bibliothek auf diesen Server und von ihm kopiert; du wählst ihn aus und hast ihn unter deiner Kontrolle."
        ],
        after: "Diese Dienste erhalten, was jede Internetanfrage mit sich bringt, etwa deine IP-Adresse, und behandeln es nach ihren eigenen Datenschutzerklärungen."
      },
      {
        title: "Systemweites Nachschlagen unter macOS",
        paragraphs: [
          "Wenn du Systemweites Nachschlagen einschaltest, liest Errant Ant den Text, den du markiert hast, oder den Bildschirmbereich, den du auswählst, nur dann, wenn du das zugehörige Tastenkürzel drückst, und erkennt Text mit Apples Vision-Framework direkt auf dem Gerät. macOS fragt dich nach den Berechtigungen für Bedienungshilfen und Bildschirmaufnahme, die dafür nötig sind. Was dabei gelesen wird, bleibt auf deinem Gerät, es sei denn, du nutzt danach eine KI-Funktion wie oben beschrieben."
        ]
      },
      {
        title: "Käufe",
        paragraphs: [
          "Steam und der Microsoft Store wickeln Käufe und Downloads nach ihren eigenen Datenschutzerklärungen ab. Errant Ant erhält von ihnen keine Zahlungs- oder Kontoinformationen. Die Version aus dem Microsoft Store fragt den Store nur, ob die Vollversion gekauft wurde."
        ]
      },
      {
        title: "Deine Daten löschen",
        paragraphs: [
          "Du kannst deine Bibliothek und deine Lerndaten jederzeit unter Einstellungen → Über → Alle Daten zurücksetzen löschen, die kostenlose KI-Übersetzung unter Einstellungen → Übersetzung ausschalten und API-Schlüssel und Synchronisierungsserver in den Einstellungen entfernen. Um alles zu entfernen, einschließlich heruntergeladener Wörterbücher und Übersetzungspakete, deinstalliere Errant Ant und lösche seinen Datenordner. Kopien auf einem Synchronisierungsserver, den du hinzugefügt hast, bleiben dort, bis du sie löschst."
        ]
      },
      {
        title: "Änderungen dieser Erklärung",
        paragraphs: ["Wir können diese Erklärung aktualisieren. Änderungen werden auf dieser Seite mit einem neuen Gültigkeitsdatum veröffentlicht."]
      }
    ],
    contactTitle: "Kontakt",
    contactText: "Fragen zu dieser Erklärung:"
  },
  tools: {
    meta: {
      title: "Errant Tools: Bildschirmfotos, Text aus Bildern, Nachschlagen und Zwischenablage-Verlauf",
      description: "Vier Tasten für alles auf deinem Bildschirm: Bildschirmfotos aufnehmen und anheften, Text in Bildern lesen, Wörter nachschlagen und alles behalten, was du kopierst.",
      privacyTitle: "Datenschutzerklärung · Errant Tools",
      privacyDescription: "Die Datenschutzerklärung der App Errant Tools."
    },
    nav: {
      home: "Errant Tools Startseite",
      keys: "Tasten",
      plans: "Kostenlos und Pro",
      products: "Produkte"
    },
    hero: {
      eyebrow: "Von den Machern von Errant Ant",
      tagline: "Vier Tasten für alles auf deinem Bildschirm.",
      lede: "Bildschirmfotos aufnehmen und anheften, Text in Bildern lesen, Wörter nachschlagen und alles behalten, was du kopierst. Auf deinem Computer, offline.",
      storeSoon: "Bald im Microsoft Store",
      inErrantAnt: "In Errant Ant auf Steam enthalten",
      platforms: "Windows im Microsoft Store · unter macOS und Linux sind die Tools in Errant Ant enthalten"
    },
    keys: {
      title: "Eine Taste für jedes",
      text: "Drück sie in jeder App. Das sind die Tasten, mit denen es startet; ändere sie, wann immer du willst.",
      play: "{0} zeigen",
      list: [
        { key: "F1", name: "Bildschirmfoto", text: "Wähle ein Fenster oder einen Bereich, markiere ihn mit Stift, Rahmen oder Pfeil und kopiere, speichere oder hefte ihn über allem anderen an." },
        { key: "F2", name: "Text lesen", text: "Wähle einen beliebigen Bildschirmbereich mit Text, ein Bild, ein Video, ein geschütztes Dokument, und die Wörter werden kopiert, bereit zum Einfügen." },
        { key: "F3", name: "Nachschlagen", text: "Markiere ein Wort in einer beliebigen App, und seine Bedeutung erscheint daneben, aus Wörterbüchern auf deinem Computer." },
        { key: "F4", name: "Zwischenablage", text: "Alles, was du kopierst, Text, Bilder und Dateien, bleibt erhalten und durchsuchbar, nur eine Taste davon entfernt, wieder eingefügt zu werden." }
      ]
    },
    preview: {
      before: "Le ",
      word: "papillon",
      after: " se pose sur la fleur.",
      meaning: "Schmetterling",
      meaningLabel: "Bedeutung",
      auto: "Automatisch",
      language: "Deutsch",
      copied: "Text kopiert",
      manager: "Zwischenablage-Manager",
      search: "Kopien durchsuchen",
      secondsAgo: "vor {0} s",
      minutesAgo: "vor {0} Min.",
      text: "Text",
      images: "Bilder",
      files: "Dateien"
    },
    shots: {
      title: "So sieht es im Einsatz aus",
      alt: [
        "Ein Ausschnitt einer französischen Seite, markiert mit Rahmen, Pfeil, Smiley und Notiz",
        "Ein Absatz einer französischen Seite ausgewählt, sein Text kopiert",
        "Bedeutung, Form und Beispiele des ausgewählten französischen Worts „explique“",
        "Der Zwischenablage-Manager über einer französischen Seite, mit kopiertem Text, Screenshots und einer Datei"
      ]
    },
    plans: {
      title: "Kostenlos, und Pro, wenn du mehr willst",
      free: "Kostenlos",
      freeNote: "Kein Konto, kein Netzwerk",
      freeItems: [
        "Bildschirmfotos zum Kopieren, Speichern und Anheften, bis zu 3 angeheftete gleichzeitig",
        "Ein Stift, ein Rahmen und ein Pfeil in einer Farbe",
        "Nachschlagen in Offline-Wörterbüchern",
        "Die letzten 20 Kopien: Text, Bilder und Dateien, mit Suche"
      ],
      pro: "Pro",
      proNote: "Einmal kaufen, für immer behalten",
      proItems: [
        "Alle Zeichenwerkzeuge, Farben, Stärken und Text; unbegrenzt anheften",
        "Text in Bildern lesen (F2 und in Bildschirmfotos)",
        "Übersetzungspakete für ganze Sätze, offline",
        "Angeheftete Kopien, Notizen und ein längerer Verlauf in der Zwischenablage",
        "Durchscheinende Fenster und Farbschemata"
      ],
      unlock: "Schalte Pro in der App frei, über den Microsoft Store."
    },
    ant: {
      text: "Du lernst eine Sprache? In **Errant Ant** sind alle Tools eingebaut, dazu ein Reader, der sich die Wörter merkt, die du kennst.",
      link: "Errant Ant kennenlernen"
    },
    footer: {
      tagline: "Vier Tasten für alles auf deinem Bildschirm.",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "Datenschutzerklärung",
      effective: "Gültig ab 7. Dezember 2026",
      promiseTitle: "Wir erheben keine personenbezogenen Daten.",
      promiseText: "Errant Tools braucht kein Konto und enthält keine Analyse, keine Werbung, kein Tracking, keine Absturzberichte und keine KI. Deine Bildschirmfotos, der Text, den es liest, deine Nachschlagevorgänge und dein Zwischenablage-Verlauf bleiben auf deinem Gerät.",
      sections: [
        {
          title: "Auf deinem Gerät gespeicherte Daten",
          paragraphs: [
            "Dein Zwischenablage-Verlauf (der Text, die Bilder und die Dateien, die du kopierst), seine Notizen, dein Nachschlageverlauf und deine Einstellungen werden im eigenen Datenordner von Errant Tools auf deinem Gerät gespeichert, getrennt von den Daten von Errant Ant. Bildschirmfotos, die du speicherst, landen in deinem Bilder-Ordner (unter macOS dort, wo das System seine eigenen Bildschirmfotos speichert), und angeheftete Bildschirmfotos bleiben nur auf deinem Bildschirm, bis du sie schließt. Nichts davon wird an uns gesendet."
          ]
        },
        {
          title: "Bildschirm und Zwischenablage lesen",
          paragraphs: [
            "Errant Tools sieht sich den Bildschirm nur an, wenn du die Taste für Bildschirmfotos oder zum Textlesen drückst, und liest den markierten Text nur, wenn du die Taste zum Nachschlagen drückst. Text in Bildern wird auf deinem Gerät von den Modellen erkannt, die mit der App geliefert werden. Solange der Zwischenablage-Manager eingeschaltet ist, behält er, was du kopierst; du kannst den Verlauf jederzeit leeren oder nach einem Zeitplan leeren lassen. Unter macOS fragt dich das System nach den Berechtigungen für Bedienungshilfen und Bildschirmaufnahme, die dafür nötig sind."
          ]
        },
        {
          title: "Internet",
          paragraphs: [
            "Errant Tools verbindet sich nur mit dem Internet, um die Wörterbücher und Übersetzungspakete herunterzuladen, die du auswählst, und zwar von **GitHub**, das erhält, was jede Internetanfrage mit sich bringt, etwa deine IP-Adresse, und es nach seiner eigenen Datenschutzerklärung behandelt. Nachschlagen und Übersetzungen laufen danach auf deinem Gerät."
          ]
        },
        {
          title: "Käufe",
          paragraphs: [
            "Der Microsoft Store wickelt Downloads und den Kauf von Pro nach seiner eigenen Datenschutzerklärung ab. Errant Tools fragt den Store nur, ob Pro freigeschaltet ist, und erhält keine Zahlungs- oder Kontoinformationen."
          ]
        },
        {
          title: "Deine Daten löschen",
          paragraphs: [
            "Du kannst den Zwischenablage-Verlauf jederzeit in der App leeren. Um alles zu entfernen, einschließlich heruntergeladener Wörterbücher und Übersetzungspakete, deinstalliere Errant Tools und lösche seinen Datenordner."
          ]
        },
        {
          title: "Änderungen dieser Erklärung",
          paragraphs: ["Wir können diese Erklärung aktualisieren. Änderungen werden auf dieser Seite mit einem neuen Gültigkeitsdatum veröffentlicht."]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
  },
  meanings: {
    en: {
      universally: "allgemein; von allen, in jedem Fall",
      acknowledged: "anerkannt, als wahr akzeptiert",
      possession: "Besitz; das Besitzen von etwas",
      fortune: "Vermögen, eine große Geldsumme",
      "in want of": "angewiesen auf; ohne",
      neighbourhood: "Nachbarschaft; die Gegend, in der man wohnt, und ihre Leute",
      surrounding: "umliegend, ringsum",
      rightful: "rechtmäßig, jemandem von Rechts wegen zustehend",
      property: "Eigentum, Besitz"
    },
    fr: {
      "évêque": "Bischof",
      vieillard: "Greis, alter Mann",
      environ: "ungefähr, etwa (vor einer Zahl)",
      occupait: "hatte inne, bekleidete",
      "siège": "Sitz; hier: Bischofssitz",
      quoique: "obwohl",
      "en aucune manière": "in keiner Weise",
      bruits: "Geräusche; hier: Gerüchte",
      propos: "Äußerungen, Gerede",
      "diocèse": "Diözese, Bistum"
    },
    de: {
      unruhigen: "voller Unruhe, nicht ruhig",
      "träumen": "Träume; Bilder und Erlebnisse im Schlaf",
      erwachte: "wachte auf",
      ungeheueren: "riesig und furchterregend",
      ungeziefer: "lästige oder schädliche Kleintiere, etwa Insekten",
      verwandelt: "in etwas anderes umgestaltet",
      panzerartig: "hart wie ein Panzer",
      "gewölbten": "nach außen gerundet",
      "bogenförmigen": "in der Form eines Bogens"
    },
    ja: {
      "吾輩": "ich (alte, selbstgefällige Ausdrucksweise)",
      "名前": "Name",
      "生れた": "wurde geboren",
      "とんと": "(mit Verneinung) überhaupt nicht",
      "見当": "eine Ahnung, eine Vermutung; 見当がつかぬ: keine Ahnung haben",
      "薄暗い": "dämmrig, düster",
      "記憶": "Gedächtnis, Erinnerung; 記憶している: sich erinnern"
    }
  }
};

export default de;
