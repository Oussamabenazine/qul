---
name: Quran Foundation recitation catalog
url: https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/recitations/
retrieved: 2026-12-12
---

# Quran Foundation recitation catalog

Source URL: https://api-docs.quran.com/docs/content_apis_versioned/4.0.0/recitations/
Retrieved: 2026-12-12

## Relevant extracted page text

tting Started 
 Handling Conflicts 
 Offline-First Patterns 
 Content Sync 
 Getting Started 
 Client Flow 
 Offline Cache Patterns 
 Full Copies and Recovery 
 API 
 Content APIs 
 Audio 
 Recitations 
 Recitations ​ 
 Get list of available ayah-by-ayah recitations. Use these IDs with 
 /quran/recitations/{recitation_id} 
 , 
 /resources/recitations/{recitation_id}/info 
 , 
 /recitations/{recitation_id}/... 
 , and the 
 audio 
 query parameter on verse endpoints. These IDs are not interchangeable with chapter-reciter IDs from 
 /resources/chapter_reciters 
 . 
 Query Parameters language string 
 Default value: 
 en 
 Name of reciters in specific language. Will fallback to English if we don't have names in specific language. 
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
 application/json Schema Example (from schema) default_success murattal_and_mujawwad_reciters Schema recitations object[] required 
 Array [ 
 id integer reciter_name string style string translated_name object name string language_name string 
 ] 
 { "recitations" : [ { "id" : 1 , "reciter_name" : "AbdulBaset AbdulSamad" , "style" : "Mujawwad" , "translated_name" : { "name" : "AbdulBaset AbdulSamad" , "language_name" : "english" } } ] } 
 Successful response 
 { "recitations" : [ { "id" : 1 , "reciter_name" : "AbdulBaset AbdulSamad" , "style" : "Mujawwad" , "translated_name" : { "name" : "AbdulBaset AbdulSamad" , "language_name" : "english" } } ] } 
 Recitation resources with different styles 
 { "recitations" : [ { "id" : 1 , "reciter_name" : "AbdulBaset AbdulSamad" , "style" : "Mujawwad" , "translated_name" : { "name" : "AbdulBaset AbdulSamad" , "language_name" : "english" } } , { "id" : 7 , "reciter_name" : "Mishari Rashid al-Afasy" , "style" : "Murattal" , "translated_name" : { "name" : "Mishari Rashid al-Afasy" , "language_name" : "english" } } ] } 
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

---

pecific language. 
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
 application/json Schema Example (from schema) default_success murattal_and_mujawwad_reciters Schema recitations object[] required 
 Array [ 
 id integer reciter_name string style string translated_name object name string language_name string 
 ] 
 { "recitations" : [ { "id" : 1 , "reciter_name" : "AbdulBaset AbdulSamad" , "style" : "Mujawwad" , "translated_name" : { "name" : "AbdulBaset AbdulSamad" , "language_name" : "english" } } ] } 
 Successful response 
 { "recitations" : [ { "id" : 1 , "reciter_name" : "AbdulBaset AbdulSamad" , "style" : "Mujawwad" , "translated_name" : { "name" : "AbdulBaset AbdulSamad" , "language_name" : "english" } } ] } 
 Recitation resources with different styles 
 { "recitations" : [ { "id" : 1 , "reciter_name" : "AbdulBaset AbdulSamad" , "style" : "Mujawwad" , "translated_name" : { "name" : "AbdulBaset AbdulSamad" , "language_name" : "english" } } , { "id" : 7 , "reciter_name" : "Mishari Rashid al-Afasy" , "style" : "Murattal" , "translated_name" : { "name" : "Mishari Rashid al-Afasy" , "language_name" : "english" } } ] } 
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
 success
