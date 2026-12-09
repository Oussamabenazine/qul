# QUL brand and curriculum guidelines

## Approval status

The user approved the Tajweed Field Guide visual direction for this design
system. The five-component pilot is the next review gate. The identity
foundation below is confirmed; type families, palette-role assignments, icon
details, teaching diagrams, and UI specimens remain reviewable rather than
locked.

## Identity

- Use the solid green badge, centered white Q, two yellow dots, and no outer
  stroke on the `#F9FBFB` base.
- Use the English-only horizontal QUL lockup as the master arrangement.
- Keep the Q geometrically centered in the badge and the two dots in their
  source positions.
- Do not make an Arabic brand wordmark. Arabic Quran content remains part of the
  product and must retain right-to-left reading order.
- The repository contains the accepted mark as a React/CSS study rather than a
  standalone vector or raster export. The design-system logo component must
  preserve that source geometry; do not redraw a new mark or claim a generated
  image is an official export.

## Candidate type roles

- Space Grotesk: English brand and interface specimens.
- IBM Plex Sans Arabic: Arabic interface specimens.
- Amiri: Quranic text specimens.
- IBM Plex Mono: technical or numeric details where a monospace role is useful.

These are system candidates carried from the approved visual board, not bundled
font files. The preview loads them from Google Fonts. Keep Quranic Arabic
right-to-left and visually distinct from interface labels.

## Candidate color roles

| Name | Hex | Candidate use |
| --- | --- | --- |
| Base surface | `#F9FBFB` | Main light surface |
| Learning green | `#397A69` | Primary actions and learning emphasis |
| Deep ink | `#203C4A` | Main text |
| Focus amber | `#D39A4B` | Listening and attention cues |
| Warm feedback | `#D97961` | Human, warm feedback |
| Reflection | `#69718F` | Secondary information |
| Quiet green tint | `#E6F0EB` | Soft supporting surfaces |

Role names and the dark palette are design-system proposals. The dark palette
is derived because the current QUL app's light and dark values are identical.
Body, button, muted-text, and accent text pairs were checked for WCAG AA
contrast before adding the pilot.

## Icon direction

The approved board uses seven simple action icons for listening, replay,
recording, chapters, practice, quizzes, and progress. Its candidate treatment
uses 24px outlines, 1.7px strokes, rounded caps and joins, and recognizable
silhouettes at compact sizes. Keep action icons distinct from the QUL brand
mark and provide accessible names for icon-only controls.

## Teaching illustrations

- Show one rule, articulation region, or timing relationship at a time.
- Use annotated diagrams and lesson-specific cues rather than stock-looking
  generated imagery, decorative waveforms, or religious ornament.
- Label simplified learning aids honestly. The accepted articulation map is a
  broad study map, not an anatomical claim or a statement of exact letter
  placement.
- Keep elongation/count cues specific to the lesson. Do not imply one count
  applies to the whole curriculum.
- Use the chapter learning path consistently: learn the topic, try Guided
  Practice, then check understanding with the chapter quiz.
- Existing anatomy-part colors in the articulation source illustration are
  teaching semantics, not general brand color roles.

## Curriculum content and patterns

- The primary product structure is the full nine-chapter Hafs ‘an ‘Asim Tajweed
  curriculum.
- Organize detailed learning, Guided Practice, and quizzes under the same
  chapter structure.
- Keep ق / ك and other letter contrasts optional and contextual to relevant
  lessons. They are not the main product identity.
- Use Stage 05 as a reference for small component details only: a clear chapter
  topic row, listen/replay/record practice, one calm contextual quiz question,
  and progress across the curriculum. These are examples, not approved product
  screens.
