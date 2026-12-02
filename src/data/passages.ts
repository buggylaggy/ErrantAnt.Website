/**
 * The reading sample's pages: openings of public-domain books, with the words a learner might still be learning marked
 * as [word] and phrases as [[a phrase]]. Each marked term has an English meaning and made-up counts of how often the
 * learner met it and understood it without help, which color it as the app would.
 */
export interface SampleTerm {
  meaning: string;
  /** The form the term is counted under, when the text shows another. */
  base?: string;
  met: number;
  known: number;
}

export interface Passage {
  lang: string;
  label: string;
  title: string;
  author: string;
  text: string;
  terms: Record<string, SampleTerm>;
}

export const passages: Passage[] = [
  {
    lang: "en",
    label: "English",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    text:
      "It is a truth [universally] [acknowledged], that a single man in [possession] of a good [fortune], must be [[in want of]] a wife. " +
      "However little known the feelings or views of such a man may be on his first entering a [neighbourhood], this truth is so well fixed " +
      "in the minds of the [surrounding] families, that he is considered as the [rightful] [property] of some one or other of their daughters.",
    terms: {
      universally: { meaning: "by everyone; in every case", met: 6, known: 3 },
      acknowledged: { meaning: "accepted as true", base: "acknowledge", met: 5, known: 2 },
      possession: { meaning: "the state of owning something", met: 9, known: 7 },
      fortune: { meaning: "a large amount of money", met: 12, known: 11 },
      "in want of": { meaning: "needing; without", met: 2, known: 0 },
      neighbourhood: { meaning: "the area around where you live, and the people in it", met: 4, known: 3 },
      surrounding: { meaning: "all around", met: 3, known: 2 },
      rightful: { meaning: "belonging to someone by right", met: 1, known: 0 },
      property: { meaning: "something that someone owns", met: 7, known: 5 }
    }
  },
  {
    lang: "fr",
    label: "Français",
    title: "Les Misérables",
    author: "Victor Hugo",
    text:
      "En 1815, M. Charles-François-Bienvenu Myriel était [évêque] de Digne. C'était un [vieillard] d'[environ] soixante-quinze ans ; " +
      "il [occupait] le [siège] de Digne depuis 1806. [Quoique] ce détail ne touche [[en aucune manière]] au fond même de ce que nous avons " +
      "à raconter, il n'est peut-être pas inutile, ne fût-ce que pour être exact en tout, d'indiquer ici les [bruits] et les [propos] qui " +
      "avaient couru sur son compte au moment où il était arrivé dans le [diocèse].",
    terms: {
      "évêque": { meaning: "bishop", met: 3, known: 1 },
      vieillard: { meaning: "old man", met: 1, known: 0 },
      environ: { meaning: "about, around (with a number)", met: 14, known: 12 },
      occupait: { meaning: "held, occupied", base: "occuper", met: 4, known: 3 },
      "siège": { meaning: "seat; here, a bishop's see", met: 4, known: 1 },
      quoique: { meaning: "although", met: 5, known: 3 },
      "en aucune manière": { meaning: "in no way", met: 1, known: 0 },
      bruits: { meaning: "noises; here, rumours", base: "bruit", met: 3, known: 1 },
      propos: { meaning: "remarks, talk", met: 4, known: 2 },
      "diocèse": { meaning: "diocese", met: 1, known: 0 }
    }
  },
  {
    lang: "de",
    label: "Deutsch",
    title: "Die Verwandlung",
    author: "Franz Kafka",
    text:
      "Als Gregor Samsa eines Morgens aus [unruhigen] [Träumen] [erwachte], fand er sich in seinem Bett zu einem [ungeheueren] [Ungeziefer] " +
      "[verwandelt]. Er lag auf seinem [panzerartig] harten Rücken und sah, wenn er den Kopf ein wenig hob, seinen [gewölbten], braunen, " +
      "von [bogenförmigen] Versteifungen geteilten Bauch, auf dessen Höhe sich die Bettdecke, zum gänzlichen Niedergleiten bereit, kaum noch erhalten konnte.",
    terms: {
      unruhigen: { meaning: "uneasy, troubled", base: "unruhig", met: 3, known: 1 },
      "träumen": { meaning: "dreams", base: "Traum", met: 8, known: 7 },
      erwachte: { meaning: "woke up", base: "erwachen", met: 4, known: 2 },
      ungeheueren: { meaning: "monstrous, enormous", base: "ungeheuer", met: 2, known: 0 },
      ungeziefer: { meaning: "vermin", met: 1, known: 0 },
      verwandelt: { meaning: "transformed", base: "verwandeln", met: 3, known: 1 },
      panzerartig: { meaning: "like armour plating", met: 1, known: 0 },
      "gewölbten": { meaning: "domed, arched", base: "gewölbt", met: 2, known: 0 },
      "bogenförmigen": { meaning: "arch-shaped", base: "bogenförmig", met: 1, known: 0 }
    }
  },
  {
    lang: "ja",
    label: "日本語",
    title: "吾輩は猫である",
    author: "夏目漱石",
    text:
      "[吾輩]は猫である。[名前]はまだ無い。どこで[生れた]か[とんと][見当]がつかぬ。何でも[薄暗い]じめじめした所でニャーニャー泣いていた事だけは[記憶]している。",
    terms: {
      "吾輩": { meaning: "I (an old, self-important way to say it)", met: 2, known: 0 },
      "名前": { meaning: "name", met: 20, known: 19 },
      "生れた": { meaning: "was born", base: "生れる", met: 5, known: 4 },
      "とんと": { meaning: "(with a negative) not at all", met: 1, known: 0 },
      "見当": { meaning: "an idea, a guess; 見当がつかぬ: to have no idea", met: 2, known: 0 },
      "薄暗い": { meaning: "dim, gloomy", met: 3, known: 1 },
      "記憶": { meaning: "memory; 記憶している: to remember", met: 6, known: 4 }
    }
  }
];
