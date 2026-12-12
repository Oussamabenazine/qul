---
name: Quran Foundation JavaScript Audio API
url: https://api-docs.quran.com/docs/sdk/javascript/audio/
retrieved: 2026-12-12
---

# Quran Foundation JavaScript Audio API

Source URL: https://api-docs.quran.com/docs/sdk/javascript/audio/
Retrieved: 2026-12-12

## Relevant extracted page text

CLIENT_ID ! , clientSecret : process . env . QF_CLIENT_SECRET ! , // New Backend/server apps hold granular Content scopes. Remove this line // for credentials that hold `content`. contentScopeMode : "granular" , } ) ; 
 Choose the Right Audio Source ​ 
 Use case 
 Fetch from 
 Returned shape 
 Notes 
 Single-word pronunciation 
 word.audioUrl 
 from the Verses API 
 Relative 
 wbw/... 
 asset path 
 Use 
 http:// 
 / 
 https:// 
 URLs as-is, prepend 
 https: 
 for protocol-relative 
 //... 
 URLs, and resolve relative paths against 
 https://audio.qurancdn.com/ 
 before playing them in the browser. 
 Chapter playback 
 client.content.v4.audio.chapterRecitation 
 Absolute chapter recitation URL ( 
 audioUrl 
 ) 
 Use this for continuous chapter playback ( 
 http:// 
 / 
 https:// 
 URLs directly, typically on 
 https://download.quranicaudio.com/ 
 , or prepend 
 https: 
 if protocol-relative 
 //... 
 ). 
 Ayah playback with timing 
 client.content.v4.audio.verseRecitation 
 Raw 
 url 
 plus SDK-normalized 
 audioUrl 
 and optional timing metadata 
 Use this for ayah recitations and highlighting. In raw Content API responses ( 
 url 
 ), use 
 http:// 
 / 
 https:// 
 URLs as-is, prepend 
 https: 
 to protocol-relative 
 //... 
 URLs (for example 
 //mirrors.quranicaudio.com/... 
 ), and resolve relative paths against 
 https://verses.quran.foundation/ 
 . This is distinct from 
 word.audioUrl 
 . 
 Find the Correct Audio Resource ID ​ 
 Chapter audio and ayah-by-ayah audio use different resource catalogs. 
 const chapterReciters = await client . content . v4 . resources . chapterReciters . list ( ) ; const ayahRecitations = await client . content . v4 . resources . recitations . list ( ) ; 
 Use an ID from 
 chapterReciters 
 with 
 chapterRecitation 
 , the chapter timestamp endpoint , and the chapter timestamp lookup endpoint . 
 Use an ID from 
 ayahRecitations 
 with 
 verseRecitation 
 . 
 Use the correct ID family 
 A chapter 
 reciterId 
 from the Chapter Reciters endpoint is not interchangeable with an ayah-by-ayah 
 recitationId 
 from the Recitations endpoint . 
 Chapter Recitation Helpers ​ 
 Use chapter recitations when you want one continuous audio file for a Surah. 
 const reciterId = "7" ; // Return every available chapter audio file for this reciter. const allChapterAudio = await client . content . v4 . audio . chapterRecitation . list ( reciterId ) ; // Return

---

