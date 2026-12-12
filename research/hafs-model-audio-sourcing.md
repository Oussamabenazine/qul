# Sourcing QUL’s Male Hafs Model Audio

**Research Date:** 2026-12-12  
**Depth:** Quick  
**Sources Consulted:** 19

## Executive Summary

The strongest openly licensed audio candidate found is a Wikimedia Commons Al-Kafirun Murattal recording described as Hafs ‘an ‘Asim by Aaqib Azeez and marked CC0 by its uploader. It may be useful for Quranic listening, but it is one Quranic recording—not a teacher-reviewed set for all five QUL modes. The file page does not document a tariq or independently verify the uploader’s rights to the performer’s recording. [[14]](https://commons.wikimedia.org/w/index.php?curid=141781261)

Quran.com’s chapter-reciter catalog separately lists Mahmoud Khalil Al-Husary in Murattal and Muallim styles with qirat Hafs; Qaf’s printed biography says he recorded Hafs ‘an ‘Asim and *al-Mushaf al-Mu’allim*. This supports him as a historical reciter candidate, but the inspected sources do not clear his recordings for QUL reuse. Quran Foundation’s audio API supports word, ayah, and chapter audio plus timestamps, subject to access and use terms. [[1]](https://api.quran.com/api/v4/resources/chapter_reciters?language=en) [[2]](https://api-docs.quran.com/docs/sdk/javascript/audio/) [[3]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/audio-reciter-timestamp/) [[11]](https://qaf.ai/ar/passages/3e5795d3-b05c-554e-8653-97a0487f020b)

I searched Openverse and Wikimedia Commons for Arabic-letter pronunciation, Tajweed practice audio, and Qaf/Kaf contrasts. I found a public-domain Arabic alphabet recital and Quranic audio, but no relevant full set for all five modes. The alphabet recital names letters; it is not a Tajweed recitation or teacher-reviewed makhraj lesson. [[17]](https://api.openverse.org/v1/audio/) [[18]](https://commons.wikimedia.org/w/index.php?curid=10503117) [[19]](https://commons.wikimedia.org/w/api.php)

I did **not** verify a license for Al-Husary’s recordings or a single source covering all five QUL modes. Quran.com’s terms describe service content as for personal, non-commercial use; Quran Foundation’s developer guidance requires source attribution and says additional resource licensing terms still apply. The EveryAyah directory exposes Al-Husary verse files, but its directory listing does not state a reuse license. Qaf can help locate printed Tajweed sources and prompt text—including the example «نوحيها»—but its passage search did not provide audio files or recording permissions. Public availability is not permission to reuse. [[4]](https://quran.com/terms-and-conditions) [[5]](https://api-docs.quran.com/docs/connected-apps/) [[6]](https://everyayah.com/data/Husary_128kbps/) [[12]](https://qaf.ai/ar/passages/e5d9d4f9-f098-521e-9625-42ae277f0d49) [[13]](https://qaf.ai/passages/b46c0632-9257-5081-9760-445cd3db50f2)

**Recommendation:** Keep searching for a single qualified male reciter/teacher who can supply every topic and mode under documented reuse rights. The open catalogs checked so far only provide partial Qur’anic or alphabet audio. Do not treat an Al-Husary listing or the CC0 declaration as proof of teacher review or complete coverage.

The project’s preferred path remains one qualified male reciter/teacher who can cover all five modes. Aaqib Azeez’s CC0 Commons recording is only a Quranic-mode candidate; it does not show that he is available to make custom clips or that he is a qualified Tajweed teacher. A public-domain Arabic alphabet recording covers letter names, not makharij practice. A separate Commons “Quran recitation training” item is marked CC BY-SA 4.0, but its metadata does not verify the named performer’s rights or Hafs route, so I do not recommend it for QUL at this stage. [[14]](https://commons.wikimedia.org/w/index.php?curid=141781261) [[16]](https://commons.wikimedia.org/w/index.php?curid=94467636) [[18]](https://commons.wikimedia.org/w/index.php?curid=10503117)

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

### 4. An openly licensed Qur’anic sample exists, but it is incomplete

Wikimedia Commons describes its Al-Kafirun Murattal file as recited by Aaqib Azeez in Hafs ‘an ‘Asim and marks it CC0. Its file page credits the upload as the Commons user Atcovi’s own work. The Commons category lists a broader Aaqib Azeez recitation collection, but QUL must check each file’s license and source metadata individually. The CC0 listing is a promising rights signal for this recording; it does not establish a teacher qualification, a tariq, or five-mode prompt coverage. [[14]](https://commons.wikimedia.org/w/index.php?curid=141781261) [[15]](https://commons.wikimedia.org/wiki/Category:Recitations_of_the_Qur%27an_by_Aaqib_Azeez)

The separate Qari Belayet training item is marked CC BY-SA 4.0, but its metadata names a different uploader as the artist and does not specify Hafs or the exact text. Because the performer-rights chain is unclear, it is not a reliable QUL source without further confirmation. [[16]](https://commons.wikimedia.org/w/index.php?curid=94467636)

### 5. No one-source, all-mode audio set was found

Openverse and Commons searches for isolated Arabic-letter pronunciation, Tajweed audio, and Qaf/Kaf audio did not find a matching source library. Commons has one public-domain Egyptian Arabic alphabet recital, but it is not a Tajweed lesson or a Quranic recitation. The catalogs support partial Quranic and alphabet examples, not one qualified male voice across Letter, Slow, Alternate, Word, and Qur’anic practice. [[17]](https://api.openverse.org/v1/audio/) [[18]](https://commons.wikimedia.org/w/index.php?curid=10503117) [[19]](https://commons.wikimedia.org/w/api.php)

## Analysis and Recommendation

For the complete five-mode experience, use one qualified male teacher-reciter with documented rights and topic-specific review. The public recordings below are candidates for partial coverage only:

1. **Qur’anic mode:** Review the CC0 Aaqib Azeez files as a candidate source for verse examples. Have a qualified teacher verify the exact audio, qirat/tariq, prompt mapping, and pronunciation before linking it. If QF audio is considered instead, confirm API access, attribution, storage/caching rules, and permission to edit or host clips; its SDK requires backend-held Content API credentials. [[2]](https://api-docs.quran.com/docs/sdk/javascript/audio/) [[5]](https://api-docs.quran.com/docs/connected-apps/) [[14]](https://commons.wikimedia.org/w/index.php?curid=141781261)
2. **Letter, Slow, Alternate, and Word modes:** Find or commission topic-matched recordings from the same qualified male reciter/teacher. Existing full-surah files do not supply isolated letters or paired alternate prompts. Slow mode can reuse the same approved clip at reduced playback speed; it does not need a second take unless a teacher prefers a separately recorded slow version.

For every clip, keep the exact Arabic prompt, mode, topic, reciter, qirat, tariq if known, source URL, rights/license scope, required attribution, review status, reviewer, and local audio path. A missing item must remain clearly unavailable rather than borrowing another topic’s clip. This is consistent with QUL’s current curriculum rule that audio only appears when it is reviewed for the selected prompt.

## Limitations

The web-search service returned payment errors and a direct general-search request returned a bot challenge. I checked provider documentation, a live public Quran.com reciter response, Qaf’s indexed printed passages, Wikimedia Commons metadata, and Openverse’s audio catalog directly. One Commons metadata request was rate-limited (HTTP 429), so that item was not evaluated. The Qaf API returns text passages, not recitation audio or license records. The Commons CC0 item is a promising declared license, but the uploader’s rights to the reciter’s performance and the performer’s teaching credentials were not independently confirmed. This is not a legal opinion. QUL still needs a qualified Tajweed teacher’s review before linking any model clip.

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
