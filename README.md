# Islelore website

Home page for https://islelorex.com in English (`/en`), Italian (`/it`) and Russian (`/ru`).
Built with Next.js, TypeScript, Tailwind CSS, next-intl, Lenis and Tabler Icons.

## Run it

Needs Node.js 22 (tested on 22.23).

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build && npm start
```

The build downloads the fonts from Google, so it needs internet access.

## Where to change things

| What | Where |
|---|---|
| Wording and alt text | `src/messages/en.json`, `it.json`, `ru.json` |
| Tours, destinations, images, reviews | `src/content/home.ts` |
| Links (`null` means no page yet) | `src/content/links.ts` |
| Contact details and social links | `src/content/site.ts` |
| Colours, fonts and sizes from Figma | `src/app/globals.css` |
| Scroll animations | `src/lib/motion.ts` |
| Map image | `public/images/sri-lanka-map.webp` |

Guest Stories stays hidden on the real domain until `reviews` in `src/content/home.ts` has real entries. Until then, `npm run dev` and the `vercel.app` address show cards marked "Sample review" from `src/content/sampleReviews.ts`. After connecting the real domain in Vercel, redeploy once so the samples disappear. With three or more reviews the cards move by themselves; the speed is at the top of `src/lib/autoScroll.ts`. The experience cards move one at a time; their timing is at the top of `src/lib/cardLoop.ts`.

## Hero video

The hero plays the full 11-minute `public/videos/Most-Beautiful-Places-in-Sri-Lanka.mp4`, compressed for the web, then starts again. To show the photo instead, set `heroVideo` to `null` in `src/content/home.ts`. Permission to publish this video is not confirmed yet: see `docs/UNCONFIRMED.md`.

The 645 MB original is only a source file. It is in `.gitignore` because GitHub refuses files over 100 MB. Move it out of `public` before deploying from this folder, or it is uploaded with the site.

To use another video, replace these files in `public/videos`: `hero.mp4` (1920 × 1080), `hero-mobile.mp4` (720 × 1280) and `hero-poster.jpg` (an early frame; set its time as `posterTime` in `src/content/home.ts`). Use H.264 MP4 with "fast start", under 100 MB each for GitHub. If it has no sound, set `hasSound: false`; the header button then stays hidden.

Sound starts by itself where the browser allows it, otherwise at the first click, tap or key press. Turning it off with the header button lasts until the tab is closed. Use only footage and music Islelore owns or has a commercial licence for. Visitors who prefer reduced motion or have data saving on see the photo.

## Heading font

English and Italian headings use Presque Elegante (`src/fonts/PresqueElegante.otf`, loaded in `src/lib/fonts.ts`). The file has no hyphen, apostrophe, accents or Cyrillic, so Forum supplies those characters and all Russian headings. The font for each language is set with `--heading-font` in `src/app/globals.css`.

**The licence inside the font file allows personal use only.** Buy a commercial web licence before launch (hello@typebae.com). To go back to Forum, set `--heading-font: var(--font-forum)` in `:root`.

Before launch, see [docs/UNCONFIRMED.md](docs/UNCONFIRMED.md).
