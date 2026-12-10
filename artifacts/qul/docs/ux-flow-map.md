# QUL UX Process & Flow Map

**Status:** Living UX working document. Current routes below are observed in the app; the chapter-first flow is a recommendation based on QUL’s confirmed product structure, not an approved redesign. No learner interviews or usability sessions are documented yet.

## Purpose
Use this document before changing product screens. It keeps the user goal, screen relationships, open decisions, and validation steps visible so QUL does not jump straight from a feature idea to polished UI.

## QUL product rules for UX work
- Organize the product around the complete nine-chapter Hafs ‘an ‘Asim Tajweed curriculum.
- Keep detailed learning, Guided Practice, and the matching quiz connected to the same chapter.
- Treat letter contrasts such as ق / ك as optional examples inside relevant chapters, not as the main product journey.
- Preserve guest-first use, clear progress continuity, right-to-left Quran text, accessible audio controls, and explicit microphone permission.
- Keep practice supportive and non-judgmental; explain errors and recovery without implying that app practice replaces a qualified Quran teacher.
- The design system is complete, but the product app has not yet been migrated to it. This UX document describes logic and clarity, not a visual redesign.

## UX process — from question to handoff
Use the lightest process that answers the decision. Do not run a full research program for a small, well-defined change; do not skip discovery when the user problem or flow is unclear.

1. **Frame the decision.** State the learner problem, the decision this work must support, and what is out of scope. Ask what a learner is trying to accomplish, not which screen to add.
2. **Discover what is true today.** Inspect the current routes, content, feedback, and available usage evidence. Separate observed behavior from assumptions. Do not invent personas or claim that learners validated an idea when no sessions took place.
3. **Define the need and outcome.** Write one plain-language problem statement and a draft “How might QUL help a learner understand, practice, and check one Tajweed chapter at a time without losing context?” Revise it when real learner evidence points elsewhere.
4. **Map the information and tasks.** Show entry points, the primary journey, side paths, return paths, and system states. Label current behavior separately from recommendations; retain the chapter ID and name across the learning loop.
5. **Simplify the flow.** Give each screen one clear purpose and one primary next action. Remove duplicate routes where possible, keep optional content secondary, and make the learner’s current chapter and next step easy to recognize.
6. **Sketch before polishing.** Use low-fidelity, mobile-first screens to check information order, navigation, Arabic/English direction, and the main interaction. Do not tune brand details or high-fidelity visuals to solve an unvalidated flow.
7. **Validate with learners.** Test a prototype using realistic tasks. Let learners act without coaching; note hesitation, wrong turns, lost context, and recovery. If participants or evidence are unavailable, keep findings labeled as assumptions and leave the decision open.
8. **Handoff the behavior.** Document screen purpose, routes and parameters, content needed, loading/empty/success/error states, accessibility expectations, and observable acceptance criteria. Coordinate progress and API rules with the existing implementation work.
9. **Learn after release.** Verify the implemented flow in the app, check the defined success signals, and update this document when evidence or approved decisions change.

### Checkpoints
- **Before sketching:** the user problem, primary learner task, and current route are clear.
- **Before implementation:** the proposed flow and unresolved decisions are reviewed; required states and chapter context are accounted for.
- **Before release:** the main journey, Arabic/RTL behavior, keyboard access, audio/microphone recovery, and responsive layouts have been checked.

### Evidence and assumption labels
- **Observed:** visible in the current code or confirmed by project documentation.
- **Confirmed:** explicitly agreed product rule.
- **Proposed:** a recommended flow or behavior awaiting review.
- **Open:** a decision that needs user input or evidence.
- **Validated:** tested with real target learners; record what was tested and what changed.

Do not change a label to **Validated** based only on internal review or a successful typecheck.

## The simple product loop
A learner chooses one Tajweed chapter, studies it, practices that same chapter, checks understanding with its matching quiz, then sees a clear review or next step. Letter contrasts such as ق / ك remain optional examples inside a relevant chapter.

