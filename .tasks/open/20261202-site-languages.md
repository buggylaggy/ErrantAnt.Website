---
id: 20261202-site-languages
status: ready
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
- [ ] **Tracer**: i18n routing, the dictionary shape and `t()`, every component reading from it, the language menu and
  the landing script, with English and French complete (home, privacy, sample meanings). Proves the structure on a
  real second language before the other 21.
- [ ] The other 21 languages, CJK font stacks checked on the Chinese, Japanese and Korean pages.
- [ ] README.

## Current state

Ready (2026-12-02). Hero tweak committed and pushed separately.

## Validation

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
