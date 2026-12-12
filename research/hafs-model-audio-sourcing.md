# Sourcing QUL’s Male Hafs Model Audio

**Research Date:** 2026-12-12  
**Depth:** Quick  
**Sources Consulted:** 10

## Executive Summary

The strongest candidate found for Qur’anic listening is Quran.com’s chapter-reciter catalog. Its live metadata lists Mahmoud Khalil Al-Husary in both Murattal and Muallim styles, and labels both entries with qirat Hafs. The metadata does not identify a tariq. Quran Foundation’s audio documentation describes word, ayah, and continuous chapter audio, plus word/ayah timing, so it could support some Quranic and word-level listening if QUL receives the required access and permissions. [[1]](https://api.quran.com/api/v4/resources/chapter_reciters?language=en) [[2]](https://api-docs.quran.com/docs/sdk/javascript/audio/) [[3]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/audio-reciter-timestamp/)

I did **not** verify a license that lets QUL download, edit into short clips, host, and distribute those recordings. Quran.com’s terms describe service content as for personal, non-commercial use; Quran Foundation’s developer guidance requires source attribution and says additional resource licensing terms still apply. The EveryAyah directory exposes Al-Husary verse files, but its directory listing does not state a reuse license. Public availability is not permission to reuse. [[4]](https://quran.com/terms-and-conditions) [[5]](https://api-docs.quran.com/docs/connected-apps/) [[6]](https://everyayah.com/data/Husary_128kbps/)

**Recommendation:** Treat Al-Husary’s Hafs listing as a promising Qur’anic-audio candidate, not as cleared QUL media. Ask Quran Foundation or the relevant recording rights holder for written permission covering QUL’s exact use. For isolated letters and alternation drills, plan separate topic-matched recordings with a qualified male reciter/teacher; verse audio does not supply those prompts automatically. Keep clips unavailable until their rights, source, tariq, and teacher review are recorded.

## Background

QUL declares its curriculum as Hafs ‘an ‘Asim. Some Al-Mudud lesson claims specify Hafs via Ṭarīq al-Shāṭibiyyah, but the app has not documented one complete tariq for every chapter or an audio narrator/source. The project’s local MP3 collection includes a file whose metadata names Al-Husary and VerseByVerseQuran.com, but that file is not connected to a curriculum topic and the repository does not record its license, tariq, or teacher review.

The requested experience needs more than one general recitation: for each topic and each mode—Letter, Slow, Alternate, Word, and Qur’anic—the learner should hear the exact prompt in a male model voice, then record the same prompt. QF’s API distinguishes single-word, ayah, and chapter audio, which is useful for Quranic examples, but it does not establish a QUL topic-to-audio mapping or provide a verified isolated-letter and alternate clip for every rule. The API also requires server-side Content API credentials; they must not be put in browser code. [[2]](https://api-docs.quran.com/docs/sdk/javascript/audio/) [[7]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/recitations/) [[8]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/list-ayah-recitation/)

## Key Findings

### 1. A Hafs-tagged Al-Husary candidate exists, but the route is incomplete

Quran.com’s chapter-reciter API lists Al-Husary as a Hafs reciter in Murattal and Muallim styles. The public response does not contain a tariq field, and it does not itself establish a license or qualified Tajweed review. The separate ayah-by-ayah recitation catalog documents reciter name and style, but not the qirat/tariq fields visible in the chapter-reciter response. Therefore, QUL should record the specific source’s qirat and tariq separately rather than infer the complete route from “Hafs.” [[1]](https://api.quran.com/api/v4/resources/chapter_reciters?language=en) [[7]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/recitations/) [[9]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/chapter-reciters/)

### 2. Quran Foundation audio can cover some prompt types, not all five by itself

The SDK documents a single-word audio URL from the Verses API, ayah playback with optional timing, and continuous chapter playback. The timing endpoint can scope to a verse or word range. These features make QF a plausible route for Quranic-mode audio and some sourced word examples; they do not show that every prompt has audio, that every word uses the same reciter, or that any clip is mapped to a Tajweed rule. Letter and alternation prompts need their own verified audio. [[2]](https://api-docs.quran.com/docs/sdk/javascript/audio/) [[3]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/audio-reciter-timestamp/) [[8]](https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/list-ayah-recitation/)

### 3. Local reuse rights remain unresolved

Quran.com’s published terms limit service content to personal, non-commercial use; they do not clearly authorize QUL to crop and redistribute recitations in locally hosted app assets. Quran Foundation’s Connected Apps guidance calls for approved endpoints, clear reciter attribution, and compliance with resource-specific licensing. Its content-sharing program includes source, rights, licensing, and distribution review. These sources point to permission review, not an automatic reuse license. EveryAyah’s directory shows verse-by-verse Al-Husary files but does not state reuse terms on the inspected pages. [[4]](https://quran.com/terms-and-conditions) [[5]](https://api-docs.quran.com/docs/connected-apps/) [[6]](https://everyayah.com/data/) [[10]](https://everyayah.com/data/Husary_128kbps/)

## Analysis and Recommendation

Use two content routes if rights and access are confirmed:

1. **Qur’anic mode:** Evaluate Quran Foundation’s approved audio API for a Hafs-tagged reciter such as Al-Husary. Confirm access, attribution, storage/caching rules, and whether QUL may cut or locally retain audio before implementing it. The API documentation says Content API access requires credentials held on the backend. [[2]](https://api-docs.quran.com/docs/sdk/javascript/audio/) [[5]](https://api-docs.quran.com/docs/connected-apps/)
2. **Letter, Slow, Alternate, and non-Qur’anic Word modes:** Obtain recordings from a qualified male Hafs reciter/teacher under written terms that allow app distribution and any necessary editing. Use the same approved prompt for the model playback and the learner’s recording. Slow mode can use the same approved clip at reduced playback speed; it does not need a second take unless a teacher prefers a separately recorded slow version.

For every clip, keep the exact Arabic prompt, mode, topic, reciter, qirat, tariq if known, source URL, rights/license scope, required attribution, review status, reviewer, and local audio path. A missing item must remain clearly unavailable rather than borrowing another topic’s clip. This is consistent with QUL’s current curriculum rule that audio only appears when it is reviewed for the selected prompt.

## Limitations

The web-search service returned payment errors during this research. I therefore checked provider documentation, a live public Quran.com reciter response, and public directory pages directly. The accessible pages did not establish a license for local editing/redistribution. This is not a legal opinion and does not prove that no separate permission exists. QUL still needs written confirmation from the rights holder and a qualified Tajweed teacher’s review before linking any model clip.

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
