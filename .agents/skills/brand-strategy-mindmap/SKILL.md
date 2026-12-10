---
name: brand-strategy-mindmap
description: Runs Stage 1 of a brand-design workflow: unbiased brand strategy mind mapping with radiating branches and arrows on Canvas and FigJam, followed by distilling 20 curated brand and visual keywords. Use when starting or resetting brand strategy before moodboards or UI design.
---

# Brand Strategy Mind Map & 20-Keyword Extraction

Use this workflow before collecting moodboards, choosing colors, or designing screens so the brand identity is grounded in strategy rather than recycled UI habits.

## Core Positioning Guardrail

Separate the **brand mission** from the **first MVP feature**:
- Never anchor the brand strategy, visual language, or selling point to a single starter lesson or first-release module.
- Frame the mind map around the product's long-term transformation, audience emotion, and craft; note the MVP feature only as the user's entry point.

## Step 1: Build an Unbiased Radial Mind Map (Canvas + FigJam)

1. Use a neutral studio drafting-paper canvas (`#FBFBF9`, subtle dot grid, charcoal ink `#18181B`) — do **not** pre-commit to final brand colors or boxed UI cards.
2. Place the brand name and core promise in a central hub, with **6 radiating branches** connected by curved SVG bezier arrows and 2–3 levels of branching sub-ideas:
   - **Branch 1 — Etymology & Core Purpose:** What the name means and the bigger human transformation.
   - **Branch 2 — Audience & Emotional Arc:** Before (pain/hesitation) → During (ritual/sanctuary) → After (long-term outcome).
   - **Branch 3 — The Craft (Big Picture):** The discipline or practice at the heart of the product (not just one starter lesson).
   - **Branch 4 — Brand Personality & Voice:** Tone, signature phrases, and explicit anti-patterns to reject.
   - **Branch 5 — Cultural & Sensory Territory:** Open acoustic, tactile, material, and lighting associations.
   - **Branch 6 — Identity Seeds (Next Stages):** Starting points for Logo Mark, Typography, Iconography, and 2D Illustration.
3. Render the mind map in `artifacts/mockup-sandbox/src/components/mockups/<slug>-strategy/BrandStrategyMindMap.tsx` (1600 × 1050) and present it on the Replit Canvas.
4. Mirror the branching graph into a live editable FigJam board using `mcpFigma_generateDiagram` (`flowchart LR`, quoted labels, no emojis) and share the returned Figma URL as a Markdown link.

## Step 2: Curate Exactly 20 Keywords

Distill the mind map into **20 numbered keywords** (`01`–`20`) grouped into 4 lenses of 5 keywords each:
- **01–05 Soul & Emotion**
- **06–10 Craft & Rhythm**
- **11–15 Material & Light**
- **16–20 Form & Typography**

## Gate Before Stage 2

Pause and get the user's edits or sign-off on the 20 keywords before searching for moodboard references. Swapping keywords here is fast and prevents off-target visual directions.
