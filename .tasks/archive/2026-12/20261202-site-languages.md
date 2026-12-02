---
id: 20261202-site-languages
status: completed
queue: current
depends_on: []
created: 2026-12-02
updated: 2026-12-02
---

# Goal

errantant.com in the languages the app speaks (user request 2026-12-02: "add language support for the site (what we
support in the app)"), plus a hero tweak from the same review: the tagline and everything under it set lower.

## Acceptance (draft)

- Every page of the site reads in each of the app's 23 interface languages (en-US, fr, de, es, it, pt-BR, ru, uk, cs,
  da, nl, fi, el, hu, nb, pl, ro, sv, tr, ko, ja, zh-CN, zh-TW), with a way to switch language.
- Feature and control names match the app's own translations (`ErrantAnt/src/ErrantAnt.App/Resources/Tunables/Locales/*.json`,
  769 keys each; e.g. fr: Word panel's Met in "Rencontré dans", Knew it "Je savais", Mastered "Maîtrisé").
- Hero: the tagline, lede, buttons and platforms line sit lower than the title (done locally, see Validation).

## Design

### Verified facts (2026-12-02)

- The site is Astro 7.4.2, static, two pages (home, privacy); about 3,600 words of components and data, most of it
  the home sections, the privacy policy and the reading sample's meanings. Astro has built-in i18n routing
  (`i18n.locales`, `prefixDefaultLocale`, `astro:i18n` helpers).
- The app's 23 locales are the learning languages; the site already lists them in `src/data/site.ts`.
- CJK text falls back to system fonts (Source Serif 4 / Source Sans 3 have no CJK).

### Decided (user, 2026-12-02)

- The privacy policy is translated in every language, with a line that the English version prevails if they differ.
- First visit to `/`: the browser's language picks the page and the choice is remembered; a language menu always
  switches. Links to a language's address open as sent.
- The reading sample's meanings are in the visitor's language (English for English).

### Design (proposed details mine)

- **Routing**: Astro's built-in i18n, `defaultLocale: "en"`, `prefixDefaultLocale: false`; addresses `/`, `/privacy/`
  and `/<lang>/`, `/<lang>/privacy/` with lower-case tags `fr`, `de`, `es`, `it`, `pt-br`, `ru`, `uk`, `cs`, `da`,
  `nl`, `fi`, `el`, `hu`, `nb`, `pl`, `ro`, `sv`, `tr`, `ko`, `ja`, `zh-cn`, `zh-tw` (`[lang]/index.astro` and
  `[lang]/privacy.astro` with `getStaticPaths`, sharing the existing page components). `<html lang>`, `hreflang`
  alternates and `x-default`, per-language title and description.
- **Strings**: `src/i18n/` with one dictionary per locale (`en.ts` the source shape, the others typed against it), and
  a `t(locale)` helper; components take the locale and read their strings from it. The reading sample keeps its book
  pages; each term's meaning becomes a per-locale table in the dictionaries (English stays the fallback while a
  language is being filled).
- **Terms**: every feature and control name copied from the app's locale file for that language (`UI.Shell.*`,
  `UI.WordPanel.KnewIt`, `DidNotKnowIt`, `Mastered`, `MetIn`, …), so the site and the app say the same thing.
- **Landing**: a tiny inline script on `/` only: if no choice is stored (`localStorage` `site.lang`) and the first of
  `navigator.languages` maps to a site language other than English, `location.replace` to it; picking a language in
  the menu stores it (choosing English stores `en`, so `/` stays English afterwards). Search engines read every page
  through `hreflang`, unaffected by the script.
- **Language menu**: a compact button with the current language's own name in the header (opens a list of the 23
  names, each linking to the same page in that language) and the same list in the footer.
- **Fonts**: Greek, Cyrillic and Vietnamese ranges are already in the Fontsource subsets; CJK uses system fonts (the
  stack already lists them); Korean added to the serif and sans stacks (`"Apple SD Gothic Neo"`, `"Malgun Gothic"`,
  `"Noto Sans KR"`).

