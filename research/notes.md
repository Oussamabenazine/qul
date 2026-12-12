# Research Notes: Male Hafs Recitation Sources

**Status:** complete
**Depth:** Quick

## Plan

- **Question:** Which male Hafs ‘an ‘Asim recitation source can QUL use for topic-matched model audio with clear provenance and reuse terms?
- **Scope:** Assess source/reciter identity, riwayah or tariq metadata, clip coverage, licensing, and suitability for local topic audio. Do not treat a candidate as teacher-approved.
- **Audience:** QUL product owner and Tajweed reviewer.
- **Deliverable:** Short evidence-based recommendation with source links, gaps, and the review steps required before audio is wired into topics.

## Focus Areas

| # | Area | Status | Sources |
|---|---|---|---|
| 1 | Reciter and riwayah attribution | done | 4 |
| 2 | Audio coverage and clip provenance | done | 8 |
| 3 | Reuse terms and local storage suitability | done | 4 |

## Coverage Checklist

- [x] The Quran.com chapter catalog identifies Al-Husary entries with qirat Hafs, but the listing does not state a tariq or gender field. [@qf-live-reciter-response]
- [x] QF documentation exposes single-word, ayah, and chapter audio routes, with separate metadata catalogs and word timestamps. [@qf-audio-sdk] [@qf-timestamps]
- [x] A Wikimedia Commons Al-Kafirun file is declared CC0 and is a promising candidate for that recording; the uploader’s rights to the performer’s recording and QUL-wide five-mode coverage remain unverified. [@commons-aa-kafirun]
- [x] No reuse license was found for the Al-Husary recordings on Quran.com/EveryAyah that would clear local copying or cropping for QUL. [@qf-connected-apps] [@qurancom-terms] [@everyayah-husary]
- [x] EveryAyah lists verse-by-verse Al-Husary files, but the directory page does not state a reuse license. [@everyayah-index] [@everyayah-husary]
- [x] A qualified Tajweed teacher must still validate each prompt, clip boundaries, riwayah/tariq, and pronunciation.
- [x] Written rights for QUL’s exact use remain unverified and are moved to Limitations; no clip can be cleared yet.

## Findings Log

_Inline source markers map to keys in research/sources.json and render as numbered citations in the final report._

### Reciter and riwayah attribution

- Quran.com’s chapter-reciter response lists Mahmoud Khalil Al-Husary entries with qirat Hafs and styles Murattal and Muallim; no tariq field appears. [@qf-live-reciter-response]
- A Qaf-indexed printed biography says Al-Husary recorded a Hafs 'an 'Asim recitation and *al-Mushaf al-Mu'allim*. This supports him as a historical candidate, not the rights, tariq, or review status of a particular online file. [@qaf-husary-biography]
- The documented ayah-by-ayah catalog schema exposes reciter name and style, not a riwayah/tariq field. [@qf-recitation-catalog]

### Audio coverage and clip provenance

- Quran Foundation’s SDK documents single-word audio, ayah recitation, continuous chapter recitation, and timing. [@qf-audio-sdk] [@qf-timestamps]
- EveryAyah exposes an Al-Husary verse-by-verse directory, but it does not map clips to QUL’s Tajweed topics or five practice modes. [@everyayah-index] [@everyayah-husary]
- Qaf passages can support exact written lesson prompts such as «نوحيها» and distinctions for articulation points, but Qaf returns text passages rather than audio assets or licenses. [@qaf-makharij-letters] [@qaf-jawf-noohiha]
- Wikimedia Commons marks an Aaqib Azeez Al-Kafirun Murattal recording as CC0 and describes it as Hafs ‘an ‘Asim; this is a Qur’anic-audio candidate only, pending rights-chain and teacher review. [@commons-aa-kafirun]
- A separate Qari Belayet item is marked CC BY-SA 4.0, but does not state Hafs or demonstrate the uploader’s rights to the named performer; do not use it yet. [@commons-qari-belayet]
- The repository’s existing Al-Husary-tagged file is not attached to a topic and has no documented license or qualified review.

### Reuse terms and local storage suitability

- Quran.com’s current terms describe its service content as for personal, non-commercial use; this does not establish QUL’s rights to crop and locally host recordings. [@qurancom-terms]
- Quran Foundation requires accurate source/reciter attribution for its content and describes a separate content-sharing review with rights and licensing checks. [@qf-connected-apps]
- No explicit reuse license was found on the consulted EveryAyah directory pages. This is an evidence gap, not proof that no license exists. [@everyayah-index] [@everyayah-husary]

## Conflicts & Open Questions

- Public Quran.com metadata identifies Al-Husary as Hafs, but not the tariq; do not infer a route from the riwayah label alone. [@qf-live-reciter-response]
- Quran Foundation offers useful word/ayah/chapter audio interfaces, but the pages consulted do not prove the specific permission needed for downloaded, edited local files. [@qf-audio-sdk] [@qf-connected-apps] [@qurancom-terms]
- The user’s existing Al-Husary-tagged local asset does not have a documented rights or review record.
- One Wikimedia Commons audio item is explicitly declared CC0, but it does not supply isolated-letter and alternate prompts or prove teacher qualifications.
- Qaf supports written Tajweed source retrieval, not recitation-audio discovery or licensing.
- QUL needs mode-specific prompts; existing whole-ayah files cannot by themselves satisfy isolated-letter and alternate drills.
- The web-search callback returned 402 errors and a direct general search request returned a bot challenge. Official/provider pages, the Qaf text library, and a public Quran.com API response were checked instead; independent audio-rights discovery could not be cross-checked.

## Gaps

- Confirm the Commons uploader’s rights to the reciter’s performance and get a qualified teacher to review the exact file before using it in QUL.
- Obtain written rights from Quran Foundation or the relevant recording rights holder before local copying, cropping, or distribution of Al-Husary files.
- If relying on Al-Husary audio, qualify the exact recording and its tariq with a Tajweed teacher; the current API metadata alone is insufficient.
- Qaf text citations can help prepare the teacher’s prompt script; they do not replace teacher review or the recording’s own permissions.
- Source/commission separate mode-matched recordings for isolated letters and alternation; verse audio does not provide them automatically.
- Teacher approval cannot be inferred from public availability, reciter reputation, or source metadata.
