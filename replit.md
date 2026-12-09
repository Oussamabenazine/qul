# Qul — Quran Pronunciation & Tajweed Companion

A calm, mobile-first Quran pronunciation and Tajweed companion helping Muslims build a confident, accurate, and lifelong connection with the Quran. The core product is a complete nine-chapter Hafs ‘an ‘Asim Tajweed curriculum: each chapter opens into detailed learning, chapter-specific Guided Practice, and a matching chapter quiz. Contrasting letters such as ق / ك are optional practice examples inside relevant chapters, not the product's main focus.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server
- `pnpm --filter @workspace/qul run dev` — run the Qul web app
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from `lib/api-spec/openapi.yaml`
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite (`artifacts/qul`), Tailwind CSS, Framer Motion, Wouter, TanStack Query
- API: Express 5 (`artifacts/api-server`)
- DB: PostgreSQL + Drizzle ORM (`lib/db`)
- Validation & API codegen: OpenAPI 3.1 + Orval (`lib/api-spec`, `lib/api-zod`, `lib/api-client-react`)

## Where things live

- `artifacts/qul/` — Mobile-first React frontend (`src/pages/home.tsx`, `lesson.tsx`, `practice.tsx`, `progress.tsx`, `src/components/articulation.tsx`, `recorder.tsx`, `audio-button.tsx`)
- `artifacts/qul/public/audio/` — Local Arabic model audio files (`qaf.mp3`, `kaf.mp3`, `qaf-slow.mp3`, `kaf-slow.mp3`, `alternation.mp3`, `qalb.mp3`, `kalb.mp3`, `quran-example.mp3`)
- `lib/api-spec/openapi.yaml` — OpenAPI contract for progress endpoints
- `lib/db/src/schema/practice.ts` — PostgreSQL schema (`practice_sessions`, `practice_attempts`)
- `artifacts/api-server/src/routes/progress.ts` — Express routes for anonymous session progress tracking

## Architecture decisions

- Works without login via an anonymous `qul_session_id` stored in `localStorage`, persisted to PostgreSQL for cross-reload progress tracking.
- Model audio is stored locally in `artifacts/qul/public/audio/` so playback is fast and reliable without external runtime dependencies.
- User recording uses the browser `MediaRecorder` API with local in-browser playback comparison and self-rating ("Close" / "Need more practice").
- The curriculum is the primary product structure: Home, Guided Practice, and Quiz organize around the same nine chapters, with deeper topics inside each chapter. Keep letter-pair drills optional and contextual.
- For future product-UI explorations, retain the user-preferred visual treatment of the English-led curriculum concept as the starting point; current design work is focused on brand identity before returning to screens.
- Current logo preference to develop: a solid green Q mark with a white Q and two yellow dots, without an outer stroke. Test it on the `#F9FBFB` page base in a separate copy; this is still exploratory, not a finalized identity.
- Lockup direction: use the English-only horizontal QUL arrangement as the master/default. Keep Q centered in the green badge, with optically balanced QUL spacing. Do not create an Arabic brand lockup; Arabic Quran content remains part of the product. This is the preferred direction, not final brand approval.
