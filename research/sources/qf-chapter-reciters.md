---
name: Quran Foundation chapter-reciter catalog
url: https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/chapter-reciters/
retrieved: 2026-12-12
---

# Quran Foundation chapter-reciter catalog

Source URL: https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/chapter-reciters/
Retrieved: 2026-12-12

## Relevant extracted page text

List of Chapter Reciters | Quran Foundation Documentation Portal 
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
 Verses

---

reciter_id 
 . 
 name string required 
 Name of reciter in English 
 beta boolean required 
 true 
 when Quran.com marks the recitation as beta. 
 style object required name string nullable language_name string required qirat object required name string nullable language_name string required translated_name object nullable language_name string required 
 Default value: 
 english 
 name string required 
 Name of the resource in specific language. 
 ] 
 { "reciters" : [ { "id" : 4 , "reciter_id" : 3 , "name" : "Abu Bakr al-Shatri" , "beta" : false , "style" : { "name" : "Murattal" , "language_name" : "english" } , "qirat" : { "name" : "Hafs" , "language_name" : "english" } , "translated_name" : { "name" : "Abu Bakr al-Shatri" , "language_name" : "english" } } ] } 
 Successful response 
 { "reciters" : [ { "id" : 4 , "reciter_id" : 3 , "name" : "Abu Bakr al-Shatri" , "beta" : false , "style" : { "name" : "Murattal" , "language_name" : "english" } , "qirat" : { "name" : "Hafs" , "language_name" : "english" } , "translated_name" : { "name" : "Abu Bakr al-Shatri" , "language_name" : "english" } } ] } 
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
 { "message" : "The request is missing required headers or is invalid" , "type" : "invalid_request" , "success" : false } 
 Will be returned when the request is unauthorized. 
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
 { "message" : "string" , "type" : "gateway_timeout" , "success" : t
