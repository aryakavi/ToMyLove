# Untukmu

A small private scrapbook site. Built with [Astro](https://astro.build), static output, no framework.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built output
```

## Edit content

Everything text-based lives in `src/data/site.ts` — her name, your name, the start date used by
the day counter, and the button label. Change it there once and every page follows.

Pages:

| File | Page |
| --- | --- |
| `src/pages/index.astro` | Sealed envelope, click to enter |
| `src/pages/home.astro` | Day counter (stub, more to come) |

Photos go in `public/photos/` once the gallery is built. Compress before committing.

## Deploy

Static site, no server needed.

1. Push this repo to GitHub.
2. On [Vercel](https://vercel.com): **Add New → Project → Import** the repo.
3. Framework preset auto-detects Astro. Build `npm run build`, output `dist`. Deploy.
4. In **Settings → Domains**, note the URL. Keep it unlisted, don't post it anywhere public.

`noindex` is already set in `src/layouts/Base.astro`, so search engines stay out.

## Notes

- Keep the GitHub repo **private** if it will hold real photos.
- Strip EXIF/GPS from photos before committing.
- Fonts load from Google Fonts; self-host them later if you want zero third-party requests.