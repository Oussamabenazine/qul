# QUL accessibility and localization review

## Checks completed

- Chromium keyboard smoke check at a 390 px viewport: the first Tab focuses the visible-on-focus skip link; Enter moves to `#main-content`.
- A fresh visit does not place focus on the main landmark before the learner chooses an action.
- In-app onboarding navigation has a regression test that checks focus moves to the main landmark after the route changes.
- Arabic Settings smoke check at 390 px: the document exposes `lang="ar"` and `dir="rtl"`, and the page has no horizontal overflow.
- Design-token tests check WCAG AA text contrast (4.5:1) for foreground/background, muted, card, popover, primary, secondary, accent, and destructive pairs in both themes.
- Quiz feedback uses a polite status announcement and pressed state for answer choices.
- Recording status is announced at start and completion; the changing timer is exposed as a timer and does not announce every second.
- Arabic UI counters use Arabic-Indic digits where they appear in user-facing progress and step labels.

## Still needs assistive-technology review

This automated review does not replace testing with a screen reader. Before a broad release, test the primary learning, quiz, recording, and Settings journeys with VoiceOver or TalkBack, and ask an Arabic-speaking reviewer to validate the interface copy and RTL reading order.