## Current app flow — observed
~~~mermaid
flowchart LR
  H[Home: nine units + direct ق / ك shortcut] -->|Choose a unit| L[Lesson: /lesson?unit=…]
  H -->|Direct shortcut| P
  L -->|Complete lesson; chapter is not passed on| P[Practice: five global ق / ك stages]
  P -->|Finish| G[Progress: Starter Module 01]
  G -->|Recommended drill| P
  Q[Quiz: eight mixed questions]
  Q -->|Review an answer| LU[Lesson for that question’s unit]
  Q -->|Finish| R[Generic Lesson or Practice]
~~~
The shell keeps all five routes available in its navigation. The quiz is a separate route rather than a step in the lesson-to-practice sequence, and the Home shortcut can bypass Lesson and open Practice directly.

## Recommended chapter-first flow — for review
~~~mermaid
flowchart LR
  H[Home] --> C[Choose or resume one of 9 chapters]
  C --> L[Learn: rule, examples, sources]
  L --> P[Guided Practice: same chapter]
  P --> Q[Chapter quiz: same chapter]
  Q --> G[Progress: review or continue]
  G -->|Review| L
  G -->|Next chapter| C
  L -. optional example .-> X[Letter contrast inside relevant chapter]
  X -. return .-> L
~~~
This is a target for discussion, not a claim that chapter-specific practice, quizzes, or progress are already implemented.

## What each screen should answer
| Screen | Learner’s question | Current state | Clarity goal |
|---|---|---|---|
| Home | Where should I start or continue? | Nine study units, several shortcuts, and a prominent ق / ك practice entry | Make choosing or resuming a chapter the primary route; keep contrast drills secondary |
| Lesson | What rule am I learning? | Chapter selection, sub-rules, examples, tips, and sources | Keep the selected chapter visible and offer an obvious route to practice and its quiz |
| Guided Practice | How do I try this rule? | Five stages focused on ق / ك; lesson completion opens this global practice route | Scope practice to the selected chapter and retain chapter context |
| Quiz | Did I understand this chapter? | Eight mixed questions; answers can link back to their unit | Offer a matching chapter quiz and return to that chapter after review |
| Progress | What did I complete and what next? | Progress describes Starter Module 01 and recommends a drill | Show meaningful chapter-level learning, practice, and quiz status |
| Navigation | Where can I go from here? | Persistent links to all five routes | Preserve a simple back/review path without making every route feel like a separate product |

## Friction and recovery to review
- **Chapter context:** completing a lesson opens /practice without carrying its unit; the practice route is currently global.
- **Quiz context:** /quiz contains mixed questions. Per-question review retains the question’s unit, but the finished result returns to a generic lesson or practice route.
- **Progress language:** the screen currently reports a Starter Module 01 / ق / ك path rather than progress across the nine chapters.
- **First use:** the app starts without a sign-in or onboarding route and uses an anonymous session. An empty progress state points the learner toward practice.
- **Recovery:** microphone-denied, missing-device, unsupported-browser, and recording errors have feedback; unavailable audio is labeled; progress loading errors offer retry and reassurance.

## State coverage to check in every flow
| Situation | UX response to design or verify | Current observation |
|---|---|---|
| First use | Start the learner without an unnecessary gate; make the first chapter action clear | Guest-first session; no dedicated onboarding route |
| No progress yet | Explain what will appear here and give one useful next action | Empty progress offers a practice link |
| Microphone denied, missing, busy, or unsupported | Explain the cause; offer retry only when retry can help; never imply recording started | Recorder has distinct error states and retry behavior |
| Audio unavailable | Keep the lesson usable and state that playback failed | Audio control displays an unavailable message |
| Progress fails to load | Reassure that the learner’s work is not lost and offer retry | Progress page has a retry state |
| Quiz finished | Show the result, a review path, and a next action in the same chapter | Current result links to a generic Lesson or Practice route |
| Progress reset | Explain what will be cleared, allow cancel, and avoid accidental deletion | Current reset dialog explains the action cannot be undone |
| Learner leaves mid-flow | Decide whether to resume the same chapter and step | Open decision; do not assume resume behavior |

