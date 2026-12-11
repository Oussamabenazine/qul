export interface QafCitation {
  bookEn: string;
  bookAr: string;
  authorEn: string;
  authorAr: string;
  refEn: string;
  refAr: string;
  summaryEn: string;
  summaryAr: string;
  url: string;
}

export interface SubRule {
  titleAr: string;
  titleEn: string;
  formulaAr?: string;
  exampleAr: string;
  descAr: string;
  descEn: string;
  /** Local audio file approved by a Tajweed teacher for this prompt. */
  reviewedAudio?: string;
}

export interface TajweedUnit {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  shortAr: string;
  shortEn: string;
  summaryAr: string;
  summaryEn: string;
  keyTerms: { ar: string; en: string }[];
  subRules: SubRule[];
  voiceTipsAr: string[];
  voiceTipsEn: string[];
  citations: QafCitation[];
  has2DContrast?: boolean;
}

export const HAFS_UNITS: TajweedUnit[] = [
  {
    id: "makharij",
    number: "01",
    titleAr: "مَخَارِج الحُرُوف",
    titleEn: "Articulation Points (Makharij)",
    shortAr: "٥ مواضع رئيسية · ١٧ مخرجًا فرعيًّا",
    shortEn: "5 major zones · 17 articulation points",
    summaryAr: "معرفة الموضع الدقيق الذي يخرج منه كل حرفٍ عربي حتى يأخذ كل حرفٍ حقّه ومستحقّه دون اختلاط.",
    summaryEn: "Knowing the exact physical point where each Arabic letter originates so every sound stays distinct and true to Hafs ‘an ‘Asim.",
    keyTerms: [
      { ar: "المَخْرَج", en: "Makhraj" },
      { ar: "الجَوْف", en: "Al-Jawf" },
      { ar: "الحَلْق", en: "Al-Halq" },
      { ar: "اللِّسَان", en: "Al-Lisan" },
      { ar: "الشَّفَتَان", en: "Ash-Shafatan" },
      { ar: "الخَيْشُوم", en: "Al-Khayshum" },
    ],
    subRules: [
      {
        titleAr: "الجَوْف",
        titleEn: "Al-Jawf (Oral & Throat Cavity)",
        formulaAr: "ا · و · ي (حروف المدّ)",
        exampleAr: "نُوحِيهَا",
        descAr: "مخرج مقدّر لحروف المدّ الثلاثة ينتهي بانقطاع الهواء.",
        descEn: "Open vocal space carrying the three long vowels (Alif, Waw, Ya) smoothly on the breath.",
      },
      {
        titleAr: "الحَلْق",
        titleEn: "Al-Halq (The Throat)",
        formulaAr: "ء هـ · ع ح · غ خ",
        exampleAr: "أَنْعَمْتَ",
        descAr: "ثلاثة مخارج: أقصى الحلق (ء هـ)، وسطه (ع ح)، أدناه (غ خ).",
        descEn: "Three throat depths: deepest (ء هـ), middle (ع ح), and upper throat (غ خ).",
      },
      {
        titleAr: "اللِّسَان",
        titleEn: "Al-Lisan (The Tongue)",
        formulaAr: "١٠ مخارج · ١٨ حرفًا",
        exampleAr: "قُلْ أَعُوذُ",
        descAr: "أوسع المخارج؛ يشمل أقصى اللسان ووسطه وحافتيه وطرفه.",
        descEn: "Ten articulation points across the back, middle, edges, and tip of the tongue (18 letters).",
      },
      {
        titleAr: "الشَّفَتَان وَالخَيْشُوم",
        titleEn: "Lips & Nasal Passage",
        formulaAr: "ف ب م و · الغُنَّة",
        exampleAr: "بِسْمِ اللَّهِ",
        descAr: "الشفتان للفاء والباء والميم والواو، والخيشوم مخرج صوت الغنّة.",
        descEn: "The lips articulate ف ب م و, while the nasal cavity (Al-Khayshum) carries Ghunnah.",
      },
    ],
    voiceTipsAr: [
      "لاختبار مخرج أي حرف: اسبقه بهمزة وصل وسكّنه (مثل: أَقْ، أَكْ، أَمْ) ولاحظ أين ينقطع الصوت.",
      "أرخِ الفكَّ والكتفين قبل البدء لتسمح للمخارج بالعمل دون تكلّف.",
    ],
    voiceTipsEn: [
      "Test any letter’s exact makhraj by placing a hamza before it with sukun (e.g. aq, ak, am) and feeling where the sound settles.",
      "Keep your jaw relaxed so each articulation point works cleanly without tension.",
    ],
    citations: [
      {
        bookEn: "al-Muqaddima al-Jazariyya",
        bookAr: "المقدمة الجزرية",
        authorEn: "Ibn al-Jazari",
        authorAr: "ابن الجزري",
        refEn: "Vol. 1, pp. 54–58",
        refAr: "ج ١، ص ٥٤–٥٨",
        summaryEn: "Establishes the foundational duty of every reciter to learn the 17 articulation points (Makharij) and characteristics (Sifat) before reciting.",
        summaryAr: "يؤصّل لوجوب معرفة مخارج الحروف السبعة عشر وصفاتها قبل الشروع في التلاوة لينطق القارئ بأفصح اللغات.",
        url: "https://qaf.ai/passages/3ec5dc95-be34-5732-9f29-9aab8407af6e",
      },
      {
        bookEn: "al-Qawl al-Sadid fi Ilm al-Tajwid",
        bookAr: "القول السديد في علم التجويد",
        authorEn: "Ali Allah Abu al-Wafa",
        authorAr: "على الله أبو الوفا",
        refEn: "Vol. 1, p. 153",
        refAr: "ج ١، ص ١٥٣",
        summaryEn: "Maps Ibn al-Jazari’s 17 makharij across Al-Jawf, Al-Halq, Al-Lisan, Ash-Shafatan, and Al-Khayshum.",
        summaryAr: "يفصّل المخارج السبعة عشر المختارة عند ابن الجزري وتوزيعها بين الجوف والحلق واللسان والشفتين والخيشوم.",
        url: "https://qaf.ai/passages/5d292493-8295-5f42-8467-db7621f55da1",
      },
    ],
  },
  {
    id: "sifat",
    number: "02",
    titleAr: "صِفَات الحُرُوف",
    titleEn: "Letter Characteristics (Sifat)",
    shortAr: "الهمس والجهر · الشدة والرخاوة · الاستعلاء",
    shortEn: "Breath, airflow, strength & elevation",
    summaryAr: "الصفات تميّز الحروف التي تشترك في نفس المخرج، وتضبط جريان النفس والصوت وقوة الحرف.",
    summaryEn: "Characteristics distinguish letters that share the same articulation point by shaping breath flow, voice resonance, and tongue posture.",
    keyTerms: [
      { ar: "الهَمْس", en: "Hams" },
      { ar: "الجَهْر", en: "Jahr" },
      { ar: "الشِّدَّة", en: "Shiddah" },
      { ar: "الرَّخَاوَة", en: "Rakhawah" },
      { ar: "الِاسْتِعْلَاء", en: "Isti‘la" },
    ],
    subRules: [
      {
        titleAr: "الهَمْس وَالجَهْر",
        titleEn: "Hams (Whispered Breath) vs. Jahr (Voiced)",
        formulaAr: "فَحَثَّهُ شَخْصٌ سَكَتْ",
        exampleAr: "يَكْتُبُونَ",
        descAr: "الهَمْس جريان النَّفَس عند النطق بالحرف، والجَهْر انحباس النَّفَس ووضوح الصوت.",
        descEn: "Hams releases a gentle breath stream on 10 letters; Jahr holds breath back for full vocal cord vibration.",
      },
      {
        titleAr: "الشِّدَّة وَالتَّوَسُّط وَالرَّخَاوَة",
        titleEn: "Shiddah, Tawassut & Rakhawah (Sound Flow)",
        formulaAr: "أَجِدْ قَطٍ بَكَتْ · لِنْ عُمَرْ",
        exampleAr: "الْحَمْدُ لِلَّهِ",
        descAr: "تحدّد هل ينحبس الصوت تمامًا (شدة)، أو يجري جزئيًا (توسط)، أو يجري كاملًا (رخاوة).",
        descEn: "Controls whether sound stops crisply (Shiddah), flows moderately (Tawassut), or flows continuously (Rakhawah).",
      },
      {
        titleAr: "الِاسْتِعْلَاء وَالِاسْتِفَال",
        titleEn: "Isti‘la (Elevation) vs. Istifal (Lowering)",
        formulaAr: "خُصَّ ضَغْطٍ قِظْ",
        exampleAr: "الصِّرَاطَ الْمُسْتَقِيمَ",
        descAr: "ارتفاع أقصى اللسان يورث التفخيم، وانخفاضه يورث الترقيق.",
        descEn: "Raising the back of the tongue produces heaviness; keeping it relaxed produces lightness.",
      },
    ],
    voiceTipsAr: [
      "لا تبالغ في هَمْس التاء والكاف حتى لا يتحول إلى صفير؛ اجعله نفسًا طبيعيًّا لطيفًا.",
      "أعطِ الحروف الرخوة (مثل س، ش، ف) زمنها الكافي عند السكون دون بترٍ سريع.",
    ],
    voiceTipsEn: [
      "Keep Hams on ت and ك gentle and natural—never forced into a sharp hiss.",
      "Give flowing (Rakhawah) sakin letters like س and ف a calm moment of airflow instead of cutting them abruptly.",
    ],
    citations: [
      {
        bookEn: "al-Wafi fi Sharh al-Shatibiyya",
        bookAr: "الوافي في شرح الشاطبية",
        authorEn: "Abd al-Fattah al-Qadi",
        authorAr: "عبد الفتاح القاضي",
        refEn: "Vol. 1, pp. 391–392",
        refAr: "ج ١، ص ٣٩١–٣٩٢",
        summaryEn: "Explains the opposing letter characteristics: Hams vs. Jahr, Shiddah vs. Rakhawah with Tawassut, and Isti‘la vs. Istifal.",
        summaryAr: "يشرح الصفات المتضادة: الهمس والجهر، الشدة والرخاوة والتوسط، والاستعلاء والإطباق مع صيغ جمع حروفها.",
        url: "https://qaf.ai/passages/55b88be0-931e-582d-a51c-98d02bbf1b42",
      },
    ],
  },
  {
    id: "nun-sakinah",
    number: "03",
    titleAr: "النُّون السَّاكِنَة وَالتَّنْوِين",
    titleEn: "Nun Sakinah & Tanwin",
    shortAr: "الإظهار · الإدغام · الإقلاب · الإخفاء",
    shortEn: "Izhar · Idgham · Iqlab · Ikhfa",
    summaryAr: "أربعة أحكام أساسية تضبط نطق النون الساكنة والتنوين بحسب الحرف الذي يأتي بعدهما في التلاوة.",
    summaryEn: "Four core Hafs ‘an ‘Asim rules governing how a vowelless Nun (نْ) or Tanwin (ـً ـٍ ـٌ) blends or stays clear before the next letter.",
    keyTerms: [
      { ar: "الإِظْهَار الحَلْقِي", en: "Izhar Halqi" },
      { ar: "الإِدْغَام", en: "Idgham" },
      { ar: "الإِقْلَاب", en: "Iqlab" },
      { ar: "الإِخْفَاء الحَقِيقِي", en: "Ikhfa Haqiqi" },
    ],
    subRules: [
      {
        titleAr: "الإِظْهَار الحَلْقِي",
        titleEn: "Izhar Halqi (Clear Pronunciation)",
        formulaAr: "ء هـ ع ح غ خ",
        exampleAr: "مِنْ خَوْفٍ",
        descAr: "إخراج النون الساكنة أو التنوين بوضوحٍ تام من غير غنة زائدة قبل حروف الحلق الستة.",
        descEn: "Pronounce the Nun clearly without extra nasal hold before the 6 throat letters.",
      },
      {
        titleAr: "الإِدْغَام",
        titleEn: "Idgham (Merging)",
        formulaAr: "يَرْمَلُون (بغنة: يَنْمُو · بلا غنة: ل ر)",
        exampleAr: "مَن يَعْمَلْ · مِن رَّبِّهِمْ",
        descAr: "إدخال النون في الحرف التالي: بغنةٍ حركتين مع (ي ن م و) وبغير غنة مع (ل ر).",
        descEn: "Merge Nun into the next letter: with 2-count Ghunnah for ي ن م و, and smoothly without Ghunnah for ل ر.",
      },
      {
        titleAr: "الإِقْلَاب",
        titleEn: "Iqlab (Conversion to Mim)",
        formulaAr: "ب",
        exampleAr: "مِن بَعْدِ",
        descAr: "قلب النون الساكنة أو التنوين ميمًا مخفاةً مع غنة حركتين عند ملاقاة الباء.",
        descEn: "Convert Nun into a soft hidden Mim with 2-count nasal Ghunnah before ب.",
      },
      {
        titleAr: "الإِخْفَاء الحَقِيقِي",
        titleEn: "Ikhfa Haqiqi (Concealment)",
        formulaAr: "باقي الحروف (١٥ حرفًا)",
        exampleAr: "مِن قَبْلُ · أَنتُمْ",
        descAr: "نطق بحالةٍ متوسطة بين الإظهار والإدغام مع غنة حركتين وتفخيم الغنة قبل الحرف المفخّم.",
        descEn: "Hold a 2-count nasal bridge between Izhar and Idgham, preparing the tongue for the upcoming letter.",
      },
    ],
    voiceTipsAr: [
      "في الإخفاء، لا تُلصق طرف اللسان بسقف الفم؛ وجّهه بلطف نحو مخرج الحرف التالي.",
      "فخّم غنة الإخفاء إذا تبعها حرف مفخّم مثل (مِن قَبْلُ)، ورقّقها مع المرقّق مثل (مِن كُلِّ).",
    ],
    voiceTipsEn: [
      "During Ikhfa, hover the tongue gently toward the next letter’s articulation point instead of touching the tip for ن.",
      "Match Ghunnah weight to the following letter: fuller before heavy ق (مِن قَبْلُ), lighter before ك (مِن كُلِّ).",
    ],
    citations: [
      {
        bookEn: "Tuhfat al-Atfal wa al-Ghilman fi Tajwid al-Qur'an",
        bookAr: "تحفة الأطفال والغلمان في تجويد القرآن",
        authorEn: "Sulayman al-Jamzuri",
        authorAr: "سليمان الجمزوري",
        refEn: "Vol. 1, pp. 2–4",
        refAr: "ج ١، ص ٢–٤",
        summaryEn: "The classic poetic manual detailing all four rules of Nun Sakinah and Tanwin: Izhar, Idgham, Iqlab, and Ikhfa.",
        summaryAr: "المتن الأشهر في ضبط أحكام النون الساكنة والتنوين الأربعة: الإظهار الحلقي والإدغام والإقلاب والإخفاء.",
        url: "https://qaf.ai/passages/ca36f72e-a08a-599a-8251-6bab2b783fb5",
      },
    ],
  },
  {
    id: "mim-sakinah",
    number: "04",
    titleAr: "أَحْكَام المِيم السَّاكِنَة",
    titleEn: "Rules of Mim Sakinah",
    shortAr: "الإخفاء الشفوي · إدغام المثلين · الإظهار الشفوي",
    shortEn: "Ikhfa Shafawi · Idgham · Izhar Shafawi",
    summaryAr: "ثلاثة أحكام شفوية سهلة الضبط تحكم الميم الساكنة (مْ) عند ملاقاتها لبقية حروف الهجاء.",
    summaryEn: "Three lip-based rules governing a vowelless Mim (مْ) when followed by any letter in Quranic recitation.",
    keyTerms: [
      { ar: "الإِخْفَاء الشَّفَوِي", en: "Ikhfa Shafawi" },
      { ar: "إِدْغَام المِثْلَيْن", en: "Idgham Mithlayn" },
      { ar: "الإِظْهَار الشَّفَوِي", en: "Izhar Shafawi" },
    ],
    subRules: [
      {
        titleAr: "الإِخْفَاء الشَّفَوِي",
        titleEn: "Ikhfa Shafawi (Labial Concealment)",
        formulaAr: "مْ + ب",
        exampleAr: "تَرْمِيهِم بِحِجَارَةٍ",
        descAr: "إخفاء الميم الساكنة عند الباء مع غنةٍ بمقدار حركتين وتلامسٍ لطيف للشفتين دون كزّ.",
        descEn: "Softly conceal Mim before ب with a 2-count Ghunnah and light lip contact without pressing hard.",
      },
      {
        titleAr: "إِدْغَام المِثْلَيْن الصَّغِير",
        titleEn: "Idgham Mithlayn Saghir (Lip Merging)",
        formulaAr: "مْ + م",
        exampleAr: "لَهُم مَّغْفِرَةٌ",
        descAr: "دمج الميم الساكنة في الميم المتحركة بعدها لتصيرا ميمًا مشددة بغنةٍ كاملة حركتين.",
        descEn: "Merge Mim Sakinah into the next Mim to form one doubled Mim with a full 2-count Ghunnah.",
      },
      {
        titleAr: "الإِظْهَار الشَّفَوِي",
        titleEn: "Izhar Shafawi (Clear Labial)",
        formulaAr: "باقي الحروف (٢٦ حرفًا)",
        exampleAr: "عَلَيْهِمْ وَلَا الضَّالِّينَ",
        descAr: "نطق الميم الساكنة بوضوحٍ من غير غنة زائدة، مع الانتباه الخاص عند الواو والفاء.",
        descEn: "Pronounce Mim clearly without extra nasal hold—taking extra care not to hide it before و and ف.",
      },
    ],
    voiceTipsAr: [
      "انتبه خاصةً للميم الساكنة قبل (و) و(ف) مثل «عَلَيْهِمْ وَلَا»؛ أظهرها بوضوح ولا تُخفِها.",
      "لا تضغط الشفتين بقوة زائدة في الإخفاء الشفوي؛ اجعل التلامس خفيفًا وهادئًا.",
    ],
    voiceTipsEn: [
      "Watch out before و and ف (e.g. عَلَيْهِمْ وَلَا): close the lips clearly for Mim so it does not blur.",
      "Keep lip contact gentle during Ikhfa Shafawi—never clenched.",
    ],
    citations: [
      {
        bookEn: "Fath Rabb al-Bariyya Sharh al-Jazariyya",
        bookAr: "فتح رب البرية شرح المقدمة الجزرية",
        authorEn: "Safwat Mahmud Salim",
        authorAr: "صفوت محمود سالم",
        refEn: "Vol. 1, p. 70",
        refAr: "ج ١، ص ٧٠",
        summaryEn: "Summarizes the three rules of Mim Sakinah (Idgham, Ikhfa Shafawi, and Izhar Shafawi) and how Ghunnah scales with recitation pace.",
        summaryAr: "يلخّص أحكام الميم الساكنة الثلاثة (الإدغام، الإخفاء الشفوي، الإظهار الشفوي) وتناسب زمن الغنة مع سرعة التلاوة.",
        url: "https://qaf.ai/passages/3e2a7b4f-9c75-53f9-a07e-cdc55ab89176",
      },
      {
        bookEn: "al-Rawda al-Nadiyya Sharh Matn al-Jazariyya",
        bookAr: "الروضة الندية شرح متن الجزرية",
        authorEn: "Mahmud Abd al-Mun'im al-Abd",
        authorAr: "محمود عبد المنعم العبد",
        refEn: "Vol. 1, p. 74",
        refAr: "ج ١، ص ٧٤",
        summaryEn: "Highlights Ibn al-Jazari’s warning to keep Mim Sakinah clear before Waw and Fa due to their shared lip articulation.",
        summaryAr: "يبيّن تنبيه ابن الجزري على وجوب إظهار الميم الساكنة عند الواو والفاء لقرب المخرج واتحاده.",
        url: "https://qaf.ai/passages/b559beaf-1893-5e70-99a5-fcd88c3da67b",
      },
    ],
  },
  {
    id: "ghunnah",
    number: "05",
    titleAr: "الغُنَّة وَالمُشَدَّدَتَان",
    titleEn: "Ghunnah & Doubled Nun / Mim",
    shortAr: "صوت رخيم من الخيشوم · حركتان",
    shortEn: "Warm nasal resonance · 2 counts",
    summaryAr: "الغُنَّة صوتٌ لطيف يخرج من الخيشوم لا عمل للسان فيه، وتجب بمقدار حركتين في النون والميم المشددتين.",
    summaryEn: "Ghunnah is a warm nasal resonance emerging from the nasal passage, held for two steady counts on doubled Nun (نّ) and Mim (مّ).",
    keyTerms: [
      { ar: "الغُنَّة", en: "Ghunnah" },
      { ar: "الخَيْشُوم", en: "Al-Khayshum" },
      { ar: "حَرَكَتَان", en: "2 Harakat" },
    ],
    subRules: [
      {
        titleAr: "النُّون المُشَدَّدَة",
        titleEn: "Doubled Nun (نّ)",
        formulaAr: "نّ — مقدار حركتين",
        exampleAr: "إِنَّ · النَّاسِ",
        descAr: "يجب إظهار الغنة فيها أكمل ما تكون بمقدار حركتين وصلًا ووقفًا.",
        descEn: "Hold the nasal resonance smoothly for two full counts whether continuing or stopping.",
      },
      {
        titleAr: "المِيم المُشَدَّدَة",
        titleEn: "Doubled Mim (مّ)",
        formulaAr: "مّ — مقدار حركتين",
        exampleAr: "ثُمَّ · عَمَّ",
        descAr: "تُطبَق الشفتان بلطف ويستمر صوت الغنة من الخيشوم بمقدار حركتين.",
        descEn: "Close the lips gently and let the nasal tone resonate for two balanced counts.",
      },
    ],
    voiceTipsAr: [
      "اختبر خروج الغنة من الخيشوم: إذا أمسكت أنفك بلطف أثناء نطق (إِنَّ) سيتوقف الصوت فورًا.",
      "اجعل زمن الحركتين متوازنًا مع سرعة تلاوتك (التحقيق أو التدوير أو الحدر).",
    ],
    voiceTipsEn: [
      "Verify nasal flow: pinching the nose lightly during إِنَّ should immediately mute the Ghunnah.",
      "Keep the 2-count hold unhurried and proportionate to your overall recitation speed.",
    ],
    citations: [
      {
        bookEn: "al-Wafi fi Kayfiyyat Tartil al-Qur'an al-Karim",
        bookAr: "الوافي في كيفية ترتيل القرآن الكريم",
        authorEn: "Ahmad Mahmud Abd al-Sami' al-Hafyan",
        authorAr: "أحمد محمود عبد السميع الحفيان",
        refEn: "Vol. 1, pp. 37–38",
        refAr: "ج ١، ص ٣٧–٣٨",
        summaryEn: "Defines Ghunnah as a melodious nasal sound from Al-Khayshum obligatory for two counts on doubled Nun and Mim.",
        summaryAr: "يعرّف الغنة بأنها صوت رخيم يخرج من الخيشوم وتجب بمقدار حركتين في النون والميم المشددتين.",
        url: "https://qaf.ai/passages/82a9226b-eea1-57e8-af7b-898bdf477db7",
      },
    ],
  },
  {
    id: "mudud",
    number: "06",
    titleAr: "أَحْكَام المَدّ وَالقَصْر",
    titleEn: "Elongation Rules (Al-Mudud)",
    shortAr: "المدّ الطبيعي · المتصل · المنفصل · العارض · اللازم",
    shortEn: "Natural (2) · Connected (4–5) · Stopping (2/4/6) · Necessary (6)",
    summaryAr: "إطالة الصوت بحرف المدّ (ا و ي) بمقادير دقيقة برواية حفص عن عاصم تمنح التلاوة اتزانًا وجمالًا.",
    summaryEn: "Measured vowel elongation under Hafs ‘an ‘Asim (from 2 to 6 counts) that gives Quranic recitation poise and cadence.",
    keyTerms: [
      { ar: "المَدّ الطَّبِيعِي", en: "Madd Tabi‘i" },
      { ar: "المَدّ المُتَّصِل", en: "Madd Muttasil" },
      { ar: "المَدّ المُنْفَصِل", en: "Madd Munfasil" },
      { ar: "المَدّ العَارِض لِلسُّكُون", en: "Madd ‘Arid" },
      { ar: "المَدّ اللَّازِم", en: "Madd Lazim" },
    ],
    subRules: [
      {
        titleAr: "المَدّ الطَّبِيعِي",
        titleEn: "Madd Tabi‘i (Natural — 2 counts)",
        formulaAr: "حركتان دائمًا",
        exampleAr: "قَالَ · يَقُولُ · قِيلَ",
        descAr: "المدّ الأصلي الذي لا يتوقف على همز أو سكون؛ يُمدّ حركتين لا أقل ولا أكثر.",
        descEn: "Natural vowel length with no following hamza or sukun—always held for exactly 2 counts.",
      },
      {
        titleAr: "المَدّ الوَاجِب المُتَّصِل",
        titleEn: "Madd Muttasil (Connected — 4 or 5 counts)",
        formulaAr: "حرف مدّ + همزة في نفس الكلمة",
        exampleAr: "السَّمَاءِ · جَاءَ",
        descAr: "يُمدّ في رواية حفص من طريق الشاطبية ٤ أو ٥ حركات وجوبًا.",
        descEn: "When a long vowel and hamza occur in the same word; held 4 or 5 counts in Hafs (Shatibiyyah).",
      },
      {
        titleAr: "المَدّ الجَائِز المُنْفَصِل",
        titleEn: "Madd Munfasil (Separated — 4 or 5 counts)",
        formulaAr: "حرف مدّ آخر كلمة + همزة أول التالية",
        exampleAr: "يَا أَيُّهَا · إِنَّا أَعْطَيْنَاكَ",
        descAr: "يُمدّ ٤ أو ٥ حركات عند حفص من طريق الشاطبية مع التزام التساوي في الجلسة.",
        descEn: "Long vowel at the end of a word followed by hamza in the next; held 4 or 5 counts consistently.",
      },
      {
        titleAr: "العَارِض لِلسُّكُون وَاللَّازِم",
        titleEn: "‘Arid (2/4/6) & Lazim (6 counts)",
        formulaAr: "العارض: ٢ / ٤ / ٦ · اللازم: ٦ حركات",
        exampleAr: "الْعَالَمِينَ · وَلَا الضَّالِّينَ",
        descAr: "العارض للسكون عند الوقف يجوز ٢ أو ٤ أو ٦، واللازم يُمدّ ٦ حركات لزومًا.",
        descEn: "Stopping elongation allows 2, 4, or 6 counts consistently; Madd Lazim is always 6 full counts.",
      },
    ],
    voiceTipsAr: [
      "اختر مقدارًا ثابتًا للمدّ العارض للسكون (مثل ٤ حركات) والتزمه في كل الآيات التي تقرأها.",
      "حافظ على صفاء صوت المدّ دون أن يختلط بالخيشوم (الغنة).",
    ],
    voiceTipsEn: [
      "Pick one consistent length for Madd ‘Arid (such as 4 counts) throughout your sitting.",
      "Keep long vowels clear in the mouth cavity without letting them drift into the nose.",
    ],
    citations: [
      {
        bookEn: "Hidayat al-Qari ila Tajwid Kalam al-Bari",
        bookAr: "هداية القاري إلى تجويد كلام الباري",
        authorEn: "Abd al-Fattah al-Marsafi",
        authorAr: "عبد الفتاح المرصفي",
        refEn: "Vol. 1, pp. 281–282",
        refAr: "ج ١، ص ٢٨١–٢٨٢",
        summaryEn: "Details the scholarly consensus on Madd Muttasil and exact elongation lengths across Qira’at including Hafs ‘an ‘Asim.",
        summaryAr: "يفصّل أحكام المد المتصل ومقادير الزيادة على المد الطبيعي في رواية حفص عن عاصم.",
        url: "https://qaf.ai/passages/f54f4a16-87ee-598c-aed5-0626e1283362",
      },
      {
        bookEn: "Zahirat al-Madd fi al-Ada' al-Qur'ani",
        bookAr: "ظاهرة المد في الأداء القرآني",
        authorEn: "Yahya ibn Ali al-Mubaraki",
        authorAr: "يحيى بن علي المباركي",
        refEn: "Vol. 1, pp. 404–405",
        refAr: "ج ١، ص ٤٠٤–٤٠٥",
        summaryEn: "Explains the three permissible lengths (2, 4, and 6 counts) of Madd ‘Arid lil-Sukun when stopping on verses.",
        summaryAr: "يبيّن الأوجه الثلاثة الجائزة في المد العارض للسكون (القصر ٢، التوسط ٤، الإشباع ٦ حركات).",
        url: "https://qaf.ai/passages/a7fe06e4-5013-5f08-a2eb-af6edfbdf9b2",
      },
    ],
  },
  {
    id: "tafkhim",
    number: "07",
    titleAr: "التَّفْخِيم وَالتَّرْقِيق",
    titleEn: "Heaviness & Lightness (Tafkhim & Tarqiq)",
    shortAr: "حروف الاستعلاء · الراء · لام لفظ الجلالة",
    shortEn: "Always-heavy · Variable (Ra’, Lam, Alif) · Always-light",
    summaryAr: "التمييز بين امتلاء الصوت (التفخيم) ونحوله (الترقيق) في حروف الاستعلاء، وحالات الراء ولام لفظ الجلالة والألف.",
    summaryEn: "Balancing full oral resonance (Tafkhim) and light clarity (Tarqiq) across always-heavy letters, variable letters (Ra’, Lam of Allah, Alif), and light letters.",
    keyTerms: [
      { ar: "التَّفْخِيم", en: "Tafkhim" },
      { ar: "التَّرْقِيق", en: "Tarqiq" },
      { ar: "الِاسْتِعْلَاء", en: "Isti‘la" },
      { ar: "لَام لَفْظ الجَلَالَة", en: "Lam of Allah" },
    ],
    subRules: [
      {
        titleAr: "الحُرُوف المُفَخَّمَة دَائِمًا",
        titleEn: "Always Heavy (7 Isti‘la Letters)",
        formulaAr: "خُصَّ ضَغْطٍ قِظْ",
        exampleAr: "قَالَ · الصِّرَاطَ",
        descAr: "سبعة حروف تُفخَّم دائمًا بخمس مراتب أعلاها المفتوح بعده ألف وأخفّها المكسور.",
        descEn: "Always pronounced full across 5 degrees—strongest with fatha + alif, gentlest with kasra.",
      },
      {
        titleAr: "الحُرُوف الدَّائِرَة بَيْنَ الحَالَيْن",
        titleEn: "Variable Letters (Alif, Lam of Allah, Ra’)",
        formulaAr: "ا · ل (اللَّه) · ر",
        exampleAr: "بِسْمِ اللَّهِ · رَبِّ",
        descAr: "الألف تتبع ما قبلها، ولام «اللَّه» تُفخّم بعد الفتح والضم وتُرقّق بعد الكسر، وللراء أحكامها.",
        descEn: "Alif follows the letter before it; Lam in ‘Allah’ is heavy after fatha/damma and light after kasra; Ra’ varies by vowel.",
      },
      {
        titleAr: "الحُرُوف المُرَقَّقَة دَائِمًا",
        titleEn: "Always Light (Remaining Letters)",
        formulaAr: "بقية الحروف (بما فيها ك)",
        exampleAr: "الْكَافِرُونَ · كَلْب",
        descAr: "تُرقَّق دائمًا، ويُحذَر من تفخيمها إذا جاورت حرفًا مفخّمًا.",
        descEn: "Always light—stay careful not to let a neighboring heavy letter pull them heavy.",
      },
    ],
    voiceTipsAr: [
      "قارن في فمك بين «بِسْمِ اللَّهِ» (لام مرقّقة بعد الكسر) و«قُلْ هُوَ اللَّهُ» (لام مفخّمة بعد الفتح).",
      "جرّب الرسم التوضيحي التفاعلي أدناه لترى فرق موضع اللسان بين القاف المفخّمة والكاف المرقّقة.",
    ],
    voiceTipsEn: [
      "Feel the contrast between بِسْمِ اللَّهِ (light Lam after kasra) and قُلْ هُوَ اللَّهُ (heavy Lam after fatha).",
      "Use the interactive 2D mouth guide below to see how the tongue shifts between heavy ق and light ك.",
    ],
    citations: [
      {
        bookEn: "Ghayat al-Murid fi Ilm al-Tajwid",
        bookAr: "غاية المريد في علم التجويد",
        authorEn: "Atiyya Qabil Nasr",
        authorAr: "عطية قابل نصر",
        refEn: "Vol. 1, pp. 157–158",
        refAr: "ج ١، ص ١٥٧–١٥٨",
        summaryEn: "Defines Tafkhim (saman filling the mouth with echo), Tarqiq (nuhul), the seven isti‘la letters, and Ibn al-Jazari’s five levels.",
        summaryAr: "يعرّف التفخيم والترقيق وحروف الاستعلاء السبعة ومراتب التفخيم الخمس عند ابن الجزري.",
        url: "https://qaf.ai/passages/afab1195-7701-5ded-a4b3-2a9a20cd21b6",
      },
      {
        bookEn: "Sharh Tayyibat al-Nashr",
        bookAr: "شرح طيبة النشر",
        authorEn: "Muhibb al-Din al-Nuwayri",
        authorAr: "محب الدين النويري",
        refEn: "Vol. 1, p. 231",
        refAr: "ج ١، ص ٢٣١",
        summaryEn: "Classifies ق and ك as the two lahawiyyah (uvular/velar) letters adjacent to the uvula.",
        summaryAr: "يصنّف القاف والكاف بأنهما الحرفان اللهويّان نسبةً إلى اللهاة بين الفم والحلق.",
        url: "https://qaf.ai/passages/668f3abb-5344-56d9-8e8d-542ce6cbcd8b",
      },
    ],
    has2DContrast: true,
  },
  {
    id: "qalqalah",
    number: "08",
    titleAr: "القَلْقَلَة",
    titleEn: "Echoing Bounce (Al-Qalqalah)",
    shortAr: "قُطْبُ جَدٍّ · صغرى وكبرى",
    shortEn: "5 letters (ق ط ب ج د) · Minor & Major",
    summaryAr: "اضطرابٌ لطيف في المخرج عند النطق بأحد حروف «قُطْبُ جَدٍّ» ساكنًا حتى يُسمع له نبرة واضحة دون حركة.",
    summaryEn: "A clean elastic release on any of the five letters (ق ط ب ج د) when sakin so the sound stays clear without adding a vowel.",
    keyTerms: [
      { ar: "القَلْقَلَة", en: "Qalqalah" },
      { ar: "قُطْبُ جَدٍّ", en: "Qutbu Jaddin" },
      { ar: "قَلْقَلَة صُغْرَى", en: "Sughra" },
      { ar: "قَلْقَلَة كُبْرَى", en: "Kubra" },
    ],
    subRules: [
      {
        titleAr: "القَلْقَلَة الصُّغْرَى",
        titleEn: "Qalqalah Sughra (Minor — Mid-word)",
        formulaAr: "ساكن في وسط الكلمة أو الوصل",
        exampleAr: "يَجْعَلُونَ · اقْرَأْ",
        descAr: "نبرة خفيفة متزنة دون توقّف عندما يكون حرف القلقلة ساكنًا في وسط الكلام.",
        descEn: "A light, crisp bounce without pausing when the sakin letter sits inside a word.",
      },
      {
        titleAr: "القَلْقَلَة الكُبْرَى",
        titleEn: "Qalqalah Kubra (Major — On Stopping)",
        formulaAr: "ساكن موقوف عليه آخر الكلمة",
        exampleAr: "الْفَلَقْ · أَحَدْ · وَتَبّْ",
        descAr: "أوضح وأقوى عند الوقف على حرف القلقلة في نهاية الكلمة أو الآية.",
        descEn: "Fuller and clearer release when stopping on a Qalqalah letter at the end of a word or ayah.",
      },
    ],
    voiceTipsAr: [
      "لا تُشِب القلقلة بفتحة أو كسرة أو ضمة؛ أطلق المخرج بتباعدٍ نقي دون تحريك الشفتين.",
      "فخّم قلقلة القاف والطاء (مثل: الْفَلَقْ)، ورقّق قلقلة الباء والجيم والدال (مثل: أَحَدْ).",
    ],
    voiceTipsEn: [
      "Avoid adding an ‘uh’ or ‘ah’ vowel—simply separate the articulators cleanly.",
      "Keep Qalqalah heavy on ق and ط (الْفَلَقْ), and light on ب ج د (أَحَدْ).",
    ],
    citations: [
      {
        bookEn: "Fath Rabb al-Bariyya Sharh al-Jazariyya",
        bookAr: "فتح رب البرية شرح المقدمة الجزرية",
        authorEn: "Safwat Mahmud Salim",
        authorAr: "صفوت محمود سالم",
        refEn: "Vol. 1, p. 45",
        refAr: "ج ١، ص ٤٥",
        summaryEn: "Defines Qalqalah linguistically and technically as articulation vibration on the five sakin letters of قُطْبُ جَدٍّ.",
        summaryAr: "يعرّف القلقلة لغةً واصطلاحًا بأنها اضطراب المخرج عند النطق بحروف (قُطْبُ جَدٍّ) ساكنة.",
        url: "https://qaf.ai/passages/6488cdd4-accc-52e0-9969-d66e3aa87867",
      },
      {
        bookEn: "Taysir Ahkam al-Tajwid",
        bookAr: "تيسير أحكام التجويد",
        authorEn: "Yahya al-Ghawthani",
        authorAr: "يحيى الغوثاني",
        refEn: "Vol. 1, pp. 23–25",
        refAr: "ج ١، ص ٢٣–٢٥",
        summaryEn: "Presents a clear beginner-friendly Q&A on the five Qalqalah letters and their examples.",
        summaryAr: "يعرض أحكام القلقلة وحروفها الخمسة وأمثلتها بأسلوب تعليمي ميسّر.",
        url: "https://qaf.ai/passages/61bf9ef9-67e4-5507-ba5a-34156594b8ae",
      },
    ],
  },
  {
    id: "waqf",
    number: "09",
    titleAr: "الوَقْف وَالِابْتِدَاء",
    titleEn: "Stopping & Starting (Al-Waqf)",
    shortAr: "التام · الكافي · الحسن · القبيح",
    shortEn: "Complete · Sufficient · Good · Avoid",
    summaryAr: "معرفة أين تتوقف لالتقاط النفس وأين تبدأ من جديد حتى يبقى معنى كلام الله تامًّا وسليمًا.",
    summaryEn: "Knowing where to pause for breath and where to resume so the meaning of the Quran stays whole and dignified.",
    keyTerms: [
      { ar: "الوَقْف التَّام", en: "Waqf Tamm" },
      { ar: "الوَقْف الكَافِي", en: "Waqf Kafi" },
      { ar: "الوَقْف الحَسَن", en: "Waqf Hasan" },
      { ar: "الوَقْف القَبِيح", en: "Waqf Qabih" },
    ],
    subRules: [
      {
        titleAr: "الوَقْف التَّام وَالكَافِي",
        titleEn: "Tamm (Complete) & Kafi (Sufficient)",
        formulaAr: "علامات المصحف: مـ · قلى · ج",
        exampleAr: "مَالِكِ يَوْمِ الدِّينِ",
        descAr: "الوقف عند تمام المعنى؛ يصحّ الوقف عليه والابتداء بما بعده مباشرة.",
        descEn: "Pausing where a complete meaning finishes—you may stop calmly and continue from the next phrase.",
      },
      {
        titleAr: "الوَقْف الحَسَن وَالقَبِيح",
        titleEn: "Hasan (Good) & Qabih (Avoid)",
        formulaAr: "علامة: لا (لا تقف)",
        exampleAr: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        descAr: "لا تقف في موضع يفسد المعنى؛ وإن انقطع نفسك ارجع كلمةً أو كلمتين لتصل المعنى.",
        descEn: "Never stop where meaning breaks; if you run out of breath, step back a word or two and resume smoothly.",
      },
    ],
    voiceTipsAr: [
      "سنة القراءة الوقف على رؤوس الآيات؛ خذ نفسًا هادئًا عند نهاية كل آية.",
      "تعلّم رموز الوقف في المصحف (مـ لازم، ج جائز، قلى الوقف أولى، صلى الوصل أولى، لا ممنوع).",
    ],
    voiceTipsEn: [
      "Pausing at the end of each ayah is the prophetic sunnah—take a calm, unhurried breath there.",
      "Watch Mushaf stop signs: مـ (must stop), ج (either), قلى (stop preferred), صلى (continue preferred), لا (do not stop).",
    ],
    citations: [
      {
        bookEn: "al-Nashr fi al-Qira'at al-Ashr",
        bookAr: "النشر في القراءات العشر",
        authorEn: "Ibn al-Jazari",
        authorAr: "ابن الجزري",
        refEn: "Vol. 1, pp. 225–226",
        refAr: "ج ١، ص ٢٢٥–٢٢٦",
        summaryEn: "Ibn al-Jazari’s authoritative classification of voluntary and involuntary stops (Waqf Tamm, Kafi, Hasan, Qabih).",
        summaryAr: "تقسيم الإمام ابن الجزري المعتمد للوقف الاختياري والاضطراري ودرجات تمام المعنى.",
        url: "https://qaf.ai/passages/5d4ac4d1-f0fd-5408-ba41-50a830228de2",
      },
    ],
  },
];

export const EXTRA_CONTRASTS = [
  { id: "qaf-kaf", pair: "ق / ك", titleEn: "Qaf vs. Kaf", titleAr: "القاف والكاف", live: true, route: "/practice?unit=tafkhim&drill=letter" },
  { id: "sad-sin", pair: "ص / س", titleEn: "Sad vs. Sin", titleAr: "الصاد والسين", live: false },
  { id: "ta-taa", pair: "ط / ت", titleEn: "Ta vs. Ta’", titleAr: "الطاء والتاء", live: false },
  { id: "dha-dhal", pair: "ظ / ذ", titleEn: "Dha vs. Dhal", titleAr: "الظاء والذال", live: false },
  { id: "dad-dal", pair: "ض / د", titleEn: "Dad vs. Dal", titleAr: "الضاد والدال", live: false },
  { id: "ha-haa", pair: "ح / هـ", titleEn: "Ha vs. Ha’", titleAr: "الحاء والهاء", live: false },
];
