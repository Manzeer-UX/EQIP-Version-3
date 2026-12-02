# EQIP-Version-3

EQIP marketing site built with **Next.js** (App Router). The copy comes from the *EQIP Website Script — Messaging & Taglines* doc. The design is the version 1 design system: its styling, typography, colours, logo and WebGL scene.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Structure

- `app/layout.tsx`: html shell, metadata, global styles
- `app/page.tsx`: the page, section by section
- `app/styles/site.css`: v1 design system (fonts, tokens, components)
- `app/styles/v2.css`: styles for the new sections (Why AI, Cost & Security, risk cards…)
- `lib/content.ts`: **all page copy**. Edit text here.
- `lib/estateScene.ts`: three.js background scene (lazy-loaded)
- `components/Text.tsx`: `Split` headline reveal, `Highlight`, `Eyebrow`, `Button`
- `components/Interactive.tsx`: canvas, tilt cards, question, horizontal track, stories, trail
- `components/Nav.tsx`, `components/PageEffects.tsx`: nav and mobile menu; Lenis smooth scroll, loader, reveals
- `public/assets/`: logo and font files

Headline strings in `lib/content.ts` use `|` for a line break and `*…*` for the blue accent words.

## Before launch

- Fill in the proof statement (`ABOUT` in `lib/content.ts`, marked TODO).
- Add at least one metric to each case study (`FIELD`).
- Connect the Request a Demo form to where leads should go (`app/api/demo/route.ts`, marked TODO). Right now submissions are only validated and logged.

## Deploy

Import the repo into Vercel. It detects Next.js automatically, and there's no configuration needed.
