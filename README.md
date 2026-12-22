# the-whiz.dev

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/preview-light.png" />
  <img alt="the-whiz.dev preview" src="docs/preview-dark.png" />
</picture>

Source for [the-whiz.dev](https://the-whiz.dev), the personal website of **Radu Chiriac** (`The-Whiz`), HPC & Linux Infrastructure Engineer.

The site uses an industrial spec-sheet layout built on **Astro 7**, **Tailwind CSS v4**, and **Vercel**. Pages pre-render as static HTML and include an edge-cached Astro Server Island for live GitHub activity.

## Features

- Static-first pages (`/`, `/now`, `/books`, `/shdc`, `/hls`, `/colophon`, `/privacy`, `/404`) with native cross-document View Transitions.
- A home page that opens with the two books, then GitHub activity, a backup script from the public labs with notes beside it, work, and projects. The script lines are copied from `07-backups/restore-drill.sh` in the self-hosting labs into `restoreDrill` in `src/data/site.ts`, so update both together.
- English, Romanian, and German versions of every page (`/`, `/ro`, `/de`) with translated URL slugs (`/de/buecher`, `/ro/carti`), hreflang alternates, and a localized sitemap. The slug table is `SLUGS` in `src/i18n/locales.ts`; the old English-slug URLs under `/ro` and `/de` redirect to it. Copy lives in `src/data/site.ts` and `src/i18n/ui.ts`, with each string's translations side by side.
- Plain spec-sheet design: sentence-case headings, one orange accent (`--signal` for graphics and `--signal-ink` for text) for labels, link underlines, the footer, and the scrollbar, and no uppercase eyebrows or `·`-separated keyword strings.
- System-default Light and Dark theme (`prefers-color-scheme`) with zero first-paint flash and a `localStorage` toggle.
- Edge-cached Astro Server Island (`server:defer`) showing live GitHub public repo count, latest updated code repository, recently pushed repos with their language, and a 52-week activity chart with keyboard, touch and pointer controls. A profile link is available while data loads. Missing metrics are marked and partial responses are not cached.
- A two-row header below 768px, monogram-only branding below 360px, and an email link in every footer.
- Book titles, self-hosted WebP covers (256px and 540px wide, twice their display size, rendered from the cover artwork as near-lossless WebP so small text stays sharp; loaded in the background on every page and cached for a day), companion resources, and one localized Amazon listing per book for both formats. The companion pages include copyable Chapter 1 clone commands.
- Self-hosted typography (`Space Grotesk Variable` and `IBM Plex Mono`).
- Zero-JS Buttondown newsletter signup (`src/components/NewsletterRow.astro`) on `/books`, `/shdc`, and `/hls` with per-page source tags (`books`, `shdc`, `hls`), double opt-in, and matching disclosures on `/privacy`, which also covers the plain outbound Amazon Attribution links on US pages and the cookies set by Cloudflare's bot check.
- Cookieless performance telemetry via `@vercel/speed-insights/astro`.

## Tech stack

- Framework: Astro 7 (`output: 'static'` with `@astrojs/vercel` and `@astrojs/sitemap`)
- Language: TypeScript (strict)
- Styling: Tailwind CSS v4 (`@tailwindcss/vite`)
- Typography: `@fontsource-variable/space-grotesk`, `@fontsource/ibm-plex-mono`
- Package manager: Bun
- Hosting and telemetry: Vercel and `@vercel/speed-insights`
- Newsletter: Buttondown (plain HTML form POST, double opt-in, no client JS)

## Local development

Prerequisite: Bun

```bash
bun install
bun run dev
```

Open `http://localhost:4321`.

## Scripts

- `bun run dev`: start the Astro development server
- `bun run check`: run Astro and TypeScript diagnostics (`astro check`)
- `bun run build`: run `astro check && astro build`
- `bun run preview`: preview the production build locally

## License

MIT. See [LICENSE](LICENSE).
