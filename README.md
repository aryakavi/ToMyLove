# Untukmu

A small private scrapbook site. Built with [Astro](https://astro.build), static output, no framework.

**Read [`PLAN.md`](./PLAN.md) first** — pages, palette, motion rules, build order, privacy checklist.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built output
```

## Pages

| Route | File | What |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Sealed envelope, flap opens on hover/tap, letter slides out |
| `/home` | `src/pages/home.astro` | Day counter, hero polaroid, three featured photos |
| `/galeri` | `src/pages/galeri.astro` | Polaroid wall, click for lightbox |

## Edit content

Everything text lives in data files, never in pages:

| File | Holds |
| --- | --- |
| `src/data/site.ts` | her name, your name, start date, day counter helper |
| `src/data/photos.ts` | photo list: id, src, alt, caption, date, rotation, tone |

Photos are optional. A photo with no `src` renders a drawn placeholder (sage / blush / sky
gradient with `foto kita`), so the site is never broken while you are still gathering pictures.

To add a real photo:

1. Put the file in `public/photos/` — compress to 1200px longest edge first, strip EXIF.
2. Add `src: '/photos/your-file.jpg'` to that entry in `src/data/photos.ts`.

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--cream` | `#FFF8F0` | ground |
| `--olive` / `--olive-deep` | `#6E7F52` / `#4F5D3A` | structure, army green |
| `--sage` | `#9DAB8A` | soft dividers |
| `--rose` / `--rose-deep` | `#D99A9A` / `#B8706F` | affection, blush |
| `--sky` / `--sky-deep` | `#8FB6D4` / `#4A7A9E` | cool accent |
| `--ink` | `#37342C` | body text |

Blush and sky are decoration only — never body text. Ratio: cream 55%, green 30%, blush 10%, sky 5%.

## Deploy

Static site, no server needed.

1. Push this repo to GitHub (**keep it private**).
2. On [Vercel](https://vercel.com): **Add New → Project → Import** the repo.
3. Framework preset auto-detects Astro. Build `npm run build`, output `dist`. Deploy.
4. Rename the project to something unguessable, then test the URL on a phone.

`noindex` is already set in `src/layouts/Base.astro`, so search engines stay out.

## Notes

- Strip EXIF/GPS from photos before committing.
- Fonts load from Google Fonts; self-host them later if you want zero third-party requests.
- Every animation respects `prefers-reduced-motion`.