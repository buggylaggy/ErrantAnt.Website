/**
 * The reading sample's pages: openings of public-domain books, with the words a learner might still be learning marked
 * as [word] and phrases as [[a phrase]]. Each marked term has made-up counts of how often the learner met it and
 * understood it without help, which color it as the app would; its meaning is in each site language's dictionary
 * (`src/i18n/<language>.ts`, `meanings`).
 */
export interface SampleTerm {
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
      universally: { met: 6, known: 3 },
      acknowledged: { base: "acknowledge", met: 5, known: 2 },
      possession: { met: 9, known: 7 },
      fortune: { met: 12, known: 11 },
      "in want of": { met: 2, known: 0 },
      neighbourhood: { met: 4, known: 3 },
      surrounding: { met: 3, known: 2 },
      rightful: { met: 1, known: 0 },
      property: { met: 7, known: 5 }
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
      "évêque": { met: 3, known: 1 },
      vieillard: { met: 1, known: 0 },
      environ: { met: 14, known: 12 },
      occupait: { base: "occuper", met: 4, known: 3 },
      "siège": { met: 4, known: 1 },
      quoique: { met: 5, known: 3 },
      "en aucune manière": { met: 1, known: 0 },
      bruits: { base: "bruit", met: 3, known: 1 },
      propos: { met: 4, known: 2 },
      "diocèse": { met: 1, known: 0 }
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
      unruhigen: { base: "unruhig", met: 3, known: 1 },
      "träumen": { base: "Traum", met: 8, known: 7 },
      erwachte: { base: "erwachen", met: 4, known: 2 },
      ungeheueren: { base: "ungeheuer", met: 2, known: 0 },
      ungeziefer: { met: 1, known: 0 },
      verwandelt: { base: "verwandeln", met: 3, known: 1 },
      panzerartig: { met: 1, known: 0 },
      "gewölbten": { base: "gewölbt", met: 2, known: 0 },
      "bogenförmigen": { base: "bogenförmig", met: 1, known: 0 }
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
      "吾輩": { met: 2, known: 0 },
      "名前": { met: 20, known: 19 },
      "生れた": { base: "生れる", met: 5, known: 4 },
      "とんと": { met: 1, known: 0 },
      "見当": { met: 2, known: 0 },
      "薄暗い": { met: 3, known: 1 },
      "記憶": { met: 6, known: 4 }
    }
  }
];
