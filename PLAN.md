# Untukmu — Build Plan

A private scrapbook site, one link, no account. Cream paper, polaroids, tape, handwritten type,
soft motion. Built with Astro, deployed free on Vercel, kept out of search engines.

> Working rule: this file is the source of truth for *what* and *why*. The code is the source of
> truth for *how*. If they disagree, fix one of them the same day.

## 0. Status

| Day | Scope | State |
| --- | --- | --- |
| 1 | Repo, Astro, tokens, gate, day counter | done |
| 2 | Gate animation, nav shell, page transitions | done |
| 3 | Gallery, lightbox, palette rework, placeholders | done |
| 4 | Timeline | next |
| 5 | Playlist, reasons | planned |
| 6 | Letter, one extra | planned |
| 7 | Real photos, compress, mobile test, deploy | planned |

Not yet live on Vercel. Repo is still **public** — must be flipped to private before real photos.

---

## 1. Goals

| Goal | Not a goal |
| --- | --- |
| Move her when she opens it | Winning a design award |
| Look handmade, not corporate | Feature-complete scrapbook app |
| Work perfectly on her phone | Desktop-first layouts |
| Stay private and unlisted | Public portfolio piece |
| Survive being edited later by you | Zero-maintenance |

Non-negotiable: **she opens it on a phone, on mobile data, in under 3 seconds.** Every decision
serves that.

---

## 2. Stack

| Choice | Why |
| --- | --- |
| Astro 5, static output | Ships HTML + CSS only. No JS framework. Fast on 4G. |
| Plain CSS with design tokens | No Tailwind. The aesthetic is hand-placed, not utility-driven; tokens keep it consistent. |
| `ClientRouter` (Astro View Transitions) | Free cross-page fades, no custom router. |
| Vercel free tier | Import repo, zero config, auto HTTPS, instant rollback. |
| GitHub, private repo | Holds real photos eventually. Must not be public. |

Deviation from the first draft: Tailwind was planned, plain CSS is used instead. Reason: the
scrapbook look is a small number of hand-tuned components (polaroid, tape, seal, letter), not a
large set of utility layouts. Tokens + ~15 component classes beat a utility framework here, and
there is no build-tool surface to break.

---

## 3. Colour system

Cream paper is the ground. Green carries structure, blush carries affection, sky is the cool
accent so the palette does not become one warm mush.

| Token | Hex | Role | Text-safe? |
| --- | --- | --- | --- |
| `--cream` | `#FFF8F0` | page background | — |
| `--cream-deep` | `#F6EAD9` | cards, envelope body, tape | — |
| `--olive` | `#6E7F52` | nav, borders, structural labels | large text only |
| `--olive-deep` | `#4F5D3A` | small text on cream, headings | yes, ~7:1 |
| `--sage` | `#9DAB8A` | dividers, placeholder gradients | no |
| `--rose` | `#D99A9A` | hearts, wax seal, tape, highlights | no, decorative |
| `--rose-deep` | `#B8706F` | large labels, italic eyebrows | large only, ~3.3:1 |
| `--sky` | `#8FB6D4` | links, small cool accents, quiz | no |
| `--sky-deep` | `#4A7A9E` | interactive text on paper | yes, ~4.6:1 |
| `--ink` | `#37342C` | body copy | yes, ~12:1 |
| `--ink-soft` | `#6A6659` | secondary copy | yes, ~5.5:1 |

**Ratio to hold:** cream 55%, green 30%, blush 10%, sky 5%.

Rules:
- Blush and sky are decoration, never body text. Ink on cream for anything readable.
- Green is the only colour allowed to touch structure (borders, rules, nav, tape edges).
- Sky appears at most once per screen, as a small surprise.
- No pure white and no pure black anywhere. Whites are `#FFFDF8`.

Alternates if this feels wrong (swap tokens only, nothing else changes):
- **Cooler, floral:** `--olive: #77896A`, `--sky: #7FA8C9`, `--rose: #E0A6A6`
- **Deeper army:** `--olive: #5A6B42`, `--cream: #FBF4E7`, `--sky: #86AFCB`

---

## 4. Type

| Token | Family | Use |
| --- | --- | --- |
| `--font-serif` | Fraunces | headings, body copy, big numbers |
| `--font-hand` | Caveat | eyebrows, captions, letter, seal names |

Loaded from Google Fonts with `display=swap`, preconnected. Self-host later if you want zero
third-party requests (see §11).

