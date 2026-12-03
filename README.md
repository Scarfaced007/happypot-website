# Happypot — website preview

Fresh Next.js site for Happypot (Jhansi, Bundelkhand). Services-first marketing
site, plant catalog, and a region-grounded AI Plant Doctor. **Frontend only** —
no checkout, booking backend or LLM wired in yet.

## Run

```bash
npm install
npm run dev -- --port 3100   # http://localhost:3100
npm run build                # production build
npx eslint src && npx tsc --noEmit
npx tsx scripts/verify-doctor.ts   # 15 assertion checks on the care engine
```

## What's where

| Path | Purpose |
| --- | --- |
| `src/data/*.json` | Canonical knowledge base: zone/climate, seasons, plants, services |
| `src/data/kb.ts` | Typed accessors, service metadata, price hints, image maps |
| `src/data/images.ts` | **Generated** — slot → image file + alt text + Pexels credits |
| `src/data/posts.ts` | Journal articles (grounded in the KB) |
| `src/lib/doctor.ts` | Rule-based Plant Doctor engine (season bans, escalation, diagnosis) |
| `src/lib/useCurrentMonth.ts` | Clock read that stays safe under static prerendering |
| `scripts/verify-doctor.ts` | Assertion suite for the engine |
| `scripts/fetch-images.py` | Downloads preview photography from Pexels |
| `scripts/gen-image-data.py` | Regenerates `src/data/images.ts` from the manifest |
| `public/images/` | 28 local photos (~5.5 MB) |
| `public/fonts/` | Self-hosted DM Sans + Fraunces (SIL OFL) |

Routes: `/`, `/services`, `/shop`, `/shop/[id]` (12 pages), `/plant-doctor`,
`/gallery`, `/blog`, `/blog/[slug]` (3 articles), `/contact`, `/credits`.

## Photography

`public/images/*.jpg` is **illustrative stock photography** from Pexels
(free-to-use licence), not Happypot project photos. Sources are listed at
`/credits` and in `scripts/image-sources.json`. Before launch, replace these
with real before/after project photos and real product shots — that is the
single biggest authenticity upgrade for a landscaping business.

To add or swap a photo: edit the slot query in `scripts/fetch-images.py`, run it,
then run `python scripts/gen-image-data.py` to regenerate the typed map.

## Knowledge base copies

`src/data/*.json` is the copy the app consumes. A documentation copy lives at
`C:/Projects/happypot-assistant/` (system prompt + test set). Keep both in sync
when editing plants/seasons — a fix applied to only one silently unfixes the
other.

## Known gap

The Plant Doctor is a deterministic rule engine, not an LLM. Photo upload,
conversational answers and the AR / Build My Space mobile app are later phases.
