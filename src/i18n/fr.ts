import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    homeTitle: "Errant Ant : apprendre les langues en lisant",
    homeDescription: "Une liseuse pour apprendre les langues, qui compte chaque mot que vous rencontrez et garde les phrases où vous l’avez rencontré.",
    privacyTitle: "Politique de confidentialité · Errant Ant",
    privacyDescription: "La politique de confidentialité de l’application Errant Ant.",
    socialAlt: "Errant Ant : apprendre les langues en lisant, sur la peinture d’un livre ouvert sur un bureau de bibliothèque"
  },
  nav: {
    home: "Accueil d’Errant Ant",
    tryPage: "Essayer une page",
    features: "Fonctionnalités",
    languages: "Langues",
    privacy: "Confidentialité",
    getOnSteam: "Obtenir sur Steam",
    language: "Langue"
  },
  store: {
    getItOn: "Disponible sur",
    demo: "Essayer la démo gratuite",
    microsoftAlt: "Télécharger depuis le Microsoft Store",
    platforms: "Windows, macOS et Linux sur Steam · Windows sur le Microsoft Store"
  },
  hero: {
    eyebrow: "Une liseuse pour apprendre les langues",
    tagline: "Apprenez les langues en lisant.",
    lede: "Lisez vos propres livres dans la langue que vous apprenez. Errant Ant compte chaque mot que vous rencontrez et chaque mot que vous cherchez, et colore chacun selon ce que vous en savez vraiment. Pas de cartes mémoire, pas de notes à tenir."
  },
  try: {
    eyebrow: "Essayer une page",
    title: "Voyez ce que vous savez, en lisant.",
    intro: "Les mots qu’il vous reste à apprendre ressortent ; ceux que vous connaissez s’effacent. Cliquez sur un mot coloré pour ouvrir son panneau du mot, puis dites-lui comment ça s’est passé.",
    tabsLabel: "Langue du livre",
    countedAs: "compté comme {0}",
    howDidYouDo: "Comment ça s’est passé ?"
  },
  app: {
    knownOf: "connu · {0} sur {1}",
    meaning: "Sens",
    metIn: "Rencontré dans",
    didNotKnowIt: "Je ne savais pas",
    knewIt: "Je savais",
    mastered: "Maîtrisé"
  },
  loop: {
    eyebrow: "Comment ça marche",
    title: "Un apprentissage qui se tient tout seul.",
    intro: "Aucun paquet de cartes à préparer, aucun bouton pour noter. La lecture est l’exercice ; Errant Ant tient les comptes.",
    steps: [
      { title: "Lire", text: "Ouvrez votre propre livre EPUB, PDF, TXT ou Markdown, ou un livre gratuit du Projet Gutenberg. Tournez une page et chaque mot qu’elle contient compte comme rencontré." },
      { title: "Chercher", text: "Cliquez sur un mot, ou glissez sur une expression, pour ouvrir son panneau du mot : votre sens, des dictionnaires hors ligne, une traduction et chaque phrase où vous l’avez rencontré." },
      { title: "Le voir s’effacer", text: "Les mots que vous comprenez sans aide perdent leur couleur. Ceux qu’il vous faut encore ressortent, et la page suivante vous montre où regarder." }
    ]
  },
  features: {
    eyebrow: "Fonctionnalités",
    title: "Fait pour celles et ceux qui lisent.",
    items: {
      start: {
        eyebrow: "Page d’accueil",
        title: "Un bureau à vous.",
        text: "Le livre que vous lisez, les mots que vous apprenez et les tableaux que vous construisez, en tuiles sur une page peinte. Épinglez ce qui compte et disposez-le à votre façon.",
        alt: "La page d’accueil d’Errant Ant : des tuiles pour les livres, les mots et les tableaux sur une peinture"
      },
      reader: {
        eyebrow: "Lecture et panneau du mot",
        title: "Des pages nettes, et un panneau pour chaque mot.",
        text: "Une lecture paginée dans la police, la taille et l’interligne de votre choix. Cliquez sur un mot pour voir à quel point vous le connaissez, votre propre sens, des dictionnaires dans sa langue et en anglais, et les phrases où vous l’avez rencontré.",
        alt: "Un livre ouvert dans Errant Ant, avec des mots colorés et le panneau du mot à côté"
      },
      translate: {
        eyebrow: "Traduire",
        title: "Une traduction qui reste chez vous.",
        text: "Les packs de traduction hors ligne fonctionnent sur votre ordinateur. Connectez votre propre IA et les mots sont traduits tels qu’ils sont employés dans la phrase. Sur Mac, cherchez du texte dans n’importe quelle application avec un raccourci.",
        alt: "Le panneau Traduire d’Errant Ant avec une phrase et sa traduction"
      },
      vocabulary: {
        eyebrow: "Vocabulaire et Expressions",
        title: "Tout ce que vous avez rencontré, bien rangé.",
        text: "Chaque mot et chaque expression avec ses comptes, triés selon ce que vous en savez, selon leur date d’ajout ou votre dernière recherche. Importez vos propres listes en texte, CSV ou TSV.",
        alt: "La page Vocabulaire, qui liste les mots et ce que vous savez de chacun"
      },
      map: {
        eyebrow: "Carte",
        title: "Des tableaux pour les liens entre les mots.",
        text: "Disposez mots, notes, images et traits de stylo sur des tableaux infinis, en calques, reliez les mots apparentés et partagez un tableau sous forme de fichier.",
        alt: "Un tableau de la Carte avec des mots reliés autour de leurs racines"
      }
    },
    extras: [
      { title: "Dictionnaires hors ligne", text: "Le Wiktionnaire dans chaque langue et en anglais, Open English WordNet, JMdict et CC-CEDICT, téléchargés quand vous les activez." },
      { title: "Votre propre IA, si vous le voulez", text: "Connectez OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq ou un serveur local pour traduire en contexte, générer des lectures à votre niveau et entendre des voix naturelles." },
      { title: "La synchronisation à vos conditions", text: "Gardez votre bibliothèque à jour d’un ordinateur à l’autre grâce à un serveur WebDAV de votre choix. Aucun compte chez nous." },
      { title: "Pas de compte, pas de pub", text: "Vos livres et votre apprentissage restent sur votre ordinateur. Rien à créer, rien qui vous piste." }
    ]
  },
  languages: {
    eyebrow: "Langues",
    title: "Lisez en {0} langues. Utilisez-le dans chacune.",
    text: "Les livres dans chacune de ces langues sont comptés mot par mot, chinois et japonais compris, et l’application elle-même parle chacune d’elles."
  },
  getIt: {
    title: "Votre prochain livre vous attend.",
    text: "Commencez par la démo gratuite, ou apportez toute votre bibliothèque."
  },
  footer: {
    tagline: "Apprenez les langues en lisant.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Politique de confidentialité",
    contact: "Contact"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Politique de confidentialité",
    effective: "En vigueur au 9 décembre 2026",
    englishPrevails: "Ceci est une traduction. En cas de différence avec la version anglaise, la version anglaise prévaut.",
    promiseTitle: "Nous ne collectons aucune donnée personnelle.",
    promiseText: "Errant Ant ne demande aucun compte et ne contient ni mesure d’audience, ni publicité, ni pistage, ni rapports de plantage. Notre seul serveur est celui de la traduction IA gratuite, qui reçoit uniquement les mots que vous lui demandez de traduire et ne conserve rien qui vous identifie.",
    sections: [
      {
        title: "Données stockées sur votre appareil",
        paragraphs: [
          "Vos livres, votre progression de lecture, votre vocabulaire, vos notes, vos tableaux et vos paramètres, y compris les clés d’API que vous saisissez, sont stockés sur votre appareil. Ils ne nous sont pas envoyés. Les recherches dans les dictionnaires et les traductions hors ligne se font sur votre appareil."
        ]
      },
      {
        title: "Fonctions Internet que vous choisissez d’utiliser",
        paragraphs: ["Errant Ant ne se connecte à Internet que lorsque vous utilisez une fonction qui en a besoin :"],
        items: [
          "**Projet Gutenberg** et ses miroirs, quand vous parcourez son catalogue ou téléchargez un livre.",
          "**GitHub**, quand vous téléchargez un dictionnaire ou un pack de traduction.",
          "**Traduction IA gratuite** (versions Steam). Lorsque vous traduisez un mot ou une courte expression sans votre propre connexion d’IA, le mot et ses deux langues, jamais sa phrase, sont envoyés à notre serveur de traduction chez Cloudflare, avec un ticket de Steam qui montre que l’application provient de Steam. Le serveur vérifie lui-même le ticket, sans contacter Valve, et le supprime, puis répond à partir d’une réserve partagée de mots et de leurs traductions ou interroge OpenRouter, qui n’envoie la requête qu’à des fournisseurs d’IA qui ne conservent aucune donnée. Nous ne stockons ni le ticket, ni votre identifiant Steam, ni votre adresse IP ; Cloudflare voit votre adresse IP comme pour toute requête et ne l’utilise que pour limiter la fréquence à laquelle une même adresse peut faire des demandes. Vous pouvez la désactiver dans Paramètres → Traduction.",
          "**Les services d’IA que vous connectez.** Si vous ajoutez votre propre clé d’API pour OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq ou un autre serveur compatible et utilisez une fonction d’IA, comme Traduire avec l’IA, Générer ou les voix naturelles, le texte dont cette fonction a besoin (par exemple un mot et sa phrase, un passage ou votre sujet) est envoyé directement de votre appareil à ce fournisseur, sous votre compte et selon ses conditions. Si vous connectez Claude Code ou Codex sur votre ordinateur, Errant Ant transmet la demande à ce programme, qui l’envoie à son fournisseur. Nous ne la recevons jamais.",
          "**Synchronisation.** Si vous ajoutez un serveur WebDAV, votre bibliothèque est copiée vers ce serveur et depuis celui-ci, que vous choisissez et contrôlez."
        ],
        after: "Ces services reçoivent ce que transporte toute requête Internet, comme votre adresse IP, et le traitent selon leurs propres politiques de confidentialité."
      },
      {
        title: "Recherche système sur macOS",
        paragraphs: [
          "Si vous activez la recherche système, Errant Ant lit le texte que vous avez sélectionné, ou la partie de l’écran que vous choisissez, uniquement quand vous appuyez sur son raccourci, et reconnaît le texte avec le framework Vision d’Apple, sur l’appareil. macOS vous demande les autorisations Accessibilité et Enregistrement de l’écran dont elle a besoin. Ce qu’elle lit reste sur votre appareil, sauf si vous utilisez ensuite une fonction d’IA comme décrit ci-dessus."
        ]
      },
      {
        title: "Achats",
        paragraphs: [
          "Steam et le Microsoft Store gèrent les achats et les téléchargements selon leurs propres politiques de confidentialité. Errant Ant ne reçoit d’eux aucune information de paiement ni de compte. La version du Microsoft Store demande seulement au Store si la version complète a été achetée."
        ]
      },
      {
        title: "Supprimer vos données",
        paragraphs: [
          "Vous pouvez supprimer à tout moment votre bibliothèque et vos données d’apprentissage dans Paramètres → À propos → Réinitialiser toutes les données, désactiver la traduction IA gratuite dans Paramètres → Traduction, et retirer les clés d’API et les serveurs de synchronisation dans les Paramètres. Pour tout supprimer, y compris les dictionnaires et les packs de traduction téléchargés, désinstallez Errant Ant et supprimez son dossier de données. Les copies sur un serveur de synchronisation que vous avez ajouté y restent jusqu’à ce que vous les supprimiez."
        ]
      },
      {
        title: "Modifications de cette politique",
        paragraphs: ["Nous pouvons mettre à jour cette politique. Les modifications sont publiées sur cette page avec une nouvelle date d’entrée en vigueur."]
      }
    ],
    contactTitle: "Nous contacter",
    contactText: "Pour toute question sur cette politique :"
  },
  tools: {
    meta: {
      title: "Errant Tools : captures d’écran, texte des images, recherche et historique du presse-papiers",
      description: "Quatre touches pour tout ce qui est à l’écran : prenez et épinglez des captures d’écran, lisez le texte des images, cherchez des mots et gardez tout ce que vous copiez.",
      privacyTitle: "Politique de confidentialité · Errant Tools",
      privacyDescription: "La politique de confidentialité de l’application Errant Tools."
    },
    nav: {
      home: "Accueil d’Errant Tools",
      keys: "Touches",
      plans: "Gratuit et Pro",
      products: "Produits"
    },
    hero: {
      eyebrow: "Par les créateurs d’Errant Ant",
      tagline: "Quatre touches pour tout ce qui est à l’écran.",
      lede: "Prenez et épinglez des captures d’écran, lisez le texte des images, cherchez des mots et gardez tout ce que vous copiez. Sur votre ordinateur, hors ligne.",
      storeSoon: "Bientôt sur le Microsoft Store",
      inErrantAnt: "Dans Errant Ant sur Steam",
      platforms: "Windows sur le Microsoft Store · sous macOS et Linux, les outils sont inclus dans Errant Ant"
    },
    keys: {
      title: "Une touche pour chaque chose",
      text: "Appuyez dessus dans n’importe quelle application. Voici les touches de départ ; changez-les quand vous voulez.",
      play: "Montrer {0}",
      list: [
        { key: "F1", name: "Capture d’écran", text: "Choisissez une fenêtre ou une zone, annotez-la avec un stylo, un cadre ou une flèche, puis copiez-la, enregistrez-la ou épinglez-la au-dessus de tout." },
        { key: "F2", name: "Lire le texte", text: "Choisissez n’importe quelle partie de l’écran qui contient du texte, une image, une vidéo, un document verrouillé, et les mots sont copiés, prêts à coller." },
        { key: "F3", name: "Rechercher", text: "Sélectionnez un mot dans n’importe quelle application et son sens apparaît à côté, tiré des dictionnaires de votre ordinateur." },
        { key: "F4", name: "Presse-papiers", text: "Tout ce que vous copiez, texte, images et fichiers, gardé et consultable, à une touche d’être collé de nouveau." }
      ]
    },
    preview: {
      before: "The ",
      word: "butterfly",
      after: " lands on the flower.",
      meaning: "papillon",
      meaningLabel: "Sens",
      auto: "Auto",
      language: "Français",
      copied: "Texte copié",
      manager: "Gestionnaire de presse-papiers",
      search: "Rechercher dans les copies",
      secondsAgo: "il y a {0} s",
      minutesAgo: "il y a {0} min",
      text: "Texte",
      images: "Images",
      files: "Fichiers"
    },
    shots: {
      title: "Les outils à l’œuvre",
      alt: [
        "Une zone d’une page en français, annotée d’un cadre, d’une flèche, d’un smiley et d’une note",
        "Un paragraphe d’une page en français sélectionné, son texte copié",
        "Le sens, la forme et des exemples du mot français sélectionné « explique »",
        "Le gestionnaire de presse-papiers sur une page en français, avec du texte copié, des captures et un fichier"
      ]
    },
    plans: {
      title: "Gratuit, et Pro quand vous voulez plus",
      free: "Gratuit",
      freeNote: "Sans compte, sans réseau",
      freeItems: [
        "Des captures d’écran à copier, enregistrer et épingler, jusqu’à 3 épinglées à la fois",
        "Un stylo, un cadre et une flèche d’une seule couleur",
        "La recherche dans des dictionnaires hors ligne",
        "Les 20 dernières copies : texte, images et fichiers, avec la recherche"
      ],
      pro: "Pro",
      proNote: "Un seul achat, à vous pour de bon",
      proItems: [
        "Tous les outils de dessin, couleurs, épaisseurs et le texte ; épinglage illimité",
        "Lire le texte des images (F2, et dans les captures d’écran)",
        "Des packs de traduction pour des phrases entières, hors ligne",
        "Épingles, notes et un historique plus long dans le presse-papiers",
        "Fenêtres translucides et jeux de couleurs"
      ],
      unlock: "Débloquez Pro dans l’application, via le Microsoft Store."
    },
    ant: {
      text: "Vous apprenez une langue ? **Errant Ant** intègre tous ces outils, plus une liseuse qui se souvient des mots que vous connaissez.",
      link: "Découvrir Errant Ant"
    },
    footer: {
      tagline: "Quatre touches pour tout ce qui est à l’écran.",
      errantAnt: "Errant Ant"
    },
    privacy: {
      eyebrow: "Errant Tools",
      title: "Politique de confidentialité",
      effective: "En vigueur au 7 décembre 2026",
      promiseTitle: "Nous ne collectons aucune donnée personnelle.",
      promiseText: "Errant Tools ne demande aucun compte et ne contient ni statistiques, ni publicité, ni pistage, ni rapports de plantage, ni IA. Vos captures d’écran, le texte qu’il lit, vos recherches et votre historique du presse-papiers restent sur votre appareil.",
      sections: [
        {
          title: "Données stockées sur votre appareil",
          paragraphs: [
            "Votre historique du presse-papiers (le texte, les images et les fichiers que vous copiez), ses notes, votre historique de recherche et vos réglages sont stockés dans le dossier de données propre à Errant Tools sur votre appareil, séparément des données d’Errant Ant. Les captures d’écran que vous enregistrez vont dans votre dossier Images (sur macOS, là où le système enregistre ses propres captures d’écran), et les captures d’écran épinglées restent seulement à l’écran jusqu’à ce que vous les fermiez. Rien de tout cela ne nous est envoyé."
          ]
        },
        {
          title: "Lecture de l’écran et du presse-papiers",
          paragraphs: [
            "Errant Tools ne regarde l’écran que lorsque vous appuyez sur sa touche de capture d’écran ou de lecture du texte, et ne lit le texte sélectionné que lorsque vous appuyez sur sa touche de recherche. Le texte des images est reconnu sur votre appareil par les modèles fournis avec l’application. Tant que le gestionnaire de presse-papiers est activé, il garde ce que vous copiez ; vous pouvez effacer l’historique à tout moment ou le faire effacer selon un calendrier. Sous macOS, le système vous demande les autorisations Accessibilité et Enregistrement de l’écran nécessaires."
          ]
        },
        {
          title: "Internet",
          paragraphs: [
            "Errant Tools ne se connecte à Internet que pour télécharger les dictionnaires et les packs de traduction que vous choisissez, depuis **GitHub**, qui reçoit ce que transmet toute requête Internet, comme votre adresse IP, et le traite selon sa propre politique de confidentialité. Les recherches et les traductions s’effectuent ensuite sur votre appareil."
          ]
        },
        {
          title: "Achats",
          paragraphs: [
            "Le Microsoft Store gère les téléchargements et l’achat de Pro selon sa propre politique de confidentialité. Errant Tools demande seulement au Store si Pro est débloqué, et ne reçoit aucune information de paiement ni de compte."
          ]
        },
        {
          title: "Supprimer vos données",
          paragraphs: [
            "Vous pouvez effacer l’historique du presse-papiers dans l’application à tout moment. Pour tout supprimer, y compris les dictionnaires et les packs de traduction téléchargés, désinstallez Errant Tools et supprimez son dossier de données."
          ]
        },
        {
          title: "Modifications de cette politique",
          paragraphs: ["Nous pouvons mettre à jour cette politique. Les modifications sont publiées sur cette page avec une nouvelle date d’entrée en vigueur."]
        }
      ] as { title: string; paragraphs: string[]; items?: string[]; after?: string }[]
    }
  },
  meanings: {
    en: {
      universally: "universellement ; par tout le monde",
      acknowledged: "reconnu, admis comme vrai",
      possession: "possession, le fait de posséder quelque chose",
      fortune: "fortune, une grosse somme d’argent",
      "in want of": "qui a besoin de ; en manque de",
      neighbourhood: "voisinage ; le quartier et ses habitants",
      surrounding: "environnant, d’alentour",
      rightful: "légitime, qui revient de droit",
      property: "propriété, bien"
    },
    fr: {
      "évêque": "prélat qui dirige un diocèse",
      vieillard: "homme très âgé",
      environ: "à peu près (devant un nombre)",
      occupait: "tenait, exerçait (une charge)",
      "siège": "siège ; ici, le diocèse d’un évêque",
      quoique: "bien que",
      "en aucune manière": "nullement, pas du tout",
      bruits: "bruits ; ici, rumeurs",
      propos: "paroles, remarques",
      "diocèse": "territoire placé sous l’autorité d’un évêque"
    },
    de: {
      unruhigen: "agités, troublés",
      "träumen": "rêves",
      erwachte: "se réveilla",
      ungeheueren: "monstrueux, énorme",
      ungeziefer: "vermine",
      verwandelt: "transformé, métamorphosé",
      panzerartig: "comme une carapace",
      "gewölbten": "bombé, voûté",
      "bogenförmigen": "en forme d’arc"
    },
    ja: {
      "吾輩": "je, moi (façon ancienne et pompeuse de le dire)",
      "名前": "nom",
      "生れた": "est né",
      "とんと": "(avec une négation) pas du tout",
      "見当": "une idée, une estimation ; 見当がつかぬ : n’en avoir aucune idée",
      "薄暗い": "sombre, faiblement éclairé",
      "記憶": "mémoire ; 記憶している : se souvenir"
    }
  }
};

export default fr;
