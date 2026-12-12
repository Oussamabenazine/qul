---
name: Quran Foundation word and ayah timestamps
url: https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/audio-reciter-timestamp/
retrieved: 2026-12-12
---

# Quran Foundation word and ayah timestamps

Source URL: https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/audio-reciter-timestamp/
Retrieved: 2026-12-12

## Relevant extracted page text

Get timestamp range | Quran Foundation Documentation Portal 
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
 Chapters API 
 Verses API

---

tamp range 
 Get timestamp range ​ 
 Find the timestamp range for a reciter's audio. Provide a 
 chapter_number 
 to get the full chapter range, or a 
 verse_key 
 / 
 verse_id 
 to scope to a verse. Use 
 word 
 or ( 
 word_from 
 , 
 word_to 
 ) to narrow to word timings. All time values are milliseconds. 
 Path Parameters reciter_id integer required 
 Chapter-reciter ID from /resources/chapter_reciters . Do not use ayah-by-ayah recitation IDs from /resources/recitations here. 
 Query Parameters chapter_number integer 
 Possible values: 
 >= 1 
 and 
 <= 114 
 Chapter number (1 - 114). Required unless you provide 
 verse_key 
 or 
 verse_id 
 . 
 verse_key string 
 Verse key (e.g., 2:255). If provided, returns the verse timing range. 
 verse_id integer 
 Verse id. If provided, returns the verse timing range. 
 word integer 
 Possible values: 
 >= 1 
 1-based word index within the verse. Only applies when a verse is selected. 
 word_from integer 
 Possible values: 
 >= 1 
 1-based start word index within the verse. Use with 
 word_to 
 . 
 word_to integer 
 Possible values: 
 >= 1 
 1-based end word index within the verse. Use with 
 word_from 
 . 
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
 application/json Schema Example (from schema) default_success ayah_timestamp_range Schema result object timestamp_from int32 
 Start offset in milliseconds from the beginning of the file. 
 timestamp_to int32 
 End offset in milliseconds from the beginning of the file. 
 { "result" : { "timestamp_from" : 0 , "timestamp_to" : 0 } } 
 Successful response 
 { "result" : { "timestamp_from" : 0 , "timestamp_to" : 6493 } } 
 Timestamp range for one ayah 
 { "result" : { "timestamp_from" : 0 , "timestamp_to" : 6493 } } 
 Will be returned when the request is invalid e.g. request is missing required headers or with invalid query parameters. 
 application/json Schema Example (from schema) Example Schema message string type string 
 Possible values: [ 
 gateway_timeout 
 , 
 service_unavailable 
 , 
 bad_gateway 
 , 
 internal_server_error 
 , 
 unprocessable_entity 
 , 
 not_found 
 , 
 forbidden 
 , 
 unauthorized 
 , 
 invalid_request 
 , 
 invalid_token 
 , 
 insufficient_scope 
 , 
 service_error 
 , 
 invalid_path 
 , 
 rate_limit_exceeded 
 ] 
 success boolean 
 { "message" : "string" , "type" : "gateway_timeout" , "success" : true } 
 {