Scale:
- Giant numbers: `clamp(4.5rem, 3rem + 10vw, 9rem)`, tabular numerals
- Page headings: `clamp(2rem, 1.4rem + 2.6vw, 3.2rem)`
- Body: `clamp(1rem, 0.95rem + 0.3vw, 1.125rem)`, line-height 1.6
- Handwritten captions: `1.35rem`–`1.75rem`, never below `1.1rem`
- Small labels: `0.85rem`, letter-spacing `0.06em`, lowercase

---

## 5. Pages

### 5.1 Gate — `/`

The only thing she sees first. Everything else is one tap away.

- Full-viewport cream, faint SVG grain overlay, drifting hearts in the background
- Envelope drawn in SVG: back panel, front pocket with crease folds, top flap, wax seal
- Idle bob (6.5s), wax-seal pulse (3.4s)
- Hover or tap: flap folds edge-on, letter slides out in front of it, seal shrinks away
- Letter shows `untuk {herName}`, three handwriting rules, a small blush heart
- Second tap (or click) navigates to `/home` with a View Transition fade
- Staggered entrance: eyebrow → envelope → hint

Acceptance: no hover needed on touch. Nothing overflows at 360px wide.

### 5.2 Home — `/home`

- Live day counter, biggest thing on the page. `daysTogether(startDate)`, Indonesian formatting
- One hero photo, slightly rotated, taped, with a handwritten caption
- Three smaller polaroids picked from the pool
- One soft line of copy under the counter
- Bottom nav

Acceptance: counter correct for a known date. Cards never overlap at 360px.

### 5.3 Gallery — `/galeri`

- Polaroid wall: responsive grid, each card rotated `-3deg`..`3deg` deterministically by id
- Tape strip at the top of each card, blush translucent, torn edge via `clip-path`
- Real photo → `<img loading="lazy">`; no photo → drawn placeholder (sage→sky gradient, hairline
  heart, `foto kita` in Caveat)
- Click any card → lightbox: dimmed cream backdrop, enlarged card, caption + date, close button
- Esc closes, backdrop click closes, scroll locked while open, focus returns to the card

Acceptance: keyboard-only open/close works. Lightbox never overflows a 360×640 screen.

### 5.4 Timeline — `/kenangan` (not built)

- Vertical line down the centre on desktop, down the left on mobile
- Memory nodes alternate sides, each: date (small, uppercase, olive), photo, one handwritten line
- Scroll-reveal: each node fades up 20px on entry, 80ms stagger
- Data from `src/data/memories.ts`

### 5.5 Playlist — `/playlist` (not built)

- One card per song: title, artist, one handwritten "why this song", Spotify embed
- Embeds use `https://open.spotify.com/embed/track/{id}` — never the share URL
- No autoplay anywhere. A single "play" button at the top, user-initiated
- If a track fails to embed, the card still reads well without it

### 5.6 Reasons — `/alasan` (not built)

- One reason at a time, centred, handwritten, huge
- Tap to advance, subtle slide-up transition, 3-in-3 shuffle so it never repeats
- Counter `07 / 50` in small olive type
- 20 reasons is enough. Funny ones carry the page.

### 5.7 Letter — `/surat` (not built)

- One long handwritten letter, cream card on cream page, generous margins
- Paragraphs fade in on scroll, 600ms, no bounce
- Sign-off in `--font-hand` with your name
- Optional: the riddle that unlocks the secret page

---

## 6. Content checklist

Build with placeholders; fill real content before reveal.

- [ ] 12–20 photos, 1200px longest edge, under 400KB each, EXIF stripped
- [ ] 8–12 memories: date, photo, one line
- [ ] 5–10 songs: title, artist, why
- [ ] 20–50 reasons
- [ ] 1 letter
- [ ] Her name in `src/data/site.ts`
- [ ] `startDate` in `src/data/site.ts` (real first day, `YYYY-MM-DD`)

Placeholders are designed to look deliberate, not broken: drawn polaroids, drafted copy. If the
link goes out with placeholders still in, it should still read as a gift, not a bug.

---

## 7. Data files

All content is data, never hardcoded in pages. One file per concern:

| File | Holds |
| --- | --- |
| `src/data/site.ts` | names, start date, day counter helper |
| `src/data/photos.ts` | photo list: id, src, alt, caption, date, rotation |
| `src/data/memories.ts` | timeline entries |
| `src/data/songs.ts` | playlist entries |
| `src/data/reasons.ts` | reason strings |

