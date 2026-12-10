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
- The curriculum is the primary product structure: Home, Guided Practice, Quiz, and Progress organize around the same nine chapters and their deeper topics. Keep letter-pair drills optional and contextual, not a homepage feature. Use a visible responsive chapter selector rather than horizontal-scrolling unit navigation.
- Use Qaf search results to find candidate Tajweed sources, then preserve direct passage links and bibliographic details. Qaf indexing is not teacher approval; mark content as awaiting expert review until a qualified Tajweed teacher verifies it.
- Keep Settings accessible from the top app header, with its placement following the current LTR or RTL direction rather than a fixed left/right position.
- The QUL design system is complete in `artifacts/qul-design-system` but has not yet been applied to the product screens. Future UI work should migrate the existing app incrementally using that package and its web consumption/migration guides.
- The pre-redesign product UI is preserved on the local Git branch `before-qul-ui-redesign` as a read-only reference. Verify the branch exists before using it; do not alter or delete it without approval.
- Confirmed logo foundation: a solid green badge, geometrically centered white Q, two yellow dots, and no outer stroke, on the `#F9FBFB` base.
- Confirmed lockup direction: use the English-only horizontal QUL arrangement as the master/default, with optically balanced QUL spacing. Do not create an Arabic brand lockup; Arabic Quran content remains part of the product. Specific palette roles, typography details, icons, and teaching illustrations remain reviewable candidates until explicitly confirmed.
- Keep QUL project skills current, and add focused skills to preserve reusable progress for other product areas, including areas not yet raised by the user.
