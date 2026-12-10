# Separator

- Status: implemented — pilot review pending
- Chunk: 01
- Source files: artifacts/qul/src/components/ui/separator.tsx
- Source exports: Separator
- Source import path(s): @/components/ui/separator
- Unique importing files: 4 — components/ui/button-group.tsx, components/ui/field.tsx, components/ui/item.tsx, components/ui/sidebar.tsx
- Internal component dependencies: None detected
- Shared source runtime: utils
- External package imports: @radix-ui/react-separator
- Stories/tests: none found in the source app.

## Implemented pilot

- Source: artifacts/qul/src/components/ui/separator.tsx, lines 1–28.
- Public API preserved: Radix separator props, forwarded ref, horizontal and
  vertical orientation, and decorative semantics (decorative by default).
- The visible divider uses the generated border token.
- Consumer-safe import changes only: the app alias now points to the package's
  relative `cn` helper.
- Story: `src/preview/demos/separator.tsx` covers horizontal and vertical use.
- Source tests/stories: none found. Package typecheck passes; visual review is
  pending.
