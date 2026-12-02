# ErrantAnt.Website

The website of Errant Ant at errantant.com, in the app's Gouache look: a home page and the app's privacy policy, in
the app's 23 interface languages. It is an Astro static site with no UI library: `src/layouts/BaseLayout.astro` holds
the head, header and footer, the home page's sections are components in `src/components/` (the painted hero, the "Try a
page" reading sample with its Word panel, how it works, features, languages, and the closing store buttons), store
links and contact live in `src/data/site.ts`, and the reading sample's book pages in `src/data/passages.ts`. Styles are
`src/styles/site.css`, on the app's Gouache scheme colors; Source Serif 4 and Source Sans 3 are self-hosted through
Fontsource.

Languages: `src/i18n/locales.ts` lists them (path, HTML tag, the app locale file its terms come from, own name);
English pages live at `/` and `/privacy/`, the others at `/<path>/` and `/<path>/privacy/` (`src/pages/[lang]/`),
through Astro's i18n routing. All text is in one dictionary per language, `src/i18n/<path>.ts`, typed against the
English source `src/i18n/en.ts`, with the reading sample's meanings in that language; feature and control names follow
the app's own translations (`ErrantAnt/src/ErrantAnt.App/Resources/Tunables/Locales/`). The privacy policy says on
every translation that the English version applies. A first visit to `/` goes to the browser's language unless a
language was picked from the menu before (`localStorage` `site.lang`).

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
