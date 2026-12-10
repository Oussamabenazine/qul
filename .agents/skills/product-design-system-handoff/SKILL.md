---
name: product-design-system-handoff
description: Applies QUL's completed design system to the existing product UI through mobile-first prototypes and incremental migration. Use when the user asks to integrate the design system, redesign QUL screens, or move from brand work into product UI.
---

# Product Design & Design System Handoff

Use this workflow when the user asks to apply QUL's approved visual direction to product screens. The reusable system already exists at `artifacts/qul-design-system`; do not restart brand exploration or rebuild its foundations unless the user asks.

## Start from the QUL sources

- Read `replit.md` and `.agents/memory/brand-positioning.md` for product facts and confirmed decisions.
- Read `artifacts/qul-design-system/docs/AGENTS.md` first, then `docs/consuming-web.md`; also read `docs/migrating-web.md` because the current QUL app has local theme and component copies.
- Check the project task list and assigned plans before editing. Do not duplicate work that is active in another task workspace.
- The local branch `before-qul-ui-redesign` preserves the pre-migration app UI. Verify that it exists before relying on it. Treat it as read-only: inspect files with `git show before-qul-ui-redesign:<path>` rather than checking out, editing, resetting, or deleting the branch.

## Step 1: Use the existing design system

1. Use the package at `@workspace/qul-design-system` as the source for UI tokens, shared components, and usage guidance. Do not copy its component source or invent new color, font, spacing, or radius values in the app.
2. Treat the confirmed identity as a solid green badge with a centered white Q and two yellow dots, no outer stroke, `#F9FBFB` base, and an English-only horizontal QUL lockup. Do not create an Arabic brand lockup.
3. Keep unconfirmed palette roles, typography details, icon choices, and teaching illustrations reviewable. Do not present candidates as approved.
4. Verify contrast for primary text, Arabic Quran content, and interactive controls when changing theme usage.

## Step 2: Prototype Key Mobile-First UX Flows on Canvas

For a multi-screen redesign or when the user asks to explore layouts, validate the flow on mobile frames (390 × 844) before editing production UI. Use real QUL content, not placeholder copy:
- **Curriculum:** Browse the same nine chapters used by learning, Guided Practice, and quizzes.
- **Chapter learning:** Let learners explore the rule, its explanation, and relevant examples within the chapter.
- **Guided Practice:** Keep attempts chapter-specific; support the existing model audio, 2D visual guide, recording, and non-judgmental self-rating.
- **Chapter quiz and progress:** Keep quiz scope aligned to its chapter and show honest progress continuity.
- **Edge states:** Include loading, empty, microphone-denied, and unavailable-audio states when the flow uses them.

Use a Canvas prototype when it will reduce rework. For a small, well-defined screen change, work directly in the app and verify the rendered result instead of forcing a prototype step.

## Step 3: Incremental Graduation Into the Existing App

1. Inspect `artifacts/qul/src/App.tsx`, affected page components, APIs, database schema, and local media first. Preserve existing navigation, anonymous progress, audio, and recording behavior unless the user explicitly asks to change them.
2. Add the design-system package and wire its stylesheet and shared primitives by following the consuming and migration guides. Keep QUL-specific page compositions and product state in `artifacts/qul`.
3. Migrate one coherent flow at a time. Check the `before-qul-ui-redesign` branch only as a read-only source for old elements the user may want to reuse.
4. Verify with the affected package typecheck, relevant workspace checks, clean workflow startup and logs, and rendered mobile and desktop screenshots before presenting the app.

For general feature, API, and curriculum work that does not center on visual integration, follow the `qul-app-development` skill. For a new or reset brand strategy, use `brand-strategy-mindmap` and `brand-identity-exploration` instead.
