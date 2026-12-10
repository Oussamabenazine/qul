# QUL User Flow Map

**Status:** UX working document. Current routes below are observed in the app; the chapter-first flow is a recommendation based on QUL’s confirmed product structure, not an approved redesign.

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

## UX checks before changing screens
1. Every screen has one clear main question and one obvious next action.
2. The chapter name and current step stay visible as the learner moves between Learn, Guided Practice, and Quiz.
3. Back, review, retry, and continue paths are easy to find; a learner can return without losing chapter context.
4. Errors explain what happened and what to do next. Arabic text remains right-to-left, and recording does not start before the learner asks to record.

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
