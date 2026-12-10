---
name: qul-app-development
description: Guides feature planning and implementation for the QUL Quran pronunciation and Tajweed app, including its chapter curriculum, APIs, progress, audio, and app UI. Use when changing or planning QUL product behavior.
---

# QUL App Development

Use this skill for QUL product features and engineering work. For visual migration into the existing app, also use `product-design-system-handoff`. For a new or reset brand direction, use `brand-strategy-mindmap` and `brand-identity-exploration`.

## Start with the current sources

1. Read `replit.md` for the app architecture and durable project decisions.
2. Read `.agents/memory/MEMORY.md` and any relevant topic file for product facts that code cannot establish.
3. Check the current project tasks and the assigned plan before editing. Do not duplicate work owned by an active task agent in another workspace.
4. Inspect the current routes, components, API contract, database schema, and media before deciding what to change.
5. For UI work, read `artifacts/qul-design-system/docs/AGENTS.md` and the relevant consumer guide. The design-system package is a separate artifact and the QUL product UI may still use local components.

## Preserve the product model

- QUL teaches the complete Hafs ‘an ‘Asim Tajweed curriculum. Its nine chapters are Makharij, Sifat, Nun Sakinah & Tanwin, Mim Sakinah, Ghunnah, Al-Mudud, Tafkhim & Tarqiq, Qalqalah, and Al-Waqf & Ibtida’.
- Keep the same chapter structure across detailed learning, Guided Practice, and the matching chapter quiz. Learners should be able to explore concepts within each chapter.
- Treat letter contrasts such as `ق / ك` as optional practice examples inside relevant chapters, not as the product’s main identity or curriculum structure.
- Keep Quran content right-to-left and preserve careful Arabic typography. Do not create an Arabic brand lockup.
- Make teaching diagrams specific to Tajweed concepts. Avoid generic waveform art, stock-looking AI imagery, and ornamental religious graphics.
- The confirmed logo is a solid green badge with a centered white Q, two yellow dots, and no outer stroke on a `#F9FBFB` base. The master lockup is English-only and horizontal. Keep unconfirmed palette, type, icon, and illustration choices open for review.

## Use existing app foundations

- Preserve the guest-first flow and anonymous `qul_session_id` progress behavior unless the user requests a change.
- Keep model audio in `artifacts/qul/public/audio/` and preserve the existing normal/slow playback behavior.
- User recordings use the browser `MediaRecorder` API and local playback. Do not send or persist recordings remotely without an explicit product requirement.
- Treat `lib/api-spec/openapi.yaml` as the API contract. When it changes, regenerate client and validation code with `pnpm --filter @workspace/api-spec run codegen`.
- Keep database edits within the existing Drizzle schema and use the documented development-only push command. Do not change production data or schema without explicit authorization.
- Preserve working routes and existing behavior. Prefer small, focused changes over replacing a page, API, or data flow wholesale.

## Apply and preserve the design system

- Use `@workspace/qul-design-system` for supplied tokens, styles, shared primitives, and helpers. Keep product-specific state and compositions in `artifacts/qul`.
- For a full web migration, read `artifacts/qul-design-system/docs/consuming-web.md` and `docs/migrating-web.md` after `docs/AGENTS.md`. Do not copy package components or token values into the app.
- The branch `before-qul-ui-redesign` is a read-only reference to the old product UI. Check that it still exists before relying on it. Inspect a file with `git show before-qul-ui-redesign:<path>`; do not check out, edit, reset, or delete that branch without explicit approval.
- Do not treat a design-system preview or prototype as proof that the product app has already been migrated.

## Keep progress in the right place

- Put durable project facts and settled decisions in `replit.md`; put useful non-code-derivable context in `.agents/memory/`.
- Keep current ownership, dependencies, and completion status in project tasks. Query them before reporting whether work is active, waiting, or complete.
- Keep reusable procedures in skills. Do not copy raw chat history, temporary task status, or implementation logs into this skill.
- Update the relevant source of truth when a durable product decision changes; do not create conflicting copies.

## Verify each change

1. Run the narrowest relevant typecheck, then the full `pnpm run typecheck` when changes cross packages.
2. For API changes, verify the OpenAPI contract, generated client/schema outputs, and the affected server route or client flow.
3. Restart affected workflows after code or run-command changes; inspect logs for startup errors.
4. Verify the affected app route in the preview at mobile and desktop sizes. Check Arabic RTL, loading/empty/error states, audio, and permissions when those flows are affected.
5. Report exactly what was verified. Do not claim that an interaction works if it was not exercised.
