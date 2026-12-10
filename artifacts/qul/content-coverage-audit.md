# QUL chapter coverage audit

Manual scope review of the current lesson curriculum, Guided Practice, and quiz.
This records content and flow coverage only; it does not validate Tajweed
scholarship or change product behavior.

## Coverage matrix

| Chapter | Learning content | Guided Practice prompt | Quiz scope | Gap |
| --- | --- | --- | --- | --- |
| 01 · Makharij | Five major articulation zones, tongue/throat/lip/nasal points, examples, and voice tips. | General ق / ك articulation contrast, slow repetitions, and word examples; no practice across the chapter’s articulation points. | None. | No chapter-specific practice or quiz; learning is broader than the single ق / ك drill. |
| 02 · Sifat | Hams/Jahr, Shiddah/Tawassut/Rakhawah, Isti‘la/Istifal, examples, and voice tips. | ق / ك contrast touches heaviness/lightness and Hams for ك, but does not ask learners to identify or apply the listed Sifat. | None. | No chapter-specific practice or quiz; most taught characteristics are not exercised. |
| 03 · Nun Sakinah & Tanwin | Izhar, Idgham, Iqlab, and Ikhfa, with formulas, examples, and voice tips. | No Nun Sakinah or Tanwin prompt. | One Izhar question (نْ before خ). | Practice is missing; quiz tests only 1 of 4 taught rules. |
| 04 · Mim Sakinah | Ikhfa Shafawi, Idgham Mithlayn, and Izhar Shafawi, with examples and voice tips. | No Mim Sakinah prompt. | One Ikhfa Shafawi question (مْ before ب). | Practice is missing; quiz tests only 1 of 3 taught rules. |
| 05 · Ghunnah | Ghunnah source and two-count hold on doubled Nun and Mim, with voice tips. | No Ghunnah prompt. | One question on the two-count Ghunnah of نّ / مّ. | Quiz aligns to the core lesson; chapter-specific guided speaking/listening practice is missing. |
| 06 · Al-Mudud | Natural, connected, separated, stopping, and necessary elongation rules and lengths. | No Madd prompt. | One question on Madd Wajib Muttasil (4 or 5 counts). | Practice is missing; quiz tests only one of the lesson’s five Madd categories. |
| 07 · Tafkhim & Tarqiq | Always-heavy and always-light letters, variable Alif/Ra’/Lam of Allah, plus five Tafkhim levels. | ق / ك articulation and heavy/light contrast, including word and Quran examples. | Two questions: قَلْب vs كَلْب audio recognition and Lam of Allah after Kasra. | Practice and quiz are relevant, but the practice is limited to ق / ك; the quiz does not assess Ra’, Alif, or the five levels. |
| 08 · Qalqalah | Five letters, minor and major forms, examples, and voice tips on avoiding an added vowel. | No Qalqalah prompt. | One question asks learners to identify the five Qalqalah letters. | Practice is missing; quiz does not distinguish minor from major or assess how to produce the bounce. |
| 09 · Al-Waqf & Ibtida’ | Tamm/Kafi/Hasan/Qabih, Mushaf signs, and guidance for stopping and resuming. | Quran application uses Al-Kafirun 109:1 to contrast ق and ك, not stopping or resuming. | One question on the «لا» stop sign. | Practice does not address the chapter; quiz checks one sign only, not stop classes or restart choices. |

## Flow and scope findings

- The Lesson page selects among all nine units and renders each unit’s own
  sub-rules, examples, voice tips, and sources.
- The Practice page has five stages, but all five are built around ق / ك:
  single-letter, slow, alternation, contrasting words, and Al-Kafirun 109:1.
  It has no chapter selector or chapter-specific prompt. Its Quran application
  remains within that same letter contrast.
- The Quiz page is a global eight-question sequence, not a selected-chapter
  quiz. Each question is tagged to one chapter, and each question’s own scope
  stays within that tagged chapter; the sequence as a whole mixes chapters.
- Quiz distribution is uneven: chapters 01 and 02 have no questions; chapters
  03, 04, 05, 06, 08, and 09 have one each; chapter 07 has two. No chapter has
  a complete assessment of all lesson topics.
- The main gap is therefore not a cross-chapter question leaking into an
  individual chapter. It is that the current Practice and Quiz flows do not
  provide matching, selectable coverage for every chapter.

## Review boundary

Reviewed `src/data/hafs-curriculum.ts` and the Lesson, Practice, and Quiz page
content and routing. This is a manual content/scope audit, not a scholarly
source verification, automated test suite, or implementation of new drills.
