# Qul (قُلْ) — Quran Pronunciation & Tajweed Trainer

**Qul** is a mobile-first web application built for the **BuildGood Ramadan Global Buildathon**, designed to help Muslim learners improve Quranic pronunciation and understand tajweed rules through calm, guided practice.

## Current Learning Flow: Tafkhim & Tarqiq (ق / ك)

This first release delivers one complete, focused learning flow contrasting heavy (*Tafkhim* / تَفْخِيم) and light (*Tarqiq* / تَرْقِيق) pronunciation through the **ق / ك** minimal pair:

1. **Home** — Calm mobile-first entry point with direct access to the learning flow and locked previews of upcoming modules.
2. **Lesson: Tafkhim & Tarqiq** — Plain-English explanations paired with classical Arabic tajweed terminology (*Ghayat al-Murid fi Ilm al-Tajwid* by Atiyya Qabil Nasr; *Sharh Tayyibat al-Nashr* by al-Nuwayri), an animated 2D side-view articulation guide of the mouth, tongue, palate, and throat, and model audio for ق and ك.
3. **Practice (ق / ك)** — Five structured stages with local Arabic model audio, browser `MediaRecorder` voice capture, side-by-side playback comparison, and self-assessment ("Close" / "Need more practice"):
   - Letter practice (قَ / كَ)
   - Slow articulation drill
   - Alternation drill (قَ — كَ — قَ — كَ)
   - Minimal-pair word drill (قَلْب vs كَلْب)
   - Quranic application example (Surah Al-Kafirun 109:1 — قُلْ يَا أَيُّهَا الْكَافِرُونَ)
4. **Progress** — Anonymous session-based progress tracking persisted in PostgreSQL, showing sounds practiced, words practiced, drill completion, and the next recommended drill.

## Architecture

- **Frontend (`artifacts/qul`)**: React, Vite, Tailwind CSS, Framer Motion, TanStack Query, Wouter
- **API Server (`artifacts/api-server`)**: Express 5, TypeScript, Zod validation
- **Database (`lib/db`)**: PostgreSQL + Drizzle ORM
- **API Contract (`lib/api-spec`)**: OpenAPI 3.1 + Orval codegen (`@workspace/api-client-react`, `@workspace/api-zod`)

## Environment & Security

No API keys, credentials, or secrets are committed to this repository. Runtime configuration uses environment variables:

- `DATABASE_URL` — PostgreSQL connection string (required for the API server)
- `PORT` / `BASE_PATH` — Service port and base path provided by the runtime environment
