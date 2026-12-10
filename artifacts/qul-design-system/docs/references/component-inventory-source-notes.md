# QUL source extraction notes

- Product source: artifacts/qul/ existing workspace artifact.
- Approved visual direction: the user approved the Tajweed field-guide brand-assets board before systemization.
- Confirmed identity constraints: English-only horizontal QUL lockup; solid green badge; white centered Q; two yellow dots; no outer stroke; #F9FBFB base.
- Curriculum: nine Tajweed chapters; chapters organize detailed learning, Guided Practice, and chapter quizzes. Contrasting letters are optional in-context examples.
- Visual candidates carried from the approved board: role-based green/ink/amber palette; Space Grotesk (English), IBM Plex Sans Arabic (Arabic interface), Amiri (Quran display); seven action icons; instruction-first diagrams; Stage 05-informed UI specimens.
- Source stylesheet: artifacts/qul/src/index.css. Tailwind v4 theme variables are present; .dark currently repeats the light values, so design-system dark values will be derived and documented.
- Source fonts: artifacts/qul/index.html loads Outfit, Fraunces, and Amiri via Google Fonts. Approved-board font candidates are loadable Google Fonts.
- Shared runtime: cn helper, useLang context, Tailwind v4 plugin/theme layer, reduced-motion behavior from app shell.
- No story/test files were found under artifacts/qul.
- Family metadata records exact source paths, line ranges, exports, package imports, local dependencies, unique importing source files, and the completed chunk story that demonstrates each family.
