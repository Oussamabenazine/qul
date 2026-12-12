# Sourcing QUL’s Male Hafs Model Audio

**Research Date:** 2026-12-12  
**Depth:** Quick  
**Sources Consulted:** 22

## Executive Summary

The strongest free/open candidate is a same-reciter Aaqib Azeez collection on Internet Archive: 92 surah MP3s are listed as CC0 and 21 more as CC BY-SA 4.0, covering 113 of 114 surahs in total; Al-Qasas (28) is missing. The Al-Kafirun file page describes that sample as Hafs ‘an ‘Asim. This could support a consistent voice for topic-specific Quranic words and verses if QUL clips the exact prompts and a qualified teacher reviews them. It is not a ready-made Tajweed practice set, and it contains no isolated letter sounds. [[14]](https://commons.wikimedia.org/w/index.php?curid=141781261) [[20]](https://archive.org/details/quran-murattal-aaqib-azeez-cc0) [[21]](https://archive.org/details/quran-murattal-aaqib-azeez-by-sa)

Quran.com’s chapter-reciter catalog separately lists Mahmoud Khalil Al-Husary in Murattal and Muallim styles with qirat Hafs; Qaf’s printed biography says he recorded Hafs ‘an ‘Asim and *al-Mushaf al-Mu’allim*. This supports him as a historical reciter candidate, but the inspected sources do not clear his recordings for QUL reuse. Quran Foundation’s audio API supports word, ayah, and chapter audio plus timestamps, subject to access and use terms. [[1]](https://api.quran.com/api/v4/resources/chapter_reciters?language=en) [[2]](https://api-docs.quran.com/docs/sdk/javascript/audio/) [[3]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/audio-reciter-timestamp/) [[11]](https://qaf.ai/ar/passages/3e5795d3-b05c-554e-8653-97a0487f020b)

I searched Openverse and Wikimedia Commons for Arabic-letter pronunciation, Tajweed practice audio, and Qaf/Kaf contrasts. I found a public-domain Arabic alphabet recital, but it names letters rather than modeling Tajweed articulation. The practical path is to build Letter, Alternate, and Word prompts from Quranic words/phrases in the Aaqib collection, slow the same approved clip for Slow mode, and use a full ayah for Qur’anic mode. This works only if Letter mode may use a target letter within a word rather than an isolated phoneme. [[17]](https://api.openverse.org/v1/audio/) [[18]](https://commons.wikimedia.org/w/index.php?curid=10503117) [[19]](https://commons.wikimedia.org/w/api.php)

I did **not** verify a license for Al-Husary’s recordings or a single source covering all five QUL modes. Quran.com’s terms describe service content as for personal, non-commercial use; Quran Foundation’s developer guidance requires source attribution and says additional resource licensing terms still apply. The EveryAyah directory exposes Al-Husary verse files, but its directory listing does not state a reuse license. Qaf can help locate printed Tajweed sources and prompt text—including the example «نوحيها»—but its passage search did not provide audio files or recording permissions. Public availability is not permission to reuse. [[4]](https://quran.com/terms-and-conditions) [[5]](https://api-docs.quran.com/docs/connected-apps/) [[6]](https://everyayah.com/data/Husary_128kbps/) [[12]](https://qaf.ai/ar/passages/e5d9d4f9-f098-521e-9625-42ae277f0d49) [[13]](https://qaf.ai/passages/b46c0632-9257-5081-9760-445cd3db50f2)

**Recommendation:** Evaluate the Aaqib Azeez collection as one free/open voice source for Quran-based prompts across the five modes. Before any clip enters QUL, verify the selected file’s license, exact prompt and clip boundaries, riwayah/tariq, and teacher approval. For CC BY-SA files, include attribution and distribute adapted clips under the same or a compatible license. The file metadata does not establish Aaqib’s Tajweed-teacher credentials or independently verify the full rights chain. [[21]](https://archive.org/details/quran-murattal-aaqib-azeez-by-sa) [[22]](https://creativecommons.org/licenses/by-sa/4.0/)

The Aaqib collection is not a set of pre-segmented lesson clips. It could become a single-voice source for all modes if a qualified reviewer approves Quranic word/phrase prompts for Letter, Alternate, and Word, and the team cuts exact clips from the corresponding surahs. Slow can reuse the same approved clip at reduced speed; Qur’anic mode can play a full ayah. If Letter mode must contain an isolated letter sound, this collection cannot meet that part. The public-domain Arabic alphabet recording covers letter names, not makharij practice. A separate Commons “Quran recitation training” item is marked CC BY-SA 4.0, but its metadata does not verify the named performer’s rights or Hafs route. [[14]](https://commons.wikimedia.org/w/index.php?curid=141781261) [[16]](https://commons.wikimedia.org/w/index.php?curid=94467636) [[18]](https://commons.wikimedia.org/w/index.php?curid=10503117) [[20]](https://archive.org/details/quran-murattal-aaqib-azeez-cc0) [[21]](https://archive.org/details/quran-murattal-aaqib-azeez-by-sa)

## Background

QUL declares its curriculum as Hafs ‘an ‘Asim. Some Al-Mudud lesson claims specify Hafs via Ṭarīq al-Shāṭibiyyah, but the app has not documented one complete tariq for every chapter or an audio narrator/source. The project’s local MP3 collection includes a file whose metadata names Al-Husary and VerseByVerseQuran.com, but that file is not connected to a curriculum topic and the repository does not record its license, tariq, or teacher review.

The requested experience needs more than one general recitation: for each topic and each mode—Letter, Slow, Alternate, Word, and Qur’anic—the learner should hear the exact prompt in a male model voice, then record the same prompt. QF’s API distinguishes single-word, ayah, and chapter audio, which is useful for Quranic examples, but it does not establish a QUL topic-to-audio mapping or provide a verified isolated-letter and alternate clip for every rule. The API also requires server-side Content API credentials; they must not be put in browser code. [[2]](https://api-docs.quran.com/docs/sdk/javascript/audio/) [[7]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/recitations/) [[8]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/list-ayah-recitation/)

## Key Findings

### 1. A Hafs-tagged Al-Husary candidate exists, but the route is incomplete

Quran.com’s chapter-reciter API lists Al-Husary as a Hafs reciter in Murattal and Muallim styles. The public response does not contain a tariq field, and it does not itself establish a license or qualified Tajweed review. The separate ayah-by-ayah recitation catalog documents reciter name and style, but not the qirat/tariq fields visible in the chapter-reciter response. Therefore, QUL should record the specific source’s qirat and tariq separately rather than infer the complete route from “Hafs.” [[1]](https://api.quran.com/api/v4/resources/chapter_reciters?language=en) [[7]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/recitations/) [[9]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/chapter-reciters/)

Qaf’s printed biography says Al-Husary recorded the Hafs ‘an ‘Asim recitation and *al-Mushaf al-Mu’allim*. This is useful historical confirmation for a reciter candidate, but it is not a current audio catalog, a tariq record for a selected clip, or a license. [[11]](https://qaf.ai/ar/passages/3e5795d3-b05c-554e-8653-97a0487f020b)

### 2. Quran Foundation audio can cover some prompt types, not all five by itself

The SDK documents a single-word audio URL from the Verses API, ayah playback with optional timing, and continuous chapter playback. The timing endpoint can scope to a verse or word range. These features make QF a plausible route for Quranic-mode audio and some sourced word examples; they do not show that every prompt has audio, that every word uses the same reciter, or that any clip is mapped to a Tajweed rule. Letter and alternation prompts need their own verified audio. [[2]](https://api-docs.quran.com/docs/sdk/javascript/audio/) [[3]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/audio-reciter-timestamp/) [[8]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/list-ayah-recitation/)

Qaf search can source written prompts for the lesson team. Its indexed works include the articulation-point lines for qaf/kaf and throat letters, and a separate passage that names «قال», «يقول», «قيل», and «نوحيها» for the madd letters. These citations can guide a qualified teacher’s recording script, but Qaf does not replace audio sourcing or expert review. [[12]](https://qaf.ai/ar/passages/e5d9d4f9-f098-521e-9625-42ae277f0d49) [[13]](https://qaf.ai/passages/b46c0632-9257-5081-9760-445cd3db50f2)

### 3. Local reuse rights remain unresolved

Quran.com’s published terms limit service content to personal, non-commercial use; they do not clearly authorize QUL to crop and redistribute recitations in locally hosted app assets. Quran Foundation’s Connected Apps guidance calls for approved endpoints, clear reciter attribution, and compliance with resource-specific licensing. Its content-sharing program includes source, rights, licensing, and distribution review. These sources point to permission review, not an automatic reuse license. EveryAyah’s directory shows verse-by-verse Al-Husary files but does not state reuse terms on the inspected pages. [[4]](https://quran.com/terms-and-conditions) [[5]](https://api-docs.quran.com/docs/connected-apps/) [[6]](https://everyayah.com/data/) [[10]](https://everyayah.com/data/Husary_128kbps/)

### 4. A mostly complete, single-reciter Qur’an collection exists

The Internet Archive has two Murattal collections by Aaqib Azeez: the CC0 item contains 92 numbered surah MP3s, while the CC BY-SA 4.0 item contains 21 more. Together the file lists cover 113 surahs, with Al-Qasas absent. The CC0 record’s text claims only Al-Qasas is missing, but its own file list omits 22 chapters; the separate CC BY-SA item supplies the other 21. Verify each file’s license rather than relying on the combined collection description. [[20]](https://archive.org/details/quran-murattal-aaqib-azeez-cc0) [[21]](https://archive.org/details/quran-murattal-aaqib-azeez-by-sa)

The individual Commons Al-Kafirun Murattal file is described as Hafs ‘an ‘Asim, by Aaqib Azeez, and marked CC0. It is a useful sample, but it does not establish a tariq or teacher review for every surah. [[14]](https://commons.wikimedia.org/w/index.php?curid=141781261)

The separate Qari Belayet training item is marked CC BY-SA 4.0, but its metadata names a different uploader as the artist and does not specify Hafs or the exact text. Because the performer-rights chain is unclear, it is not a reliable QUL source without further confirmation. [[16]](https://commons.wikimedia.org/w/index.php?curid=94467636)

### 5. The collection can cover all modes only with Quran-based prompts

The surah recordings are not word-level clips or a teacher-reviewed Tajweed dataset. A teacher could select Quranic words/phrases for Letter, Alternate, and Word practice, and map their exact timestamps in the same reciter’s audio; Slow can reuse the same clip and Qur’anic mode can use the complete ayah. This could keep one voice across modes, but it cannot produce an isolated letter sound. Whether Quran-based prompts satisfy QUL’s Letter mode needs user confirmation. [[20]](https://archive.org/details/quran-murattal-aaqib-azeez-cc0) [[21]](https://archive.org/details/quran-murattal-aaqib-azeez-by-sa)

## Analysis and Recommendation

For the complete five-mode experience, evaluate one reciter’s Quranic library as a source for all prompts, subject to the prompt format and review:

1. **Letter, Alternate, and Word modes:** Select Quran-based words/phrases with the target letter or contrast, then extract exact matching clips from the same reciter’s source file. If the product requires isolated phonemes, this collection is insufficient.
2. **Slow mode:** Reuse the same teacher-approved clip at a slower playback rate.
3. **Qur’anic mode:** Play the teacher-approved full ayah from the same reciter’s surah recording.
4. **Licensing:** Check each source file. CC0 clips can be adapted under CC0. For CC BY-SA 4.0 clips, attribute the source, indicate edits, and share adapted clips under the same or a compatible license. [[20]](https://archive.org/details/quran-murattal-aaqib-azeez-cc0) [[21]](https://archive.org/details/quran-murattal-aaqib-azeez-by-sa) [[22]](https://creativecommons.org/licenses/by-sa/4.0/)

For every clip, keep the exact Arabic prompt, mode, topic, reciter, qirat, tariq if known, source URL, rights/license scope, required attribution, review status, reviewer, and local audio path. A missing item must remain clearly unavailable rather than borrowing another topic’s clip. This is consistent with QUL’s current curriculum rule that audio only appears when it is reviewed for the selected prompt.

## Limitations

The web-search service returned payment errors and a direct general-search request returned a bot challenge. I checked provider documentation, a live public Quran.com reciter response, Qaf’s indexed printed passages, Internet Archive metadata, Wikimedia Commons metadata, and Openverse’s audio catalog directly. The Qaf API returns text passages, not recitation audio or license records. Internet Archive describes the Aaqib files as CC0 or CC BY-SA, sourced from Wikimedia Commons; the reciter’s credentials and the uploader’s full rights chain were not independently verified. CC BY-SA clips require attribution and share-alike handling. This is not a legal opinion. QUL needs a qualified Tajweed teacher to select prompts, confirm recitation route, and review each clip before app use.

## Sources

1. [Quran.com chapter-reciter catalog response](https://api.quran.com/api/v4/resources/chapter_reciters?language=en) — Retrieved 2026-12-12, Tier 3  
2. [Quran Foundation JavaScript Audio API](https://api-docs.quran.com/docs/sdk/javascript/audio/) — Publication date not stated, Tier 3  
3. [Quran Foundation recitation timestamps](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/audio-reciter-timestamp/) — Publication date not stated, Tier 3  
4. [Quran.com Terms and Conditions](https://quran.com/terms-and-conditions) — Publication date not stated, Tier 3  
5. [Quran Foundation Connected Apps requirements](https://api-docs.quran.com/docs/connected-apps/) — Published 2026-10-28, Tier 3  
6. [EveryAyah reciter directory](https://everyayah.com/data/) — Directory dates include 2023, Tier 3  
7. [Quran Foundation ayah-by-ayah recitation catalog](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/recitations/) — Publication date not stated, Tier 3  
8. [Quran Foundation ayah-recitation endpoint](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/list-ayah-recitation/) — Publication date not stated, Tier 3  
9. [Quran Foundation chapter-reciter catalog documentation](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/chapter-reciters/) — Publication date not stated, Tier 3  
10. [EveryAyah Husary verse-file directory](https://everyayah.com/data/Husary_128kbps/) — Directory dates include 2023, Tier 3
11. [Qaf passage on Al-Husary’s recordings](https://qaf.ai/ar/passages/3e5795d3-b05c-554e-8653-97a0487f020b) — Printed source: *Imta' al-Fudala'*, vol. 2, pp. 368–370; retrieved 2026-12-12, Tier 3
12. [Qaf passage on articulation points and letters](https://qaf.ai/ar/passages/e5d9d4f9-f098-521e-9625-42ae277f0d49) — Printed source: *Majmu'a Muhimma fi al-Tajwid wa al-Qira'at*, vol. 1, pp. 197–198; retrieved 2026-12-12, Tier 3
13. [Qaf passage on Al-Jawf and «نوحيها»](https://qaf.ai/passages/b46c0632-9257-5081-9760-445cd3db50f2) — Printed source: *Safahat fi Ulum al-Qira'at*, vol. 1, pp. 209–210; retrieved 2026-12-12, Tier 3
14. [Al-Kafirun Murattal recitation by Aaqib Azeez](https://commons.wikimedia.org/w/index.php?curid=141781261) — Wikimedia Commons metadata: CC0, Hafs ‘an ‘Asim; recorded 2023-12-05, Tier 3
15. [Aaqib Azeez Qur’an recitation category](https://commons.wikimedia.org/wiki/Category:Recitations_of_the_Qur%27an_by_Aaqib_Azeez) — Category listing retrieved 2026-12-12, Tier 3
16. [Qari Belayet training recording](https://commons.wikimedia.org/w/index.php?curid=94467636) — Wikimedia Commons metadata: CC BY-SA 4.0; recorded 2020-09-27, Tier 3
17. [Openverse audio catalog search log](https://api.openverse.org/v1/audio/) — Targeted search results retrieved 2026-12-12, Tier 3
18. [Public-domain Egyptian Arabic alphabet recital](https://commons.wikimedia.org/w/index.php?curid=10503117) — Wikimedia Commons metadata, recorded 2009-09-28, Tier 3
19. [Wikimedia Commons Tajweed audio search log](https://commons.wikimedia.org/w/api.php) — Targeted audio-search results retrieved 2026-12-12, Tier 3
20. [Aaqib Azeez Murattal Quran collection, CC0](https://archive.org/details/quran-murattal-aaqib-azeez-cc0) — Internet Archive item and metadata retrieved 2026-12-12, Tier 3
21. [Aaqib Azeez Murattal Quran collection, CC BY-SA 4.0](https://archive.org/details/quran-murattal-aaqib-azeez-by-sa) — Internet Archive item and metadata retrieved 2026-12-12, Tier 3
22. [Creative Commons BY-SA 4.0 deed](https://creativecommons.org/licenses/by-sa/4.0/) — License terms, retrieved 2026-12-12, Tier 3
