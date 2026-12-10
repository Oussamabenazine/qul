---
name: brand-identity-exploration
description: Runs Stages 2 to 4 of a brand-design workflow: web-sourced moodboards (Pinterest, Behance, Cosmos via imageSearch), logo mark and typography exploration, and custom icon and 2D illustration systems on Canvas and Figma. Use after brand strategy keywords are approved.
---

# Brand Identity & Visual Exploration

Use this workflow after the 20 strategy keywords are locked. Keep each stage separate so visual craft develops cleanly without collapsing into generic boxed UI.

## Stage 2: Detailed Web-Sourced Moodboards

1. Translate the 20 locked keywords into targeted `imageSearch` queries covering **Pinterest**, **Behance**, **Cosmos**, editorial print, architectural light, calligraphy, and tactile craft (e.g., `"modern islamic editorial branding behance"`, `"minimal calligraphy book design cosmos"`, `"tactile plaster stone light pinterest"`).
2. Download the strongest curated references into `artifacts/mockup-sandbox/public/images/moodboards/<direction>/` and render them as `/__mockup/images/moodboards/<direction>/<file>`.
3. Compose **2–3 distinct, asymmetric studio moodboards** (1280 × 800+) on the Canvas:
   - Mix curated photography, material texture, spatial rhythm, calligraphy/type specimens, and extracted color palettes (with hex + WCAG contrast notes).
   - Never use generic rounded SaaS card grids or recycle earlier app mockups.
   - Pause for direction sign-off (or a blend of boards) before Stage 3.

## Stage 3: Logo Mark & Typography Exploration

1. Explore **3–4 distinct logo mark territories** (e.g., calligraphic ligature, geometric symbol, breath/acoustic mark, refined wordmark) on a dedicated Canvas exploration board.
2. For editable vector marks, use QuiverAI (`externalApi__quiver_ai`) for clean SVGs in the workspace and/or `mcpFigma_generateVectorIllustration` to insert editable vector marks directly into Figma (note to the user when Figma AI credits are used).
3. Test every mark at **app-icon scale (48px / 24px)**, **monochrome**, and **light/dark surfaces**.
4. Pair primary display/script typography (including full RTL Arabic Quranic legibility when applicable) with clean UI sans-serif scales, testing real headlines, verses, and microcopy.

## Stage 4: Iconography & 2D Illustration System

1. Define a cohesive **icon grammar**: stroke weight, cap/join style, optical grid (24px), and custom domain icons vs. base UI icons.
2. Explore **2D illustration directions** (e.g., calm anatomical line diagrams, editorial spot drawings, breath/wave motifs) using consistent line weight and brand palette—avoiding clipart or heavy 3D renders unless explicitly requested.
3. Present all boards on Canvas via `presentArtifact` and sync approved vector assets to Figma.
