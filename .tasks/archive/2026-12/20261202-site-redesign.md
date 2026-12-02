---
id: 20261202-site-redesign
status: completed
queue: current
depends_on: []
created: 2026-12-02
updated: 2026-12-02
---

# Goal

Redesign errantant.com, home page and privacy policy, whose style and content are outdated against the app as it ships
today (user request 2026-12-02: "The style and design is totally outdated, include the privacy policy. redesign the site
first please, no asking required, surprise me with new design").

## Acceptance

- The site looks like today's Errant Ant: the live Steam art (the quiet library painting, the "Errant Ant" serif title
  and its tagline "Learn languages through reading"), the Gouache palette and the app's fonts (Source Serif 4, Source
  Sans 3), the Reader's Edition icon, and screenshots of the current app.
- The home page says what the app does today and how to get it: Steam (Windows, macOS, Linux; and the free demo) and the
  Microsoft Store.
- The privacy policy matches what the app does today and keeps "We do not collect personal data".
- Home and privacy pages work on desktop and phone widths; the site builds for GitHub Pages as before.

## Design

### Verified facts (2026-12-02)

- Astro static site on GitHub Pages (`.github/workflows/deploy.yml` on push to `main`), `vui-web` 0.3.1 from
  `packages/` for the top bar, pivot pages, tile wall, picture roll and backdrop; graph-paper "paper" look from Oct 2026
  with four screenshots of the old paper scheme and the old library-art banner.
- The app now ships the Gouache look (scheme `errantant-gouache`: canvas #F5E1BE, chrome #EDCF9E, raised #FBEBD0, ink
  #26304A, muted #6B5536, cloth #2C3A5A, clothPale #C9CFDF, line #DDB67C, ribbon #A8432C), a painted start page with
  frosted tiles, the quiet library art on Steam, the Reader's Edition icon, Source Serif 4 / Source Sans 3 / Source Han
  Serif, a free Steam demo (app 5533310), macOS on Steam, the Translate panel and AI translation, system lookup on
  macOS, WebDAV sync, Generate, 13 UI languages.
- Network features the policy must cover (app docs): Project Gutenberg (and its mirrors), GitHub (dictionary and
  translation pack downloads), AI connections with the user's own keys (OpenAI, Anthropic, OpenRouter, Gemini,
  DeepSeek, Groq, custom/local servers) and the Claude Code / Codex CLI agents, WebDAV sync to the user's own server.
  macOS system lookup reads selections and screen regions on the device (Accessibility, Screen Recording, Vision).

### Decisions

- 2026-12-02: The user delegated every design choice ("no asking required, surprise me"). Choices below are
  `(delegated)`.
- (delegated) A one-page long-scroll landing page plus the policy page, replacing the tile wall's single grid: a
  full-bleed painted hero (the quiet library art, title, tagline, store buttons), an interactive "try a page" reading
  sample where clicking a colored word opens a Word panel, the reading loop in three steps, feature sections with fresh
  screenshots on frosted panels, a languages band, and a closing call to action. Alternative: keep the tile wall and
  only reskin it; rejected because the user called the design itself outdated.
- (delegated) Drop `vui-web` from the site: the new layout uses none of its tile wall, pivot or graph backdrop; its
  motion language stays in the app. Alternative: restyle VUI.Web's tiles; rejected as the tile wall no longer carries
  the page.
- (delegated) Fonts self-hosted through `@fontsource-variable/source-serif-4` and `source-sans-3` (OFL, unicode-range
  subsets), CJK falling back to system fonts.
- (delegated) The privacy policy keeps "We do not collect personal data" and adds AI connections, CLI agents, WebDAV
  sync, macOS system lookup and the stores. It does not mention the hosted translation service, which is not built yet
  (ErrantAnt task `20261202-hosted-term-translation` adds its section when it ships).
- (delegated) Commit only after the user asks; push (which deploys errantant.com) only on request.

## Scope

`src/`, `public/`, `package.json`, `astro.config.mjs`, `README.md` of this repo. Not: VUI.Web, the app, the Steam page.

## Execution slices

- [x] Fresh screenshots of the shipped app (Steam build `build/Steam/content/linux`, a copy of the seeded data in
  Gouache with tile opacity and grid back at their defaults, window 1600 × 1000 on Xvfb), WebP: start page, reader with
  the Word panel, Vocabulary, Map, Translate (its AI result came from the data's own OpenRouter connection, one call).
- [x] New layout and styles, home sections, interactive reading sample (English, French, German, Japanese openings of
  public-domain books), store links.
- [x] Privacy policy rewrite on the new page style.
- [x] README updated; `vui-web` and its tarball, the old banner, wall and tile art removed.

## Current state

Completed 2026-12-02. First round `fb90283`; the second round (the user's review: word marks, cached favicon and
screenshots, doubled window bar, one-line title, the user's Mac start page screenshot) committed and pushed at the
user's request. The serif text in the user's screenshot came from a custom font set in their Chrome, not the site.

## Validation

Second round (2026-12-02, same harness): marks are inline spans (role button, Enter/Space) padded 0.07em with no
negative margins, so "occupait le siège" keep their spaces (captured, French page); screenshots moved to
`src/assets/screenshots/` and imported (built as `start-page.q6l8sWjj.webp` etc.), the window bar removed, the start
page is the user's Mac capture; favicon and touch icon links carry `?v=readers-edition`, the link preview is the new
file `social-quiet-library.jpg` (85 KB); the title stays on one line at 390, 1061 and 1600 px (one line box each).

First round:

Results (2026-12-02, `npx astro build`, served from `dist/` by `python3 -m http.server`, headless Chrome 158 driven over
CDP from `.tmp/cdp.mjs`):

- Build: 2 pages, no errors or warnings; `dist/` 2.4 MB, no `vui` left in the HTML.
- Rendered at 1280 × 800: hero (title, tagline, store buttons, floating Word card over the painting), Try a page,
  How it works on frosted panels over the Gouache painting, features with the new screenshots, languages, closing call
  to action, footer; privacy page. At 390 × 844: hero on the portrait crop, reading sample in one column, policy;
  `scrollWidth` 390 (no sideways scroll).
- Reading sample (scripted clicks, DOM read back): "acknowledged" first (40%, known · 2 of 5, its sentence with the
  word marked); "in want of" 0 of 2 → two Knew it → 2 of 4, strength 1 → 0.5; Mastered → strength 0, pressed; the
  Japanese tab shows its page and hides the English one; 見当, "en aucune manière" and "Träumen" (counted as Traum)
  open with their sentences; punctuation stays on the line of the word before it.
- Links in the built HTML: Steam `store.steampowered.com/app/5507590` (also the demo button), Microsoft Store
  `apps.microsoft.com/detail/9PD02WCJVDQC`, `/privacy/`, `mailto:dev@buggylaggy.com`.
- Not checked: Safari and Firefox rendering (`color-mix`, `backdrop-filter`, `:lang`), real phones.
