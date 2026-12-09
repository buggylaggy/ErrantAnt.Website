import type { Dictionary } from "./en";

const ro: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: învață limbi străine citind",
    homeDescription: "Un cititor pentru cei care învață limbi: numără fiecare cuvânt pe care îl întâlnești și păstrează propozițiile în care l-ai întâlnit.",
    privacyTitle: "Politica de confidențialitate · Errant Ant",
    privacyDescription: "Politica de confidențialitate a aplicației Errant Ant.",
    socialAlt: "Errant Ant: învață limbi străine citind, peste o pictură cu o carte deschisă pe un birou de bibliotecă"
  },
  nav: {
    home: "Errant Ant – acasă",
    tryPage: "Încearcă o pagină",
    features: "Funcții",
    languages: "Limbi",
    privacy: "Confidențialitate",
    getOnSteam: "Obține pe Steam",
    language: "Limbă"
  },
  store: {
    getItOn: "Disponibil pe",
    demo: "Încearcă demo-ul gratuit",
    microsoftAlt: "Descarcă din Microsoft Store",
    platforms: "Windows, macOS și Linux pe Steam · Windows în Microsoft Store"
  },
  hero: {
    eyebrow: "Un cititor pentru cei care învață limbi",
    tagline: "Învață limbi străine citind.",
    lede: "Citește-ți propriile cărți în limba pe care o înveți. Errant Ant numără fiecare cuvânt pe care îl întâlnești și fiecare cuvânt pe care îl cauți și îl colorează după cât de bine îl știi cu adevărat. Fără cartonașe, fără note de dat."
  },
  try: {
    eyebrow: "Încearcă o pagină",
    title: "Vezi ce știi, chiar în timp ce citești.",
    intro: "Cuvintele de care încă ai nevoie ies în evidență; cele pe care le știi se estompează. Fă clic pe un cuvânt colorat ca să-i deschizi panoul cuvântului, apoi spune-i cum te-ai descurcat.",
    tabsLabel: "Limba cărții",
    countedAs: "numărat ca {0}",
    howDidYouDo: "Cum te-ai descurcat?"
  },
  app: {
    knownOf: "cunoscute · {0} din {1}",
    meaning: "Sens",
    metIn: "Întâlnit în",
    didNotKnowIt: "Nu știam",
    knewIt: "Știam",
    mastered: "Stăpânit"
  },
  loop: {
    eyebrow: "Cum funcționează",
    title: "Învățare care se ține singură la zi.",
    intro: "Fără pachete de construit și fără butoane de notat. Cititul este exercițiul; Errant Ant ține scorul.",
    steps: [
      { title: "Citește", text: "Deschide-ți propria carte EPUB, PDF, TXT sau Markdown ori una gratuită din Proiectul Gutenberg. Întoarce pagina și fiecare cuvânt de pe ea se numără ca întâlnit." },
      { title: "Caută", text: "Fă clic pe un cuvânt sau trage peste o expresie ca să deschizi panoul cuvântului: sensul tău, dicționare offline, o traducere și fiecare propoziție în care l-ai întâlnit." },
      { title: "Privește-l cum se estompează", text: "Cuvintele pe care le înțelegi fără ajutor își pierd culoarea. Cele de care încă ai nevoie ies în evidență, așa că pagina următoare îți arată unde să te uiți." }
    ]
  },
  features: {
    eyebrow: "Funcții",
    title: "Făcut pentru cei care citesc.",
    items: {
      start: {
        eyebrow: "Pagina de start",
        title: "Un birou doar al tău.",
        text: "Cartea pe care o citești, cuvintele pe care le înveți și panourile pe care le construiești, ca dale pe o pagină pictată. Fixează ce contează și aranjează totul cum vrei.",
        alt: "Pagina de start Errant Ant: dale pentru cărți, cuvinte și panouri peste o pictură"
      },
      reader: {
        eyebrow: "Cititorul și panoul cuvântului",
        title: "Pagini curate și un panou pentru fiecare cuvânt.",
        text: "Citire pe pagini, cu fontul, mărimea și spațierea alese de tine. Fă clic pe un cuvânt ca să vezi cât de bine îl știi, sensul tău, dicționare în limba lui și în engleză și propozițiile în care l-ai întâlnit.",
        alt: "O carte deschisă în cititorul Errant Ant, cu cuvinte colorate și panoul cuvântului alături"
      },
      translate: {
        eyebrow: "Tradu",
        title: "O traducere care rămâne cu tine.",
        text: "Pachetele de traducere offline rulează pe calculatorul tău. Conectează-ți propriul AI și cuvintele sunt traduse așa cum sunt folosite în propoziție. Pe Mac, caută text în orice aplicație cu o scurtătură de tastatură.",
        alt: "Panoul „Tradu” din Errant Ant, cu o propoziție și traducerea ei"
      },
      vocabulary: {
        eyebrow: "Vocabular și Expresii",
        title: "Tot ce ai întâlnit, în ordine.",
        text: "Fiecare cuvânt și fiecare expresie cu numărătorile lor, sortate după cât de bine le știi, după când le-ai adăugat sau când le-ai căutat ultima dată. Adu-ți propriile liste din text, CSV sau TSV.",
        alt: "Pagina „Vocabular” cu lista cuvintelor și cât de bine îl știi pe fiecare"
      },
      map: {
        eyebrow: "Hartă",
        title: "Panouri pentru legăturile dintre cuvinte.",
        text: "Așază cuvinte, notițe, imagini și trăsături de stilou în straturi pe panouri nesfârșite, leagă cuvintele înrudite și partajează un panou ca fișier.",
        alt: "Un panou din Hartă cu cuvinte legate în jurul rădăcinilor lor"
      }
    },
    extras: [
      { title: "Dicționare offline", text: "Wikționarul în fiecare limbă și în engleză, Open English WordNet, JMdict și CC-CEDICT, descărcate când le activezi." },
      { title: "Propriul tău AI, dacă vrei", text: "Conectează OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq sau un server local ca să traduci în context, să generezi texte de citit pe nivelul tău și să asculți voci naturale." },
      { title: "Sincronizare în condițiile tale", text: "Ține-ți biblioteca la zi pe mai multe calculatoare printr-un server WebDAV ales de tine. Fără cont la noi." },
      { title: "Fără cont, fără reclame", text: "Cărțile tale și ce înveți rămân pe calculatorul tău. Nimic de creat, nimic care să te urmărească." }
    ]
  },
  languages: {
    eyebrow: "Limbi",
    title: "Citește în {0} de limbi. Folosește aplicația în oricare dintre ele.",
    text: "Cărțile în oricare dintre aceste limbi sunt numărate cuvânt cu cuvânt, inclusiv cele în chineză și japoneză, iar aplicația însăși vorbește fiecare dintre ele."
  },
  getIt: {
    title: "Următoarea ta carte te așteaptă.",
    text: "Începe cu demo-ul gratuit sau adu-ți toată biblioteca."
  },
  footer: {
    tagline: "Învață limbi străine citind.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Politica de confidențialitate",
    contact: "Contact"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Politica de confidențialitate",
    effective: "În vigoare de la 9 decembrie 2026",
    englishPrevails: "Aceasta este o traducere. Dacă diferă de versiunea în engleză, se aplică versiunea în engleză.",
    promiseTitle: "Nu colectăm date personale.",
    promiseText: "Errant Ant nu are nevoie de cont și nu conține analiză de utilizare, publicitate, urmărire sau raportare a erorilor. Singurul nostru server este cel al traducerii AI gratuite, care primește doar cuvintele pe care îi ceri să le traducă și nu păstrează nimic care să te identifice.",
    sections: [
      {
        title: "Date stocate pe dispozitivul tău",
        paragraphs: [
          "Cărțile tale, progresul la citit, vocabularul, notițele, panourile și setările, inclusiv orice chei API pe care le introduci, sunt stocate pe dispozitivul tău. Nu ne sunt trimise nouă. Căutările în dicționare și traducerile offline rulează pe dispozitivul tău."
        ]
      },
      {
        title: "Funcții de internet pe care alegi să le folosești",
        paragraphs: ["Errant Ant se conectează la internet doar când folosești o funcție care are nevoie de el:"],
        items: [
          "**Proiectul Gutenberg** și oglinzile lui, când îi răsfoiești catalogul sau descarci o carte.",
          "**GitHub**, când descarci un dicționar sau un pachet de traducere.",
          "**Traducere AI gratuită** (versiunile Steam). Când traduci un cuvânt sau o expresie scurtă fără o conexiune AI proprie, cuvântul și cele două limbi ale lui, niciodată propoziția lui, sunt trimise către serverul nostru de traducere de pe Cloudflare, împreună cu un tichet de la Steam care arată că aplicația provine de pe Steam. Serverul verifică singur tichetul, fără a contacta Valve, și îl elimină, apoi răspunde dintr-o rezervă comună de cuvinte și traducerile lor sau întreabă OpenRouter, care trimite cererea doar furnizorilor AI care nu păstrează date. Nu stocăm nici tichetul, nici ID-ul tău Steam, nici adresa ta IP; Cloudflare vede adresa ta IP ca la orice cerere și o folosește doar pentru a limita cât de des poate cere o singură adresă. O poți dezactiva din Setări → Traducere.",
          "**Serviciile AI pe care le conectezi.** Dacă adaugi propria cheie API pentru OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq sau alt server compatibil și folosești o funcție AI, cum ar fi traducerea cu AI, generarea sau vocile naturale, textul de care are nevoie acea funcție (de exemplu, un cuvânt și propoziția lui, un pasaj sau subiectul tău) este trimis de pe dispozitivul tău direct către acel furnizor, prin contul tău și conform condițiilor lui. Dacă conectezi Claude Code sau Codex pe calculatorul tău, Errant Ant transmite cererea acelui program, care o trimite furnizorului său. Noi nu o primim niciodată.",
          "**Sincronizare.** Dacă adaugi un server WebDAV, biblioteca ta este copiată pe acel server și de pe el, server pe care îl alegi și îl controlezi tu."
        ],
        after: "Aceste servicii primesc ce transmite orice cerere pe internet, cum ar fi adresa ta IP, și o tratează conform propriilor politici de confidențialitate."
      },
      {
        title: "Căutare în sistem pe macOS",
        paragraphs: [
          "Dacă activezi căutarea în sistem, Errant Ant citește textul pe care l-ai selectat sau partea de ecran pe care o alegi doar când apeși scurtătura ei și recunoaște textul cu framework-ul Vision de la Apple, care rulează pe dispozitiv. macOS îți cere permisiunile „Accesibilitate” și „Înregistrarea ecranului” de care are nevoie. Ce citește rămâne pe dispozitivul tău, cu excepția cazului în care folosești apoi o funcție AI, așa cum este descris mai sus."
        ]
      },
      {
        title: "Achiziții",
        paragraphs: [
          "Steam și Microsoft Store se ocupă de achiziții și descărcări conform propriilor politici de confidențialitate. Errant Ant nu primește de la ele nicio informație despre plăți sau cont. Versiunea din Microsoft Store întreabă magazinul doar dacă versiunea completă a fost cumpărată."
        ]
      },
      {
        title: "Ștergerea datelor tale",
        paragraphs: [
          "Îți poți șterge oricând biblioteca și datele de învățare din Setări → Despre → Resetează toate datele, poți dezactiva traducerea AI gratuită din Setări → Traducere, iar cheile API și serverele de sincronizare le poți elimina din Setări. Ca să elimini totul, inclusiv dicționarele și pachetele de traducere descărcate, dezinstalează Errant Ant și șterge-i folderul de date. Copiile de pe un server de sincronizare pe care l-ai adăugat rămân acolo până când le ștergi."
        ]
      },
      {
        title: "Modificări ale acestei politici",
        paragraphs: ["Putem actualiza această politică. Modificările sunt publicate pe această pagină cu o nouă dată de intrare în vigoare."]
      }
    ],
    contactTitle: "Contactează-ne",
    contactText: "Întrebări despre această politică:"
  },
  tools: {
    meta: {
      title: "Errant Tools: capturi de ecran, text din imagini, căutare și istoric clipboard",
      description: "Patru taste pentru tot ce ai pe ecran: fă și fixează capturi de ecran, citește textul din imagini, caută cuvinte și păstrează tot ce copiezi.",
      privacyTitle: "Politica de confidențialitate · Errant Tools",
      privacyDescription: "Politica de confidențialitate a aplicației Errant Tools."
    },
    nav: {
      home: "Errant Tools – acasă",
      keys: "Taste",
      plans: "Gratuit și Pro",
      products: "Produse"
    },
    hero: {
      eyebrow: "De la creatorii Errant Ant",
      tagline: "Patru taste pentru tot ce ai pe ecran.",
      lede: "Fă și fixează capturi de ecran, citește textul din imagini, caută cuvinte și păstrează tot ce copiezi. Pe computerul tău, offline.",
      storeSoon: "În curând în Microsoft Store",
      inErrantAnt: "Inclus în Errant Ant pe Steam",
      platforms: "Windows în Microsoft Store · pe macOS și Linux, instrumentele vin cu Errant Ant"
    },
    keys: {
      title: "Câte o tastă pentru fiecare",
      text: "Apas-o în orice aplicație. Acestea sunt tastele de la început; schimbă-le oricând vrei.",
      play: "Arată {0}",
      list: [
        { key: "F1", name: "Captură de ecran", text: "Alege o fereastră sau o zonă, marcheaz-o cu un creion, un dreptunghi sau o săgeată, apoi copiaz-o, salveaz-o sau fixeaz-o deasupra tuturor." },
        { key: "F2", name: "Citește textul", text: "Alege orice parte a ecranului care conține text, o imagine, un videoclip, un document blocat, iar cuvintele sunt copiate, gata de lipit." },
        { key: "F3", name: "Caută", text: "Selectează un cuvânt în orice aplicație și sensul lui apare alături, din dicționarele de pe computerul tău." },
        { key: "F4", name: "Clipboard", text: "Tot ce copiezi, text, imagini și fișiere, păstrat și ușor de căutat, la o tastă distanță de a fi lipit din nou." }
      ]
    },
    preview: {
      before: "Le ",
      word: "papillon",
      after: " se pose sur la fleur.",
      meaning: "fluture",
      meaningLabel: "Sens",
      auto: "Automat",
      language: "Română",
      copied: "Text copiat",
      manager: "Manager de clipboard",
      search: "Căutați în copii",
      secondsAgo: "acum {0} s",
      minutesAgo: "acum {0} min",
      text: "Text",
      images: "Imagini",
      files: "Fișiere"
    },
    shots: {
      title: "În acțiune",
      alt: [
        "O zonă dintr-o pagină în franceză marcată cu un chenar, o săgeată, un emoticon și o notă",
        "Un paragraf dintr-o pagină în franceză selectat, cu textul copiat",
        "Sensul, forma și exemple pentru cuvântul francez selectat „explique”",
        "Managerul de clipboard peste o pagină în franceză, cu text copiat, capturi de ecran și un fișier"
      ]
    },
    plans: {
      title: "Gratuit, și Pro când vrei mai mult",
      free: "Gratuit",
      freeNote: "Fără cont, fără rețea",
      freeItems: [
        "Capturi de ecran de copiat, salvat și fixat, până la 3 fixate deodată",
        "Un creion, un dreptunghi și o săgeată într-o singură culoare",
        "Căutare în dicționare offline",
        "Ultimele 20 de copii: text, imagini și fișiere, cu căutare"
      ],
      pro: "Pro",
      proNote: "O singură achiziție, a ta pentru totdeauna",
      proItems: [
        "Toate instrumentele de desen, culorile, grosimile și textul; fixări nelimitate",
        "Citirea textului din imagini (F2 și în capturile de ecran)",
        "Pachete de traducere pentru propoziții întregi, offline",
        "Fixări, notițe și un istoric mai lung în clipboard",
        "Ferestre translucide și scheme de culori"
      ],
      unlock: "Deblochează Pro în aplicație, prin Microsoft Store."
    },
    ant: {
      text: "Înveți o limbă? **Errant Ant** are toate instrumentele incluse, plus un cititor care ține minte cuvintele pe care le știi.",
      link: "Descoperă Errant Ant"
    },
    footer: {
      tagline: "Patru taste pentru tot ce ai pe ecran.",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "Politica de confidențialitate",
      effective: "În vigoare de la 7 decembrie 2026",
      promiseTitle: "Nu colectăm date personale.",
      promiseText: "Errant Tools nu are nevoie de cont și nu conține analiză de utilizare, publicitate, urmărire, raportare a erorilor sau AI. Capturile tale de ecran, textul pe care îl citește, căutările tale și istoricul clipboardului rămân pe dispozitivul tău.",
      sections: [
        {
          title: "Date stocate pe dispozitivul tău",
          paragraphs: [
            "Istoricul clipboardului (textul, imaginile și fișierele pe care le copiezi), notițele lui, istoricul căutărilor și setările sunt stocate în folderul de date propriu al Errant Tools, pe dispozitivul tău, separat de datele Errant Ant. Capturile de ecran pe care le salvezi ajung în folderul Imagini (pe macOS, acolo unde sistemul își salvează propriile capturi de ecran), iar capturile de ecran fixate rămân doar pe ecran până când le închizi. Nimic din toate acestea nu ne este trimis."
          ]
        },
        {
          title: "Citirea ecranului și a clipboardului",
          paragraphs: [
            "Errant Tools se uită la ecran doar când apeși tasta pentru captură de ecran sau pentru citirea textului și citește textul pe care l-ai selectat doar când apeși tasta de căutare. Textul din imagini este recunoscut pe dispozitivul tău de modelele care vin cu aplicația. Cât timp managerul de clipboard este activ, păstrează ce copiezi; poți șterge istoricul oricând sau îl poți lăsa să se șteargă după un program. Pe macOS, sistemul îți cere permisiunile „Accesibilitate” și „Înregistrarea ecranului” de care au nevoie acestea."
          ]
        },
        {
          title: "Internet",
          paragraphs: [
            "Errant Tools se conectează la internet doar pentru a descărca dicționarele și pachetele de traducere pe care le alegi, de pe **GitHub**, care primește ce conține orice cerere pe internet, cum ar fi adresa ta IP, și o tratează conform propriei politici de confidențialitate. Căutările și traducerile rulează apoi pe dispozitivul tău."
          ]
        },
        {
          title: "Achiziții",
          paragraphs: [
            "Microsoft Store se ocupă de descărcări și de achiziția Pro conform propriei politici de confidențialitate. Errant Tools doar întreabă Store-ul dacă Pro este deblocat și nu primește nicio informație despre plăți sau cont."
          ]
        },
        {
          title: "Ștergerea datelor tale",
          paragraphs: [
            "Poți șterge oricând istoricul clipboardului din aplicație. Ca să elimini totul, inclusiv dicționarele și pachetele de traducere descărcate, dezinstalează Errant Tools și șterge-i folderul de date."
          ]
        },
        {
          title: "Modificări ale acestei politici",
          paragraphs: ["Putem actualiza această politică. Modificările sunt publicate pe această pagină cu o nouă dată de intrare în vigoare."]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
  },
  meanings: {
    en: {
      universally: "de toată lumea; în orice caz",
      acknowledged: "recunoscut ca adevărat",
      possession: "faptul de a deține ceva",
      fortune: "avere, o sumă mare de bani",
      "in want of": "care are nevoie de; lipsit de",
      neighbourhood: "vecinătate; zona din jurul casei și oamenii de acolo",
      surrounding: "din jur, înconjurător",
      rightful: "legitim, cuvenit de drept",
      property: "proprietate, bun"
    },
    fr: {
      "évêque": "episcop",
      vieillard: "bătrân, moșneag",
      environ: "aproximativ, cam (cu un număr)",
      occupait: "ocupa, deținea",
      "siège": "scaun; aici, scaunul episcopal",
      quoique: "deși",
      "en aucune manière": "în niciun fel",
      bruits: "zgomote; aici, zvonuri",
      propos: "vorbe, spuse",
      "diocèse": "dieceză, eparhie"
    },
    de: {
      unruhigen: "neliniștit, agitat",
      "träumen": "vise",
      erwachte: "s-a trezit",
      ungeheueren: "monstruos, uriaș",
      ungeziefer: "gânganie, insectă scârboasă",
      verwandelt: "transformat, prefăcut",
      panzerartig: "ca o platoșă",
      "gewölbten": "bombat, boltit",
      "bogenförmigen": "în formă de arc"
    },
    ja: {
      "吾輩": "eu (mod vechi și pompos de a spune)",
      "名前": "nume",
      "生れた": "s-a născut",
      "とんと": "(cu negație) deloc",
      "見当": "idee, presupunere; 見当がつかぬ: a nu avea nicio idee",
      "薄暗い": "întunecos, slab luminat",
      "記憶": "memorie; 記憶している: a-și aminti"
    }
  }
};

export default ro;
