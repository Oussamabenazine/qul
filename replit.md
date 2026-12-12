# Qul — Quran Pronunciation & Tajweed Companion

A calm, mobile-first Quran pronunciation and Tajweed companion helping Muslims build a confident, accurate, and lifelong connection with the Quran. The core product is a complete nine-chapter Hafs ‘an ‘Asim Tajweed curriculum: each chapter opens into detailed learning, topic-specific Guided Practice, and a matching chapter quiz. Do not feature a standalone ق / ك contrast demonstration.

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
- `artifacts/qul/public/audio/` — Local audio assets; only link recordings that are reviewed for the selected curriculum topic.
- `lib/api-spec/openapi.yaml` — OpenAPI contract for progress endpoints
- `lib/db/src/schema/practice.ts` — PostgreSQL schema (`practice_sessions`, `practice_attempts`)
- `artifacts/api-server/src/routes/progress.ts` — Express routes for anonymous session progress tracking

## Architecture decisions

- Works without login via an anonymous `qul_session_id` stored in `localStorage`; current voice-practice attempts persist to PostgreSQL. Topic-read markers, quiz history, and the daily topic goal are currently stored locally per anonymous session and are not cross-device synced.
- Model audio is stored locally in `artifacts/qul/public/audio/` so playback is fast and reliable without external runtime dependencies.
- User recording uses the browser `MediaRecorder` API with local in-browser playback comparison and self-rating ("Close" / "Need more practice").
- The curriculum is the primary product structure: the main navigation order is Home, Learn, Quiz, Practice, and Progress. Within each chapter, the learning path remains Learn → Guided Practice → Quiz; quiz completion never gates practice. Use the same topic-specific practice structure across the curriculum, without a standalone letter-pair demonstration. Use a visible responsive chapter selector rather than horizontal-scrolling unit navigation.
- Keep screens scan-friendly: Home should present one resumable or starting action and a compact daily goal; avoid repeated chapter summaries, stacked introductory copy, and duplicate teacher disclaimers.
- Use Qaf search results to find candidate Tajweed sources, then preserve direct passage links and bibliographic details. Qaf indexing is not teacher approval; mark content as awaiting expert review until a qualified Tajweed teacher verifies it.
- Keep language, theme, Settings, and Help in the top header as equal-size, icon-only QUL design-system Buttons with accessible names and tooltips. Keep Settings placement following the current LTR or RTL direction rather than a fixed left/right position.
- The QUL design system is complete in `artifacts/qul-design-system` and is being applied incrementally to product screens. Use its package tokens, typography roles, and components for new or updated UI; keep English and Arabic headings hierarchically separate and do not invent replacement styles.
- The pre-redesign product UI is preserved on the local Git branch `before-qul-ui-redesign` as a read-only reference. Verify the branch exists before using it; do not alter or delete it without approval.
- Confirmed logo foundation: a solid green badge, geometrically centered white Q, two yellow dots, and no outer stroke, on the `#F9FBFB` base.
- Confirmed lockup direction: use the English-only horizontal QUL arrangement as the master/default, with optically balanced QUL spacing. Do not create an Arabic brand lockup; Arabic Quran content remains part of the product. Specific palette roles, typography details, icons, and teaching illustrations remain reviewable candidates until explicitly confirmed.
- Keep QUL project skills current, and add focused skills to preserve reusable progress for other product areas, including areas not yet raised by the user.
- New-user flow: four-step onboarding (welcome, learning goal, Arabic-script comfort, daily topic target), an optional five-question theory check, then a guest choice. Treat the check as a provisional starting suggestion, never a Tajweed level or mastery result.
- After the guest choice, show the skippable guided tour once. Keep Help and FAQ available from the top header, and let learners replay the tour from Help.
- Defer all new API integrations during the UI review phase. Build clear, non-functional UI placeholders and document the API/access details needed later; wait for the user to provide or approve those details before connecting them. Quran ID is a future, non-functional preview only.
- Topic cards share one learning pattern, but the content and teaching modality vary by rule. Guided Practice uses the same five modes for each selected topic: letter, slow, alternation, word, and Quranic application. Before the learner records, each mode should show its exact Arabic prompt and a matching male-voice model recording for that topic; the learner listens, then records the same prompt. Slow mode may reuse only that topic’s reviewed recording at a slower rate. Alternation, word, and Quranic modes need their own topic-matched prompts and recordings. The preferred source path is a qualified male teacher-reciter with written rights to record and distribute clips for all five modes. Quran Foundation audio may be considered for Quranic/word examples only after API access and usage rights are approved. Record the reciter, riwayah/tariq, source, license/provenance, and qualified reviewer for each clip. Until a matched recording is reviewed and available, label it unavailable; never fabricate audio or substitute a clip from another topic. Each topic currently has three draft theory questions; chapter quizzes cover all chapter topics and mixed review samples one question per topic. Keep quiz copy clear that content still awaits qualified teacher review.
- Topic-read markers, quiz attempts, and daily topic-check counts live in browser storage keyed by the anonymous session. Do not provide a progress-reset action or reset API.
- The Quran verse lookup is disabled in Guided Practice and replaced with an API placeholder; leave that server endpoint intact for possible later use. Do not add or replace API connections during the UI phase.
- A QUL support/donation link and ThriveDesk support tooling are unapproved ideas. Keep donations outside the core learning flow; clarify the beneficiary and whether funds support QUL or are donated onward before building any payment route. The existing in-app Help/FAQ/tour remains the first support surface; do not add ThriveDesk unless the user later approves it.
- Keep proposed follow-up tasks paused until the user has explored the current journeys and agrees on next priorities.
