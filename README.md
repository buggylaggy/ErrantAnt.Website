# ErrantAnt.Website

The website of Errant Ant at errantant.com, in the app's Gouache look: a home page and the app's privacy policy, in
the app's 23 interface languages. It is an Astro static site with no UI library: `src/layouts/BaseLayout.astro` holds
the head, header and footer, the home page's sections are components in `src/components/` (the painted hero, the "Try a
page" reading sample with its Word panel, how it works, features, languages, and the closing store buttons), store
links and contact live in `src/data/site.ts`, and the reading sample's book pages in `src/data/passages.ts`. Styles are
`src/styles/site.css`, on the app's Gouache scheme colors; Source Serif 4 and Source Sans 3 are self-hosted through
Fontsource.

Errant Tools has its own pages under `/tools/`: a home page (`src/components/tools/ToolsHome.astro`, "Keycaps": the
four F1–F4 keys choose the scene its showcase plays, then each tool, Free and Pro, and a line to Errant Ant) and its
privacy policy (`/tools/privacy/`, the same `PrivacyPolicy` component given Errant Tools' text). Its styles are
`src/styles/tools.css`. The showcase's moving preview (`ToolPreview.astro`, played by `src/scripts/toolPreview.ts`) is a
port of the app's own `src/ErrantAnt.App/Tools/ToolPreview.cs`, with its scenes, timings and motion; its words are
copied from the app's locale files and its icons (`public/tools-icons/`) from the app's. The header's switch moves
between the two products' pages in the same language, and the layout, header and footer take Errant Tools' name and icon
(`public/art/errant-tools-*`, `public/errant-tools.ico`) on its pages. Errant Tools' Microsoft Store address is
`stores.toolsMicrosoft` in `src/data/site.ts`; while it is null the pages say the app is coming soon.

Languages: `src/i18n/locales.ts` lists them (path, HTML tag, the app locale file its terms come from, own name);
English pages live at `/`, `/privacy/`, `/tools/` and `/tools/privacy/`, the others under `/<path>/` (`src/pages/[lang]/`),
through Astro's i18n routing. All text is in one dictionary per language, `src/i18n/<path>.ts`, typed against the
English source `src/i18n/en.ts`, with the reading sample's meanings in that language; feature and control names follow
the app's own translations (`ErrantAnt/src/ErrantAnt.App/Resources/Tunables/Locales/`). The privacy policy says on
every translation that the English version applies. A first visit to `/` goes to the browser's language unless a
language was picked from the menu before (`localStorage` `site.lang`); so does a first visit to `/tools/`.

Discoverability: every page's head carries its description, canonical address, hreflang alternates and Open Graph tags,
and the two home pages a JSON-LD `SoftwareApplication` (platforms, store links, the publisher from `src/data/site.ts`).
Three endpoints in `src/pages/` are built from the same page list (`sitePages` in `src/i18n/locales.ts`), dictionaries
and `site.ts`: `/sitemap.xml` (every page in every language with its alternates), `/robots.txt` (every crawler, AI
crawlers included, may read everything) and `/llms.txt` (both apps in brief for AI agents, from the English text).

Images: `public/art/` holds WebP copies of the author's Steam art in the ErrantAnt repository's `Assets/Steam/` (the
quiet library painting `library_hero_r3_03_quiet_library_3840x1240.png`, the painted start page background
`gouache-c-home-background-1920x1080.png`) and of the Reader's Edition app icon
(`src/ErrantAnt.App/Resources/Assets/AppIcon/readers-edition.png`), which also gives `favicon.ico` and
`apple-touch-icon.png`; the link preview `social-quiet-library.jpg` is cut from `store_header_capsule_quiet_library_with_tagline_920x430.png`.
`src/assets/screenshots/` holds screenshots of the shipped app, 1600 px wide (the start page from the author's Mac), imported so each build names them by content. The favicon and touch icon links carry a `?v=` query so browsers drop the old pixel icon. The store buttons carry the stores' own marks:
`microsoft-store-badge.svg` is Microsoft's "Download from the Microsoft Store" badge as served at
`get.microsoft.com/images/en-us%20dark.svg`, and `steam-logo.svg` is Valve's Steam logo from its store header, given a
valid viewBox and the white that Valve's brand guidelines set for dark backgrounds.

## Local development

```bash
npm install
npm run dev
```

Build the production site into `dist/` and serve it locally with:

```bash
npm run build
npm run preview
```

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys each push to `main`. In the repository settings,
select **GitHub Actions** as the Pages source and set `errantant.com` as the custom domain; the build already contains
`public/CNAME` for that domain. DNS records for errantant.com still need to point to GitHub Pages at the domain
provider.
