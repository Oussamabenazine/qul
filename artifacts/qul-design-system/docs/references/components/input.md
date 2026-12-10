# Input

- Status: implemented
- Chunk: 01
- Source files: artifacts/qul/src/components/ui/input.tsx
- Source lines: `artifacts/qul/src/components/ui/input.tsx:1–21`
- Source exports: Input
- Source import path(s): @/components/ui/input
- Unique importing files: 2 — components/ui/input-group.tsx, components/ui/sidebar.tsx
- Internal component dependencies: None detected
- Shared source runtime: utils
- External package imports: None detected
- Stories/tests: none found in the source app.

## Implemented component

- Source: artifacts/qul/src/components/ui/input.tsx, lines 1–21.
- Public API preserved: native input attributes, `type`, `className`, and
  forwarded ref.
- Token-backed base, placeholder, focus, read-only, and disabled styles are
  retained. The story demonstrates an invalid field through the existing
  `className` escape hatch and destructive tokens.
- Consumer-safe import changes only: the app alias now points to the package's
  relative `cn` helper.
- Story: `src/preview/demos/input.tsx` covers text, email, and file inputs plus
  read-only, disabled, and invalid states.
- Source tests/stories: none found. Package typecheck passes; the family story was checked in the preview.
- Package modules: `src/components/ui/input.tsx`
- Package story: `src/preview/demos/input.tsx` contains this family’s labeled specimen in chunk 01.