### Translation quality

Written by me from the English source, with the app's own terms; no native-speaker review is available here. The user
can point at any line to change.

## Scope

`src/` (pages, components, i18n dictionaries), `astro.config.mjs`, README. Not: the app's locale files, new languages
beyond the app's.

## Execution slices

- [x] Hero: tagline and below lower than the title (pushed on its own, 2026-12-02).
- [x] **Tracer**: i18n routing, the dictionary shape and `t()`, every component reading from it, the language menu and
  the landing script, with English and French complete (home, privacy, sample meanings). Proves the structure on a
  real second language before the other 21.
- [x] The other 21 languages (four parallel subagents, each checked with `.tmp/i18n/check.mjs`), CJK pages checked.
- [x] README.

## Current state

Completed 2026-12-02, not yet committed (waiting for the user's commit and push request). Notes from the translators
for the app's own locale files (outside this task): pl, cs, ro and da, sv, nb, fi, hu, el lack the AI strings
("Translate with AI", "Generate", natural voices; pl/cs/ro have 563 of 769 keys); nl, da, sv, el keep English "Translate
with AI" inside `UI.Dictionaries.UntranslatableNoPack`/`NoEngine`; zh-TW "Tile" is 磚塊 (方塊 elsewhere); tr uses
"Kelimeler" for both Words and Vocabulary; cs "Reset all data" reads "Obnovit" (restore); ru "known" reads "понято";
Greek "Word panel" and Boards both use "πίνακας"; de and hu mix formal and informal address in a few strings.

## Validation

Results (2026-12-02):

- `node .tmp/i18n/check.mjs`: all 22 dictionaries ok (same shape as `en.ts`, placeholders and bold marks kept; only
  it/nl "Privacy" equals English, the normal word there).
- Build: 46 pages, no errors. `node .tmp/i18n/check-dist.mjs`: every page has its `lang` tag, a title, 24 `hreflang`
  links in its head and none of `en.ts`'s sentences in its text (46 ok).
- French in headless Chrome: home, sample (meanings in French), menu (links to the same page in each language, header
  links stay in /fr/), privacy with the English-prevails line and its five bold leads.
- Landing: accept-language fr → `/fr/`, zh-TW → `/zh-tw/`, pt-PT → `/pt-br/`, no → `/nb/`, ko → `/ko/`; after picking
  English in the menu, `/` stays English (`site.lang` = en).
- Rendered: ja, zh-tw, ko, el heroes; ja and zh-tw samples (meanings 事実として認められた, 公認的，被視為事實的); ja
  privacy; de at 390 px (no sideways scroll, title on one line). Headings now balance their lines (`text-wrap:
  balance`), which fixed a lone 字。 on the zh-tw sample heading.
- Not checked: native-speaker review of the translations; Safari and Firefox.

Plan:

- Build: 2 × 23 pages generated, no errors.
- One language exercised in headless Chrome (French): home and privacy read in French, the sample's meanings in French,
  the menu switches to German on the same page; the English binding line on the privacy page.
- The other languages by a derived check: a script over `dist/` that every page has its `lang`, title, the 23
  `hreflang` links, no English source sentence left in the body (beyond names and the book pages), and every dictionary
  key filled; one rendered look at ja, zh-tw and ko for CJK fonts and line breaks, and at el or ru for Greek/Cyrillic.
- Landing: with a fresh profile and `--lang=fr`, `/` goes to `/fr/`; after picking English, `/` stays English.
- Hero result (done):

- Hero (2026-12-02, headless Chrome at 1438 × 766, the user's window): title top 181 → 210 px, tagline 325 → 411,
  buttons 536 → 622, platforms line ends at 711 inside the 766 px hero; at 390 × 844 unchanged layout (tagline 12 px
  lower).

## Decisions

- 2026-12-02: Privacy policy translated, English binding; auto language on first visit with a remembered choice and a
  menu; sample meanings in the visitor's language (user).
- 2026-12-02: Push the hero spacing change now, on its own (user).
