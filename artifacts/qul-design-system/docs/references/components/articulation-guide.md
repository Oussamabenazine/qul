# ArticulationGuide

- Status: implemented
- Chunk: 01
- Source files: artifacts/qul/src/components/articulation.tsx
- Source lines: `artifacts/qul/src/components/articulation.tsx:1–331`
- Source exports: Letter, ArticulationGuide
- Source import path(s): @/components/articulation
- Unique importing files: 3 — components/articulation-3d.tsx, pages/lesson.tsx, pages/practice.tsx
- Internal component dependencies: None detected
- Shared source runtime: i18n
- External package imports: framer-motion
- Stories/tests: none found in the source app.

## Implemented component

- Source: artifacts/qul/src/components/articulation.tsx, lines 1–331.
- Public API preserved: `Letter` (`qaf` or `kaf`) and the `compact` option.
- The source SVG anatomy paths, bilingual labels, contact markers, animated
  transitions, reduced-motion behavior, and accessible image labels are kept.
- English and Arabic SVG labels now use the proposed Space Grotesk and IBM Plex
  Sans Arabic families. Anatomy-specific fills remain local to the lesson
  illustration and are not general design-system color tokens.
- App alias changes only: `useLang` resolves to the package-local language
  provider.
- Story: `src/preview/demos/articulation-guide.tsx` covers both letter examples
  and supports the preview language toggle. The story labels this as an optional
  example, not the curriculum's main structure.
- Source tests/stories: none found. Package typecheck passes; the family story was checked in the preview.
- Package modules: `src/components/articulation-guide.tsx`
- Package story: `src/preview/demos/articulation-guide.tsx` contains this family’s labeled specimen in chunk 01.