Rules:
- `id` is stable and drives rotation, so layout does not jump when photos are added
- `src` stays optional; missing `src` renders the placeholder
- Never import a photo by path from a page — always go through the data file

---

## 8. Motion rules

Slow, soft, never bouncy. Everything between 200ms and 900ms with
`cubic-bezier(0.22, 1, 0.36, 1)`.

| Motion | Duration | Notes |
| --- | --- | --- |
| Page transition | 220ms out / 340ms in | `ClientRouter` |
| Scroll reveal | 600ms, 80ms stagger | `IntersectionObserver`, once |
| Envelope flap | 850ms | ease-out only |
| Letter slide | 750ms, 120ms delay | starts after the flap clears |
| Hover lift | 300ms | `translateY(-6px)` |
| Ambient bob | 6.5s loop | 7px amplitude, no rotation |

Hard rules:
- `prefers-reduced-motion: reduce` kills every animation and transition
- Nothing animates on scroll that changes layout height
- No parallax, no cursor followers, no scrolljacking
- Ambient loops must be ignorable — if you notice them, they are too strong

---

## 9. Build order

Each day ends with a green build, a commit, and a push. Never a half-page.

| Day | Deliverable | Done when |
| --- | --- | --- |
| 1 | Repo, Astro, tokens, envelope gate, day counter | `/` and `/home` return 200 locally and build passes |
| 2 | Gate animation + nav shell | Envelope opens on touch and mouse; nav links resolve |
| 3 | Gallery + lightbox, home upgrade, palette rework | 12 placeholders render, lightbox opens and closes |
| 4 | Timeline | 8 memories reveal on scroll, no layout shift |
| 5 | Playlist + reasons | Embeds load, reasons advance on tap |
| 6 | Letter + one extra (quiz or bucket list) | Letter reads well on a phone |
| 7 | Real photos, compression, mobile test, deploy | Loads under 3s on 4G, correct on her device |

Then: deploy to Vercel, verify the live URL, send it.

---

## 10. Deploy

1. Repo private on GitHub.
2. Vercel → Add New → Project → Import repo.
3. Preset auto-detects Astro. Build `npm run build`, output `dist`.
4. Deploy. Note the URL.
5. Optional: rename the project to a long random slug, e.g. `our-paper-trail-9x2k`.
6. Open the URL on her phone size before sending.

Rollback: Vercel keeps every deploy. Promote an older one, no rebuild.

---

## 11. Privacy checklist

- [ ] GitHub repo private
- [ ] `<meta name="robots" content="noindex, nofollow, noarchive">` in `Base.astro`
- [ ] No real names, addresses, or dates in `<title>`, meta, or alt text that leaks meaning
- [ ] Photos compressed and EXIF/GPS stripped before commit
- [ ] No full-resolution originals in git history
- [ ] Short random URL slug, not `tomylove.vercel.app`
- [ ] Google Fonts is a third-party request — self-host if that matters to you

Reality check: a free Vercel URL is public to anyone who has it or guesses it. It is unlisted, not
protected. For real protection you need a password or Vercel's password protection (paid), or
Netlify's basic auth. Decide before shipping, not after.

---

## 12. Reveal

- Send the link at a moment that lands: anniversary, a boring Tuesday, after a fight
- One line of context with it. Not "look what I made"
- Have it already tested on her phone size
- Don't mention the placeholder copy; swap it first

---

## 13. Known snags

| Snag | Fix |
| --- | --- |
| Audio never autoplays on mobile | One explicit play button, user-initiated |
| Spotify share link does not embed | Use `open.spotify.com/embed/track/{id}` |
| Photos over 400KB stall 4G | Compress to 1200px longest edge, WebP |
| Hover-only interactions die on touch | Pair every hover state with tap or focus |
| `100dvh` wrong in old iOS Safari | Keep a `100vh` fallback line before it |
| Google Fonts flash of unstyled text | `display=swap` plus font-metric fallback |
| Lightbox leaves body scrolled | Lock `overflow: hidden` on `body`, restore on close |
| View transitions duplicate page listeners | Bind inside `astro:page-load`, never at module top level |

---

## 14. Later extras

Cheap, and only after day 7 ships.

- **Bucket list** — checkboxes, state in `localStorage`, no backend
- **Quiz** — "how well do you know us", 6 questions, playful scoring
- **Secret page** — hidden route, riddle on the letter page
- **Time capsule** — a message whose section stays blurred until a date passes
- **Guest note** — a single text field, no persistence, prints to screen only