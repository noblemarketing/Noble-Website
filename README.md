# Pine Hill Building Co.

Next.js website for [phbchomes.com](https://www.phbchomes.com/), matching the Hatchworks Coworking stack (Next.js + Sanity).

Work happens on `feature/homepage`. Do not put product work on `main`.

## Preview

```bash
npm install
npm run dev
```

The homepage uses live copy and photos from phbchomes.com, with a local fallback dataset. Sanity is optional until a project is created.

## Sanity

1. Create a Sanity project (do not reuse Hatchworks IDs).
2. Copy `.env.example` and set:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET` (`production`)
- `NEXT_PUBLIC_SANITY_API_VERSION`
- `SANITY_STUDIO_PROJECT_ID`
- `SANITY_STUDIO_DATASET`

Studio schemas live in `/studio` (added on the homepage branch). Until env vars are set, the site reads seeded live-site data from `src/lib/data.ts`.

Never commit tokens or secret values.