## UX checks before changing screens
1. Every screen has one clear main question and one obvious next action.
2. The chapter name and current step stay visible as the learner moves between Learn, Guided Practice, and Quiz.
3. Back, review, retry, and continue paths are easy to find; a learner can return without losing chapter context.
4. Errors explain what happened and what to do next. Arabic text remains right-to-left, and recording does not start before the learner asks to record.

## Draft usability check — not yet run
Use these as task prompts after a low-fidelity prototype exists. Do not guide participants through the answer, and do not treat this draft as evidence that the proposed flow works.
1. Find a Tajweed chapter you want to study and explain what you would do first.
2. Learn one rule, find an example or source, and continue to practice that same chapter.
3. Complete one Guided Practice attempt and describe what the rating means.
4. Find the quiz for that chapter, answer a question, review its explanation, and return to the chapter.
5. Leave the flow and return. Find where you should continue.
6. Recover from a blocked microphone or unavailable audio and explain what you would try next.

Record whether the task was completed without help, where the learner hesitated or backtracked, whether chapter context was lost, whether recovery was clear, and the participant’s own description of the screen. Small sessions reveal usability problems; they do not prove broad learning outcomes. No learner sessions have been conducted for this document.

## Success signals to choose before testing
Choose one primary outcome and a few supporting signals before testing a prototype. Possible signals include:
- Learners can identify their current chapter and next step without prompting.
- Learners can reach the matching practice and quiz without losing chapter context.
- Learners can recover from an audio, microphone, or progress error without abandoning the flow.
- Learners can describe the purpose of each screen in their own words.
- The chosen chapter loop is completed with fewer unnecessary route changes.

Set thresholds only after establishing a baseline or running a pilot; this document does not invent targets or claim analytics data.

## UX handoff checklist
Before implementation begins, the reviewed flow should specify:
- The problem and learner task this change addresses, plus what is intentionally out of scope.
- Which links and transitions exist today versus which are proposed.
- Screen purpose, primary action, back/review path, and how chapter context is preserved.
- Content needed for each chapter, including Arabic/English copy and source material.
- Loading, empty, success, error, permission, retry, and destructive-action states that apply.
- Mobile layout, keyboard and screen-reader behavior, visible focus, Arabic right-to-left text, and English left-to-right text.
- Audio and recording behavior, consent/permission timing, privacy expectations, and fallbacks.
- Observable acceptance criteria and the checks that will be run before the change is considered complete.

**Draft acceptance criterion:** Given a learner selected a chapter, when they move from Learn to Guided Practice or its Quiz, then the destination remains scoped to that chapter and shows the chapter name. This describes the proposed product flow; it is not a statement about current app behavior.

## Decisions still open
- Should Home offer **Choose a chapter** to new learners and **Continue** to returning learners, or keep one action for everyone?
- Is a chapter quiz available at any time, or only after learning and practice?
- What exactly counts as a completed chapter, and what should the progress screen show? Coordinate this with the existing Multi-Unit Progress and API Hardening task rather than deciding data rules here.
- If a learner leaves mid-practice, should QUL resume the same drill and chapter?

## Source routes checked
- artifacts/qul/src/App.tsx
- artifacts/qul/src/components/shell.tsx
- artifacts/qul/src/pages/home.tsx
- artifacts/qul/src/pages/lesson.tsx
- artifacts/qul/src/pages/practice.tsx
- artifacts/qul/src/pages/quiz.tsx
- artifacts/qul/src/pages/progress.tsx
- artifacts/qul/src/components/recorder.tsx
- artifacts/qul/src/components/audio-button.tsx
- replit.md
- .agents/memory/brand-positioning.md
