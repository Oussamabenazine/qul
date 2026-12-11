---
name: QUL product roadmap priorities
description: User-stated considerations for organizing QUL's future product and UX plan.
---

The user considers these elements important for QUL's future roadmap:

- Keep guest mode and add optional authentication rather than requiring an account.
- Integrate Quran Foundation content because it is mandatory for BuildGood; distinguish the required Content API or MCP from encouraged identity/user APIs.
- Explain that QUL supports learning and practicing theoretical Tajweed rules but does not replace a Quran teacher, who validates recitation and proficiency.
- Add onboarding with clear, adjustable difficulty logic. Ask about Arabic-script reading readiness separately from Tajweed familiarity and Arabic fluency; use it to guide, not gate, learners.
- Support light and dark themes, RTL and LTR layouts, accessibility, and correct localization.
- Fact-check lesson claims and sources.
- Present learning as focused cards where each chapter topic connects sourced teaching content to matching practice and a chapter assessment; show progress by chapter and, where possible, topic.
- Keep Qaf/Kaf contrasts optional and contextual. Link claims to precise Qaf passages and bibliographic details, while distinguishing source retrieval from qualified teacher approval.
- Explore a small set of concept-specific 3D teaching models; the exact number and concepts remain open.
- Use Quran Foundation Ayat as authentic, rule-matched material for guided practice; QUL still needs its own teacher-reviewed mapping from Tajweed concepts to verses.
- Consider tafsir or rare-word explanations as optional context, not as a second core curriculum.
- Consider a gentle daily learning goal and a Ramadan message about improving recitation quality alongside reading habits.
- Review and revise the app flows before building a foundational Help area with a skippable/replayable guided tour and persistent FAQ; make it available to guests as well as connected users.
- Confirmed journey direction: four onboarding steps, an optional short theory check, then a guest choice; show Quran ID as planned UI only until the learner flows are reviewed.
- After guest entry, show a short guided tour once and keep a Help/FAQ area available from the header. Keep the tour skippable and replayable.
- Use a consistent topic-learning structure across all nine chapters, with three focused questions per topic, a chapter quiz, a short mixed review, and progress tied to topics and quiz attempts.
- Defer all new API integrations until the user reviews the UI and provides the required API details; build UI placeholders only. Leave existing connections unchanged unless the user asks to disable them. Qaf references are traceable source links, not teacher approval.
- The user chose to disable the existing Quran verse lookup in Guided Practice and show an API placeholder; leave the server endpoint intact for possible later use.
- Consider an optional Support QUL donation link or LaunchGood campaign, but first clarify whether funds support QUL operations or are donated onward. Disclose destination and allocation; do not imply tax deductibility or connect payments before eligibility and terms are verified.
- ThriveDesk is being evaluated, not selected. The app already has its own Help/FAQ and guided tour; consider an external helpdesk only if real support volume needs shared tickets or live chat.

**Why:** The user clarified that the nine-chapter Tajweed curriculum—not the Qaf/Kaf contrast—is QUL's core, approved the updated learner journey, set a project-wide boundary to defer new API connections until UI review, and explicitly chose to disable the current verse lookup in the UI.

**How to apply:** Keep lesson, practice, quiz, and progress aligned to the same chapter/topic. Treat any assessment as a provisional learning suggestion, not a level or mastery score. Keep daily goals centered on topic checks. For new API ideas, implement the planned UI state only and document the required API details for later; do not connect them until the user provides/approves the integration. Keep the Guided Practice verse lookup disabled behind its placeholder; preserve the backend endpoint unless the user asks to remove it. Keep source review status explicit.
