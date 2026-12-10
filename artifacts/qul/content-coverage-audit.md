# QUL chapter coverage audit

Manual scope review of the current lesson curriculum, Guided Practice, and quiz.
This records content and flow coverage only; it does not validate Tajweed
scholarship or change product behavior.

## Coverage matrix

| Chapter | Learning content | Guided Practice prompt | Quiz scope | Gap |
| --- | --- | --- | --- | --- |
| 01 · Makharij | Five major articulation zones, tongue/throat/lip/nasal points, examples, and voice tips. | General ق / ك articulation contrast, slow repetitions, and word examples; no practice across the chapter’s articulation points. | Three questions: five major zones, throat depths, and lips / nasal passage. | Guided Practice remains broader than its single ق / ك drill. |
| 02 · Sifat | Hams/Jahr, Shiddah/Tawassut/Rakhawah, Isti‘la/Istifal, examples, and voice tips. | ق / ك contrast touches heaviness/lightness and Hams for ك, but does not ask learners to identify or apply the listed Sifat. | Three questions: breath flow, sound flow, and tongue posture. | Guided Practice does not ask learners to identify or apply the chapter’s Sifat. |
| 03 · Nun Sakinah & Tanwin | Izhar, Idgham, Iqlab, and Ikhfa, with formulas, examples, and voice tips. | No Nun Sakinah or Tanwin prompt. | Four questions cover Izhar, Idgham, Iqlab, and Ikhfa. | Guided Practice is missing; quiz now checks all four taught rules. |
| 04 · Mim Sakinah | Ikhfa Shafawi, Idgham Mithlayn, and Izhar Shafawi, with examples and voice tips. | No Mim Sakinah prompt. | Three questions cover Ikhfa Shafawi, Idgham Mithlayn, and Izhar Shafawi. | Guided Practice is missing; quiz now checks all three taught rules. |
| 05 · Ghunnah | Ghunnah source and two-count hold on doubled Nun and Mim, with voice tips. | No Ghunnah prompt. | Three questions cover its nasal source, duration on doubled نّ / مّ, and the nose-pinch listening check. | Quiz aligns to the lesson; chapter-specific Guided Practice is missing. |
| 06 · Al-Mudud | Natural, connected, separated, stopping, and necessary elongation rules and lengths. | No Madd prompt. | Four questions cover natural, connected, separated, and stopping / necessary Madd lengths. | Guided Practice is missing; quiz now covers all five Madd categories across four questions. |
| 07 · Tafkhim & Tarqiq | Always-heavy and always-light letters, variable Alif/Ra’/Lam of Allah, plus five Tafkhim levels. | ق / ك articulation and heavy/light contrast, including word and Quran examples. | Six questions: seven heavy letters, Tafkhim levels, Alif, Lam of Allah, always-light letters, and audio recognition. | Practice remains limited to ق / ك; quiz also checks Alif and the five levels. |
| 08 · Qalqalah | Five letters, minor and major forms, examples, and voice tips on avoiding an added vowel. | No Qalqalah prompt. | Three questions cover the five letters, minor / major distinction, and avoiding an added vowel. | Guided Practice is missing; quiz now checks the taught forms and delivery. |
| 09 · Al-Waqf & Ibtida’ | Tamm/Kafi/Hasan/Qabih, Mushaf signs, and guidance for stopping and resuming. | Quran application uses Al-Kafirun 109:1 to contrast ق and ك, not stopping or resuming. | Four questions cover Tamm / Kafi, Hasan / Qabih, «لا», and Mushaf stop signs. | Guided Practice does not address this chapter; quiz now covers the lesson’s main topics. |

## Flow and scope findings

- The Lesson page selects among all nine units and renders each unit’s own
  sub-rules, examples, voice tips, and sources.
- The Practice page has five stages, but all five are built around ق / ك:
  single-letter, slow, alternation, contrasting words, and Al-Kafirun 109:1.
  It has no chapter selector or chapter-specific prompt. Its Quran application
  remains within that same letter contrast.
- The Quiz page now opens on a nine-chapter selector; each chapter has a
  dedicated question set and a direct `/quiz?unit=<chapter-id>` route.
- The 33 questions are distributed by chapter: 3, 3, 4, 3, 3, 4, 6, 3, and 4.
  Each question is assigned to one chapter and focuses on that chapter’s
  lesson topics; the chapter selector and result remain chapter-specific.
- The quiz gap is addressed for all nine chapters. The separate Guided Practice
  gaps remain outside this quiz task.

## Review boundary

Reviewed `src/data/hafs-curriculum.ts`, the Lesson and Practice pages, and the
chapter-specific Quiz data and routing. This is a manual content/scope audit,
not a scholarly source verification, automated test suite, or implementation
of new practice drills.