kend and need recitation metadata or audio file URLs. 
 Do not use this when: You only have frontend or mobile code with no backend. 
 Backend required: Yes. 
 Allowed runtimes: Node.js, serverless functions, workers. 
 Required credentials: 
 client_id 
 , 
 client_secret 
 , Content API access. 
 Minimal import: 
 @quranjs/api/server 
 . 
 Create a Server Client ​ 
 Use 
 @quranjs/api/server 
 . Content API credentials must stay on your backend. 
 import { createServerClient } from "@quranjs/api/server" ; const client = createServerClient ( { clientId : process . env . QF_CLIENT_ID ! , clientSecret : process . env . QF_CLIENT_SECRET ! , // New Backend/server apps hold granular Content scopes. Remove this line // for credentials that hold `content`. contentScopeMode : "granular" , } ) ; 
 Choose the Right Audio Source ​ 
 Use case 
 Fetch from 
 Returned shape 
 Notes 
 Single-word pronunciation 
 word.audioUrl 
 from the Verses API 
 Relative 
 wbw/... 
 asset path 
 Use 
 http:// 
 / 
 https:// 
 URLs as-is, prepend 
 https: 
 for protocol-relative 
 //... 
 URLs, and resolve relative paths against 
 https://audio.qurancdn.com/ 
 before playing them in the browser. 
 Chapter playback 
 client.content.v4.audio.chapterRecitation 
 Absolute chapter recitation URL ( 
 audioUrl 
 ) 
 Use this for continuous chapter playback ( 
 http:// 
 / 
 https:// 
 URLs directly, typically on 
 https://download.quranicaudio.com/ 
 , or prepend 
 https: 
 if protocol-relative 
 //... 
 ). 
 Ayah playback with timing 
 client.content.v4.audio.verseRecitation 
 Raw 
 url 
 plus SDK-normalized 
 audioUrl 
 and optional timing metadata 
 Use this for ayah recitations and highlighting. In raw Content API responses ( 
 url 
 ), use 
 http:// 
 / 
 https:// 
 URLs as-is, prepend 
 https: 
 to protocol-relative 
 //... 
 URLs (for example 
 //mirrors.quranicaudio.com/... 
 ), and resolve relative paths against 
 https://verses.quran.foundation/ 
 . This is distinct from 
 word.audioUrl 
 . 
 Find the Correct Audio Resource ID ​ 
 Chapter audio and ayah-by-ayah audio use different resource catalogs. 
 const chapterReciters = await client . content . v4 . resources . chapterReciters . list ( ) ; const ayahRecitations = await client . content . v4 . resources . recitations . list ( ) ; 
 Use an ID from 
 chapterReciters 
 with 
 chapterRecitation 
 , the chapter timestamp endpoint , and the chapter times

---

rver apps hold granular Content scopes. Remove this line // for credentials that hold `content`. contentScopeMode : "granular" , } ) ; 
 Choose the Right Audio Source ​ 
 Use case 
 Fetch from 
 Returned shape 
 Notes 
 Single-word pronunciation 
 word.audioUrl 
 from the Verses API 
 Relative 
 wbw/... 
 asset path 
 Use 
 http:// 
 / 
 https:// 
 URLs as-is, prepend 
 https: 
 for protocol-relative 
 //... 
 URLs, and resolve relative paths against 
 https://audio.qurancdn.com/ 
 before playing them in the browser. 
 Chapter playback 
 client.content.v4.audio.chapterRecitation 
 Absolute chapter recitation URL ( 
 audioUrl 
 ) 
 Use this for continuous chapter playback ( 
 http:// 
 / 
 https:// 
 URLs directly, typically on 
 https://download.quranicaudio.com/ 
 , or prepend 
 https: 
 if protocol-relative 
 //... 
 ). 
 Ayah playback with timing 
 client.content.v4.audio.verseRecitation 
 Raw 
 url 
 plus SDK-normalized 
 audioUrl 
 and optional timing metadata 
 Use this for ayah recitations and highlighting. In raw Content API responses ( 
 url 
 ), use 
 http:// 
 / 
 https:// 
 URLs as-is, prepend 
 https: 
 to protocol-relative 
 //... 
 URLs (for example 
 //mirrors.quranicaudio.com/... 
 ), and resolve relative paths against 
 https://verses.quran.foundation/ 
 . This is distinct from 
 word.audioUrl 
 . 
 Find the Correct Audio Resource ID ​ 
 Chapter audio and ayah-by-ayah audio use different resource catalogs. 
 const chapterReciters = await client . content . v4 . resources . chapterReciters . list ( ) ; const ayahRecitations = await client . content . v4 . resources . recitations . list ( ) ; 
 Use an ID from 
 chapterReciters 
 with 
 chapterRecitation 
 , the chapter timestamp endpoint , and the chapter timestamp lookup endpoint . 
 Use an ID from 
 ayahRecitations 
 with 
 verseRecitation 
 . 
 Use the correct ID family 
 A chapter 
 reciterId 
 from the Chapter Reciters endpoint is not interchangeable with an ayah-by-ayah 
 recitationId 
 from the Recitations endpoint . 
 Chapter Recitation Helpers ​ 
 Use chapter recitations when you want one continuous audio file for a Surah. 
 const reciterId = "7" ; // Return every available chapter audio file for this reciter. const allChapterAudio = await client . content . v4 . audio . chapterRecitation . list ( reciterId ) ; // Return the chapter 1 audio file for this reciter. const oneChapterAudio = await client . c
