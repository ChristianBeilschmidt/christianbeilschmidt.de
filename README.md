# christianbeilschmidt.de

Personal Website, built with [Astro](https://astro.build) and
[Tailwind CSS](https://tailwindcss.com).

The start page is available in German (`/`) and English (`/en/`); the legal
notice (`/impress/`) is German only.
Visitors whose browser does not prefer German are redirected from `/` to `/en/`
unless they picked a language via the switcher.

## Development

Requires Node.js 26 (see `.nvmrc`).

```sh
npm install
npm run dev      # dev server on http://localhost:4321
npm run build    # static build into dist/
npm run preview  # serve dist/ locally
npm run format   # format all files with Prettier
npm run lint     # check formatting and lint Markdown
```

- Texts of the start page: `src/i18n/ui.ts`
- Publications (entries with `"selected": true` appear on the start page):
  `src/data/publications.json`
- Contact links, open-source projects and education: `src/data/profile.ts`
- Legal notice and privacy policy: `src/pages/impress.astro`

Pushes to `main` are built and deployed to GitHub Pages by
`.github/workflows/deploy.yml`.

## Resources

### Fonts

Only self-hosted fonts are used (no system fonts), installed from npm via
Fontsource:

- Noto Sans (body text) via
  [`@fontsource-variable/noto-sans`](https://fontsource.org/fonts/noto-sans)
- Noto Sans Symbols 2 (symbols such as ✓ ★ ✉) via
  [`@fontsource/noto-sans-symbols-2`](https://fontsource.org/fonts/noto-sans-symbols-2)
- Noto Sans Math (arrows and math such as ↵ ⇒ ≤) via
  [`@fontsource/noto-sans-math`](https://fontsource.org/fonts/noto-sans-math);
  its `@font-face` is declared in `src/styles/global.css`
  - all Noto fonts: SIL Open Font License 1.1,
    [source](https://github.com/notofonts)
- Newsreader (headings, with optical sizes) via
  [`@fontsource-variable/newsreader`](https://fontsource.org/fonts/newsreader)
  ([source](https://github.com/productiontype/Newsreader))
  - SIL Open Font License 1.1
