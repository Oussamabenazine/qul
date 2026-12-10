# AudioButton

- Status: implemented
- Chunk: 01
- Source files: artifacts/qul/src/components/audio-button.tsx
- Source lines: `artifacts/qul/src/components/audio-button.tsx:1–95`
- Source exports: AudioButton
- Source import path(s): @/components/audio-button
- Unique importing files: 3 — pages/lesson.tsx, pages/practice.tsx, pages/quiz.tsx
- Internal component dependencies: None detected
- Shared source runtime: i18n, utils
- External package imports: framer-motion, lucide-react
- Stories/tests: none found in the source app.

## Implemented component

- Source: artifacts/qul/src/components/audio-button.tsx, lines 1–95.
- Public API preserved: `src`, `label`, `testId`, `primary`/`soft` variants,
  `playbackRate`, and `className`.
- Playback, pause-and-restart, rate changes, cleanup, localized accessible
  labels, and missing-audio feedback are preserved. Motion remains under the
  source-compatible reduced-motion provider.
- Token-backed primary/secondary surfaces are retained. App aliases now resolve
  to the package's language hook and `cn` helper.
- Story: `src/preview/demos/audio-button.tsx` covers both variants, playback
  rate, language labels, and the error state.
- The short included sound is only a UI test tone, not Quran recitation or a
  pronunciation model.
- Source tests/stories: none found. Package typecheck passes; the family story was checked in the preview.
- Package modules: `src/components/audio-button.tsx`
- Package story: `src/preview/demos/audio-button.tsx` contains this family’s labeled specimen in chunk 01.
