---
name: Quran Foundation ayah-recitation endpoint
url: https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/list-ayah-recitation/
retrieved: 2026-12-12
---

# Quran Foundation ayah-recitation endpoint

Source URL: https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/list-ayah-recitation/
Retrieved: 2026-12-12

## Relevant extracted page text

Get Ayah recitations for specific Ayah | Quran Foundation Documentation Portal 
 Skip to main content Quran Foundation API Docs Updates Connected Apps Quran ID Tutorials FAQ SDKs 
 Overview 
 JavaScript SDK 
 Python SDK 
 APIs 
 API Reference 
 Content APIs 
 Search APIs 
 Analytics APIs 
 User APIs 
 User APIs (Pre-live) 
 OAuth2 APIs 
 API permissions Create your app Search 
 Developer Journey 
 Connected Apps 
 Quran ID 
 AI Agent Prompts 
 User APIs Quickstart 
 Content APIs Quickstart 
 Manual Authentication 
 Token Management 
 First API Call 
 Migration 
 API 
 API Reference 
 Content APIs 
 Audio 
 Get timestamp range 
 Lookup verse by timestamp 
 List QuranicAudio qaris 
 Get QuranicAudio qari 
 List QuranicAudio qari audio files 
 List related QuranicAudio qaris 
 List QuranicAudio sections 
 List QuranicAudio surahs 
 Get QuranicAudio surah 
 Recitations 
 Get list of Audio files of single recitation 
 List of Chapter Reciters 
 Get Ayah recitations for specific Surah 
 Get Ayah recitations for specific Juz 
 Get Ayah recitations for specific Madani Mushaf page 
 Get Ayah recitations for specific Rub el Hizb 
 Get Ayah recitations for specific Hizb 
 Get Ayah recitations for specific Ayah 
 Get Ayah recitations for specific Manzil 
 Get Ayah recitations for specific Ruku 
 List of all chapter audio files of a reciter 
 Get chapter's audio file of a reciter 
 Get Ayah recitations for specific Rub el Hizb (alias: /by_rub_el_hizb) 
 Chapters 
 Hadith 
 Pages 
 Verses 
 Juz 
 Quran 
 Resources 
 Translations 
 Tafsirs 
 Hizb 
 Rub El Hizb 
 Ruku 
 Manzil 
 Footnote 
 Quran Reflect Lessons and Reflections 
 Answers 
 Qiraat 
 User APIs 
 OAuth2 APIs 
 Search APIs 
 Analytics APIs 
 Field Reference 
 OAuth2 Scopes 
 SDKs 
 JS/TS 
 App Shapes 
 Runtime Matrix 
 Auth Matrix 
 SDK Entrypoint Matrix 
 APIs By Runtime 
 Server Quickstart 
 Public Quickstart 
 Full-Stack Quickstart 
 App State 
 User Sync 
 Chapters API 
 Verses API 
 Audio API 
 Resources API 
 Hadith References API 
 Answers API 
 Juzs API 
 Search API 
 QuranReflect Posts 
 Common Errors 
 Migration Cheat Sheet 
 Legacy Migration Guide 
 Python 
 Authentication 
 Content API Helpers 
 Chapters

---

olve relative paths (for example 
 Alafasy/mp3/001001.mp3 
 or 
 AbdulBaset/Mujawwad/mp3/001001.mp3 
 ) against 
 https://verses.quran.foundation/ 
 . Do not append audio paths to 
 /content/api/v4 
 . 
 Path Parameters recitation_id number required 
 Ayah-by-ayah recitation ID from /resources/recitations . Do not use chapter-reciter IDs from /resources/chapter_reciters here. 
 ayah_key string required 
 Ayah key is combination of surah number and ayah number. e.g 1:1 will be first Ayah of first Surah 
 Query Parameters fields string 
 Comma-separated list of extra audio file fields to include. Supported values: chapter_id, verse_number, verse_key, juz_number, hizb_number, rub_el_hizb_number, page_number, ruku_number, manzil_number, format, url, segments, duration, id. 
 page integer 
 Default value: 
 1 
 For paginating within the result 
 per_page integer 
 Possible values: 
 >= 1 
 and 
 <= 50 
 Default value: 
 10 
 records per api call, you can get maximum 50 records. 
 Responses 
 200 
 400 
 401 
 403 
 404 
 422 
 429 
 500 
 502 
 503 
 504 
 Successful response 
 application/json Schema Example (from schema) default_success Schema audio_files object[] required 
 Array [ 
 verse_key string required url string required 
 Relative, protocol-relative, or absolute URL to the verse audio file. Use 
 http:// 
 or 
 https:// 
 URLs as-is, prepend 
 https: 
 to protocol-relative URLs ( 
 //... 
 , for example 
 //mirrors.quranicaudio.com/... 
 ), and resolve relative paths (for example 
 AbdulBaset/Mujawwad/mp3/001001.mp3 
 ) against 
 https://verses.quran.foundation/ 
 . Do not append audio paths to 
 /content/api/v4 
 . 
 ] 
 pagination object required per_page integer 
 Entries per api call 
 current_page integer 
 Current page in paginated result 
 next_page integer nullable 
 Next page in paginated result 
 total_pages integer 
 Total number of pages 
 total_records integer 
 { "audio_files" : [ { "verse_key" : "1:1" , "url" : "https://verses.quran.foundation/AbdulBaset/Mujawwad/mp3/001001.mp3" } ] , "pagination" : { "per_page" : 1 , "current_page" : 1 , "next_page" : 2 , "total_pages" : 7 , "total_records" : 7 } } 
 Successful response 
 { "audio_files" : [ { "verse_key" : "1:1" , "url" : "AbdulBaset/Mujawwad/mp3/001001.mp3" } , { "verse_key" : "1:2" , "url" : "AbdulBaset/Mujawwad/mp3/001002.mp3" } , { "verse_key" : "1:3" , "url" : "AbdulBaset/Mujawwad/mp3/001003.mp3" }
