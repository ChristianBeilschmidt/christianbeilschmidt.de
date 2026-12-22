# AGENTS.md

Guidance for AI coding agents working in this repository.

Personal website of Dr. Christian Beilschmidt: a static Astro 7 site with
Tailwind CSS 4, deployed to GitHub Pages at
<https://www.christianbeilschmidt.de>.

## Commands

Node.js 26 is required (`.nvmrc`; `nvm use`).

```sh
npm run dev      # dev server on http://localhost:4321
npm run build    # static build into dist/, validates the content schema
npm run preview  # serve dist/
npm run format   # format all files with Prettier
npm run lint     # Prettier check + markdownlint (CI runs this too)
```

There are no tests.
Config: `.prettierrc.json`, `.markdownlint-cli2.jsonc`.
Prettier also sorts Tailwind classes.
Markdown is written one sentence per line, wrapped at 80 characters;
`npm run format` does both, markdownlint enforces them.
Prettier's Astro plugin can move punctuation after an inline link onto its own
line, which renders as a space (`GitHub .`); keep such lines short (e.g. put
long URLs in a frontmatter constant) and check the rendered text after
formatting.
Type checking needs `@astrojs/check`, which is not a dependency.
Install it without saving first; otherwise `astro check` waits on an interactive
install prompt:

```sh
npm i --no-save @astrojs/check typescript && npx astro check
```

Pushes to `main` build and deploy via `.github/workflows/deploy.yml` (official
Pages actions; Pages source is "GitHub Actions", not a gh-pages branch).
Pull requests are built but not deployed.

**PageSpeed.** After changes to layout, fonts, images or scripts, check the
deployed pages (`/`, `/en/`, `/impress/`) on mobile and desktop with
[PageSpeed Insights](https://pagespeed.web.dev/).
Keep all four categories (performance, accessibility, best practices, SEO) at 95
or above.
Performance varies between runs with network and throttling, so repeat a single
lower run before acting on it; the other three are deterministic, so a lost
point there usually points to a real issue worth fixing.
The keyless PageSpeed API often hits its daily quota; then run Lighthouse
locally, which uses the same audits:

```sh
npx lighthouse https://www.christianbeilschmidt.de/ --preset=desktop
npx lighthouse https://www.christianbeilschmidt.de/  # mobile
```

Lighthouse needs a Chrome or Chromium binary (set `CHROME_PATH` if it is not
found).

## Architecture

**Languages and routing.** German is the default locale at `/`, English at
`/en/` (Astro i18n, `prefixDefaultLocale: false`).
Both start pages render the same `src/components/Home.astro` with a `lang` prop;
all UI strings live in `src/i18n/ui.ts` (keys must exist in both languages).
The legal page `src/pages/impress.astro` (`/impress/`) is German only.

**Language redirect.** `src/layouts/Base.astro` injects an inline script (only
on `/`, via `languageRedirect`) that sends browsers not preferring German to
`/en/`.
The switcher in `src/components/LanguageSwitch.astro` stores an explicit choice
in `localStorage` (`lang`), which overrides the browser language.
The English page `/en/` never redirects.
The privacy policy describes this behavior.

**Publications.** `src/data/publications.json` holds the complete list (papers,
talks, abstracts, …).
It is an Astro content collection defined in `src/content.config.ts`, so a wrong
`type` or missing field fails the build.
Entries with `"selected": true` appear on the start page, sorted newest first.
Contact links (with brand icons), open-source projects and education stay in
`src/data/profile.ts`.

**Keeping publications up to date.** The list is maintained by hand and has to
be refreshed from time to time against these sources:

- [geoengine.de `src/data/publications.json`](https://github.com/geo-engine/geoengine.de/blob/main/src/data/publications.json):
  Geo Engine publications, talks and workshops.
  It only covers Geo Engine work, so papers like EDBT 2018 are added here only.
  Fixes found here (typos, dead links) are worth a PR there as well.
- [DBLP](https://dblp.uni-trier.de/pid/163/0654.html) and
  [Google Scholar](https://scholar.google.com/citations?user=LC4gi9EAAAAJ):
  complete paper lists.
  Both block automated requests; use the OpenAlex or Crossref APIs instead, or
  ask the owner to check.

Prefer `https://doi.org/…` URLs, and keep the owner's selection when adding
entries.

**Fonts: no system fonts.** The owner requires that every glyph comes from a
self-hosted web font (Fontsource), on every OS:

- Body: Noto Sans (variable); headings: Newsreader (variable, imported via
  `opsz.css` so the optical-size axis is active; 300 for the large name, 400 for
  other headings, 500 for the header name).
  Noto Sans Symbols 2 and Noto Sans Math are glyph fallbacks in both stacks for
  arrows, math and symbols.
  Imports are in `Base.astro`, the stacks in `src/styles/global.css`
  (`--font-sans`, `--font-serif`).
- Noto Sans Math is declared by hand in `global.css`, because Fontsource's CSS
  limits it to the Latin range.
- Don't use `font-mono`/`<code>`/`<pre>` (they fall back to system monospace
  fonts) and don't add `ui-sans-serif`/`system-ui` to font stacks.
- To verify, query `CSS.getPlatformFontsForNode` via the Chrome DevTools
  Protocol in a headless browser and check `isCustomFont` for every element.

**Tailwind 4.** Configuration lives in CSS (`@theme` in `global.css`); there is
no `tailwind.config.js`.

**Design.** Calm, text-led layout: white ground, hairline dividers, serif
headings, one accent color.
The palette is defined in `@theme` (`ink`, `ink-soft`, `ink-nav`, `muted`,
`line`, `line-soft`, `button-line`, `petrol`, `petrol-dark`); use these tokens
instead of Tailwind's default colors.
All text colors pass WCAG AA on white.
The start page sections use `src/components/Section.astro` (label column plus
content); sizes scale with `clamp()`, and the header navigation is hidden below
the `md` breakpoint.

**HTML compression is off** (`compressHTML: false` in `astro.config.mjs`)
because it removed the space between text and a following inline link at line
breaks.
Keep it off, or check rendered text when changing it.

**Legal page.** Impressum (§ 5 DDG) and privacy policy are written from scratch
for this site; there is no generator text or attribution.
The privacy policy describes the actual processing: GitHub Pages hosting and
logs, the US transfer under the Data Privacy Framework, the `localStorage`
language choice, e-mail via netcup (processing agreement in place), and plain
links.
Any change that adds cookies, tracking, embedded third-party content, new
storage or new external requests must be reflected there.
When revising the texts, use
[legal-templates-de](https://github.com/lennartorlando/legal-templates-de) (CC0,
unreviewed drafts) as a checklist for mandatory content and the current legal
framework; it was used that way for the objection-right paragraph and the DPF
adequacy date.
It needs no attribution on the site.
