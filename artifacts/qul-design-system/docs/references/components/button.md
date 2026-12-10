# Button

- Status: implemented
- Chunk: 01
- Source files: artifacts/qul/src/components/ui/button.tsx
- Source lines: `artifacts/qul/src/components/ui/button.tsx:1–64`
- Source exports: ButtonProps, Button, buttonVariants
- Source import path(s): @/components/ui/button
- Unique importing files: 6 — components/ui/alert-dialog.tsx, components/ui/calendar.tsx, components/ui/carousel.tsx, components/ui/input-group.tsx, components/ui/pagination.tsx, components/ui/sidebar.tsx
- Internal component dependencies: None detected
- Shared source runtime: utils
- External package imports: @radix-ui/react-slot, class-variance-authority
- Stories/tests: none found in the source app.

## Implemented component

- Source: artifacts/qul/src/components/ui/button.tsx, lines 1–64.
- Public API preserved: default, destructive, outline, secondary, ghost, and link
  variants; default, small, large, and icon sizes; `asChild`; forwarded refs.
- Focus-visible ring, disabled behavior, icon sizing, and the 44px minimum mobile
  touch target are retained.
- The source's subtle hover/active elevation utility is included through the
  package-local interaction stylesheet; token-backed color roles drive the
  button surfaces.
- Consumer-safe import changes only: the app alias now points to the package's
  relative `cn` helper.
- Story: `src/preview/demos/button.tsx` covers variants, sizes, icon actions,
  link composition, disabled, and loading states.
- Source tests/stories: none found. Package typecheck passes; the family story was checked in the preview.
- Package modules: `src/components/ui/button.tsx`
- Package story: `src/preview/demos/button.tsx` contains this family’s labeled specimen in chunk 01.
