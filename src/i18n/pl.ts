import type { Dictionary } from "./en";

const pl: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: ucz się języków przez czytanie",
    homeDescription: "Czytnik dla uczących się języków, który liczy każde napotkane słowo i zachowuje zdania, w których się pojawiło.",
    privacyTitle: "Polityka prywatności · Errant Ant",
    privacyDescription: "Polityka prywatności aplikacji Errant Ant.",
    socialAlt: "Errant Ant: ucz się języków przez czytanie – na tle obrazu otwartej książki na bibliotecznym biurku"
  },
  nav: {
    home: "Errant Ant – strona główna",
    tryPage: "Wypróbuj stronę",
    features: "Funkcje",
    languages: "Języki",
    privacy: "Prywatność",
    getOnSteam: "Pobierz ze Steam",
    language: "Język"
  },
  store: {
    getItOn: "Dostępne na",
    demo: "Wypróbuj darmowe demo",
    microsoftAlt: "Pobierz z Microsoft Store",
    platforms: "Windows, macOS i Linux na Steam · Windows w Microsoft Store"
  },
  hero: {
    eyebrow: "Czytnik dla uczących się języków",
    tagline: "Ucz się języków przez czytanie.",
    lede: "Czytaj własne książki w języku, którego się uczysz. Errant Ant liczy każde słowo, które napotkasz, i każde, które sprawdzisz, a potem koloruje je według tego, jak dobrze naprawdę je znasz. Bez fiszek i bez wystawiania ocen."
  },
  try: {
    eyebrow: "Wypróbuj stronę",
    title: "Zobacz, co znasz, już w trakcie czytania.",
    intro: "Słowa, których jeszcze potrzebujesz, się wyróżniają, a te, które znasz, bledną. Kliknij kolorowe słowo, aby otworzyć jego panel słowa, i powiedz mu, jak Ci poszło.",
    tabsLabel: "Język książki",
    countedAs: "liczone jako {0}",
    howDidYouDo: "Jak Ci poszło?"
  },
  app: {
    knownOf: "znane · {0} z {1}",
    meaning: "Znaczenie",
    metIn: "Spotkane w",
    didNotKnowIt: "Nieznane",
    knewIt: "Znane",
    mastered: "Opanowane"
  },
  loop: {
    eyebrow: "Jak to działa",
    title: "Nauka, która prowadzi się sama.",
    intro: "Żadnych talii do układania, żadnych przycisków do oceniania. Czytanie jest ćwiczeniem, a Errant Ant prowadzi rachunek.",
    steps: [
      { title: "Czytaj", text: "Otwórz własną książkę w formacie EPUB, PDF, TXT lub Markdown albo darmową z Projektu Gutenberg. Przewróć stronę, a każde słowo na niej zostanie policzone jako napotkane." },
      { title: "Sprawdzaj", text: "Kliknij słowo albo przeciągnij po wyrażeniu, aby otworzyć panel słowa: Twoje znaczenie, słowniki offline, tłumaczenie i każde zdanie, w którym się pojawiło." },
      { title: "Patrz, jak blednie", text: "Słowa, które rozumiesz bez pomocy, tracą kolor. Te, których wciąż potrzebujesz, się wyróżniają, więc następna strona sama pokazuje, gdzie patrzeć." }
    ]
  },
  features: {
    eyebrow: "Funkcje",
    title: "Stworzone dla ludzi, którzy czytają.",
    items: {
      start: {
        eyebrow: "Strona startowa",
        title: "Twoje własne biurko.",
        text: "Książka, którą czytasz, słowa, których się uczysz, i tablice, które tworzysz, jako kafelki na malowanej stronie. Przypinaj to, co ważne, i układaj wszystko po swojemu.",
        alt: "Strona startowa Errant Ant: kafelki książek, słów i tablic na tle obrazu"
      },
      reader: {
        eyebrow: "Czytnik i panel słowa",
        title: "Czyste strony i panel dla każdego słowa.",
        text: "Czytanie strona po stronie z wybraną przez Ciebie czcionką, rozmiarem i odstępami. Kliknij słowo, aby zobaczyć, jak dobrze je znasz, Twoje własne znaczenie, słowniki w jego języku i po angielsku oraz zdania, w których się pojawiło.",
        alt: "Książka otwarta w czytniku Errant Ant z kolorowymi słowami i panelem słowa obok"
      },
      translate: {
        eyebrow: "Tłumacz",
        title: "Tłumaczenie, które zostaje z Tobą.",
        text: "Pakiety tłumaczenia offline działają na Twoim komputerze. Podłącz własną AI, a słowa będą tłumaczone tak, jak zostały użyte w zdaniu. Na Macu sprawdzaj tekst w dowolnej aplikacji za pomocą skrótu klawiszowego.",
        alt: "Panel „Tłumacz” w Errant Ant ze zdaniem i jego tłumaczeniem"
      },
      vocabulary: {
        eyebrow: "Słownictwo i Frazy",
        title: "Wszystko, co napotkane, w porządku.",
        text: "Każde słowo i wyrażenie z licznikami, posortowane według tego, jak dobrze je znasz, daty dodania lub ostatniego sprawdzenia. Importuj własne listy z tekstu, CSV lub TSV.",
        alt: "Strona „Słownictwo” z listą słów i tym, jak dobrze znasz każde z nich"
      },
      map: {
        eyebrow: "Mapa",
        title: "Tablice na to, jak łączą się słowa.",
        text: "Rozkładaj słowa, notatki, obrazy i pociągnięcia pióra warstwami na nieskończonych tablicach, łącz pokrewne słowa i udostępniaj tablicę jako plik.",
        alt: "Tablica na Mapie ze słowami połączonymi wokół ich rdzeni"
      }
    },
    extras: [
      { title: "Słowniki offline", text: "Wikisłownik w każdym języku i po angielsku, Open English WordNet, JMdict i CC-CEDICT, pobierane, gdy je włączysz." },
      { title: "Twoja własna AI, jeśli chcesz", text: "Podłącz OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq lub lokalny serwer, aby tłumaczyć w kontekście, generować teksty na Twoim poziomie i słuchać naturalnych głosów." },
      { title: "Synchronizacja na Twoich warunkach", text: "Utrzymuj tę samą bibliotekę na wielu komputerach dzięki wybranemu przez siebie serwerowi WebDAV. Bez konta u nas." },
      { title: "Bez konta, bez reklam", text: "Twoje książki i Twoja nauka zostają na Twoim komputerze. Nie trzeba się nigdzie rejestrować i nic Cię nie śledzi." }
    ]
  },
  languages: {
    eyebrow: "Języki",
    title: "Czytaj w {0} językach. Korzystaj z aplikacji w każdym z nich.",
    text: "Książki w każdym z tych języków są liczone słowo po słowie, łącznie z chińskim i japońskim, a sama aplikacja mówi w każdym z nich."
  },
  getIt: {
    title: "Twoja następna książka czeka.",
    text: "Zacznij od darmowego demo albo przynieś całą swoją bibliotekę."
  },
  footer: {
    tagline: "Ucz się języków przez czytanie.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Polityka prywatności",
    contact: "Kontakt"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Polityka prywatności",
    effective: "Obowiązuje od 2 grudnia 2026 r.",
    englishPrevails: "To jest tłumaczenie. W razie rozbieżności z wersją angielską obowiązuje wersja angielska.",
    promiseTitle: "Nie zbieramy danych osobowych.",
    promiseText: "Errant Ant nie wymaga konta i nie zawiera analityki, reklam, śledzenia ani raportowania awarii. Naszym jedynym serwerem jest serwer darmowego tłumaczenia z AI, który otrzymuje tylko słowa, o których przetłumaczenie go prosisz, i nie przechowuje niczego, co Cię identyfikuje.",
    sections: [
      {
        title: "Dane przechowywane na Twoim urządzeniu",
        paragraphs: [
          "Twoje książki, postępy w czytaniu, słownictwo, notatki, tablice i ustawienia, w tym wprowadzone przez Ciebie klucze API, są przechowywane na Twoim urządzeniu. Nie są wysyłane do nas. Wyszukiwanie w słownikach i tłumaczenia offline działają na Twoim urządzeniu."
        ]
      },
      {
        title: "Funkcje internetowe, z których decydujesz się korzystać",
        paragraphs: ["Errant Ant łączy się z internetem tylko wtedy, gdy korzystasz z funkcji, która tego wymaga:"],
        items: [
          "**Projekt Gutenberg** i jego serwery lustrzane – gdy przeglądasz jego katalog lub pobierasz książkę.",
          "**GitHub** – gdy pobierasz słownik lub pakiet tłumaczenia.",
          "**Darmowe tłumaczenie z AI** (wersje ze Steam). Gdy tłumaczysz słowo lub krótkie wyrażenie bez własnego połączenia z AI, słowo i jego dwa języki, nigdy jego zdanie, są wysyłane do naszego serwera tłumaczeń w Cloudflare wraz z biletem ze Steam, który pokazuje, że aplikacja pochodzi ze Steam. Serwer sam sprawdza bilet, bez kontaktowania się z Valve, i odrzuca go, a następnie odpowiada ze wspólnego zasobu słów i ich tłumaczeń albo pyta OpenRouter, który wysyła żądanie tylko do dostawców AI, którzy nie przechowują danych. Nie zapisujemy ani biletu, ani Twojego identyfikatora Steam, ani Twojego adresu IP; Cloudflare widzi Twój adres IP jak przy każdym żądaniu i używa go tylko do ograniczania tego, jak często jeden adres może pytać. Możesz to wyłączyć w Ustawienia → Tłumaczenie.",
          "**Podłączone przez Ciebie usługi AI.** Jeśli dodasz własny klucz API do OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq lub innego zgodnego serwera i użyjesz funkcji AI, takiej jak tłumaczenie z AI, generowanie czy naturalne głosy, tekst potrzebny tej funkcji (na przykład słowo i jego zdanie, fragment lub Twój temat) jest wysyłany z Twojego urządzenia bezpośrednio do tego dostawcy, w ramach Twojego konta i na jego warunkach. Jeśli podłączysz Claude Code lub Codex na swoim komputerze, Errant Ant przekazuje żądanie temu programowi, który wysyła je do swojego dostawcy. My nigdy go nie otrzymujemy.",
          "**Synchronizacja.** Jeśli dodasz serwer WebDAV, Twoja biblioteka jest kopiowana na ten serwer i z niego; to Ty go wybierasz i kontrolujesz."
        ],
        after: "Te usługi otrzymują to, co przenosi każde żądanie internetowe, na przykład Twój adres IP, i przetwarzają to zgodnie z własnymi politykami prywatności."
      },
      {
        title: "Wyszukiwanie systemowe w macOS",
        paragraphs: [
          "Jeśli włączysz wyszukiwanie systemowe, Errant Ant odczytuje zaznaczony przez Ciebie tekst lub wybrany przez Ciebie fragment ekranu tylko wtedy, gdy naciśniesz jego skrót, i rozpoznaje tekst za pomocą działającej na urządzeniu platformy Vision firmy Apple. macOS prosi Cię o potrzebne do tego uprawnienia „Dostępność” i „Nagrywanie ekranu”. To, co odczyta, pozostaje na Twoim urządzeniu, chyba że następnie użyjesz funkcji AI w sposób opisany powyżej."
        ]
      },
      {
        title: "Zakupy",
        paragraphs: [
          "Zakupy i pobieranie obsługują Steam i Microsoft Store zgodnie z własnymi politykami prywatności. Errant Ant nie otrzymuje od nich żadnych informacji o płatnościach ani o koncie."
        ]
      },
      {
        title: "Usuwanie danych",
        paragraphs: [
          "Możesz w każdej chwili usunąć swoją bibliotekę i dane nauki w Ustawienia → Informacje → Zresetuj wszystkie dane, wyłączyć darmowe tłumaczenie z AI w Ustawienia → Tłumaczenie, a klucze API i serwery synchronizacji usunąć w Ustawieniach. Aby usunąć wszystko, łącznie z pobranymi słownikami i pakietami tłumaczenia, odinstaluj Errant Ant i usuń jego folder z danymi. Kopie na dodanym przez Ciebie serwerze synchronizacji pozostają tam, dopóki ich nie usuniesz."
        ]
      },
      {
        title: "Zmiany tej polityki",
        paragraphs: ["Możemy aktualizować tę politykę. Zmiany są publikowane na tej stronie wraz z nową datą wejścia w życie."]
      }
    ],
    contactTitle: "Skontaktuj się z nami",
    contactText: "Pytania dotyczące tej polityki:"
  },
  meanings: {
    en: {
      universally: "przez wszystkich; w każdym przypadku",
      acknowledged: "uznany za prawdę",
      possession: "posiadanie czegoś",
      fortune: "majątek, duże pieniądze",
      "in want of": "potrzebujący; bez",
      neighbourhood: "okolica; teren wokół miejsca zamieszkania i jego mieszkańcy",
      surrounding: "okoliczny, otaczający",
      rightful: "prawowity, należny z prawa",
      property: "własność, mienie"
    },
    fr: {
      "évêque": "biskup",
      vieillard: "starzec",
      environ: "około (z liczbą)",
      occupait: "zajmował, piastował",
      "siège": "siedziba; tu: stolica biskupia",
      quoique: "chociaż",
      "en aucune manière": "w żaden sposób",
      bruits: "hałasy; tu: plotki",
      propos: "słowa, wypowiedzi",
      "diocèse": "diecezja"
    },
    de: {
      unruhigen: "niespokojny",
      "träumen": "sny",
      erwachte: "obudził się",
      ungeheueren: "potworny, ogromny",
      ungeziefer: "robactwo",
      verwandelt: "przemieniony",
      panzerartig: "jak pancerz",
      "gewölbten": "wypukły, sklepiony",
      "bogenförmigen": "łukowaty"
    },
    ja: {
      "吾輩": "ja (dawny, napuszony sposób mówienia o sobie)",
      "名前": "imię",
      "生れた": "urodził się",
      "とんと": "(z przeczeniem) wcale nie",
      "見当": "pojęcie, domysł; 見当がつかぬ: nie mieć pojęcia",
      "薄暗い": "mroczny, przyciemniony",
      "記憶": "pamięć; 記憶している: pamiętać"
    }
  }
};

export default pl;
