import "./language.css";

const modes = [
  {
    id: "arabic-led",
    number: "٠١",
    title: "عربية الأصل · ثنائية التصميم",
    recommendation: "التوصية",
    summary: "الاسم العربي يقود الهوية؛ والإنجليزية تجربة كاملة لا نسخة تابعة.",
    arabicLead: true,
    signal: "رسالة قرآنية واضحة مع وصول عالمي.",
    risk: "يحتاج ضبطًا دقيقًا لعلاقة الشعارين.",
    englishNav: ["Home", "Learn", "Practice"],
    taglineEn: "Learn to recite with confidence",
  },
  {
    id: "balanced",
    number: "٠٢",
    title: "هوية ثنائية متوازنة",
    recommendation: "",
    summary: "قُلْ و QUL يظهران معًا بالوزن نفسه في كل نقطة تماس.",
    arabicLead: false,
    signal: "مساواة واضحة بين جمهورَي العربية والإنجليزية.",
    risk: "قد يزدحم الاسم العربي واللاتيني في المساحات الصغيرة.",
    englishNav: ["Home", "Learn", "Practice"],
    taglineEn: "Recitation, learned with care",
  },
  {
    id: "english-led",
    number: "٠٣",
    title: "الإنجليزية تقود الواجهة",
    recommendation: "",
    summary: "QUL هو الاسم البارز؛ والعربية تظهر في أمثلة القرآن والتعليم.",
    arabicLead: false,
    signal: "دخول سهل لجمهور لا يقرأ العربية.",
    risk: "قد يبدو المنتج عامًا ويضعف حضور أصل الاسم.",
    englishNav: ["Home", "Lessons", "Practice"],
    taglineEn: "A clearer way to learn Tajweed",
  },
];

function ProductHeader({ mode, locale }: { mode: (typeof modes)[number]; locale: "ar" | "en" }) {
  const isArabic = locale === "ar";
  return (
    <div className={`la-product la-product-${mode.id} ${isArabic ? "la-rtl" : "la-ltr"}`} dir={isArabic ? "rtl" : "ltr"} lang={locale}>
      <div className="la-topbar">
        <div className="la-wordmark">
          {mode.arabicLead ? (
            <><b className="la-ar-logo">قُلْ</b><span className="la-latin-logo">QUL</span></>
          ) : mode.id === "balanced" ? (
            <><b className="la-ar-logo">قُلْ</b><span className="la-separator">·</span><span className="la-latin-logo">QUL</span></>
          ) : (
            <><span className="la-latin-logo la-latin-primary">QUL</span><span className="la-ar-logo la-ar-secondary">قُلْ</span></>
          )}
        </div>
        <nav aria-label={isArabic ? "التنقّل الرئيسي" : "Primary navigation"}>
          {isArabic ? <><span>الرئيسية</span><span>التعلّم</span><span>التدرّب</span></> : mode.englishNav.map(item => <span key={item}>{item}</span>)}
        </nav>
        <span className="la-locale">{isArabic ? "EN" : "العربية"}</span>
      </div>
      <div className="la-hero">
        <small>{isArabic ? "رواية حفص عن عاصم" : "HAFS ‘AN ‘ASIM"}</small>
        <h4>{isArabic ? "تعلّم أحكام التجويد، وتدرّب على التلاوة بثقة." : mode.taglineEn}</h4>
        <p>{isArabic ? "مسار واضح · استماع واعٍ · تدريب على مهل" : "A clear path · attentive listening · practice at your pace"}</p>
        <button>{isArabic ? "ابدأ التعلّم" : "Start learning"} <span aria-hidden="true">←</span></button>
      </div>
      <div className="la-verse" dir="rtl" lang="ar">
        <small>{isArabic ? "مثال قرآني · سورة الكافرون" : "QURAN EXAMPLE · AL-KAFIRUN"}</small>
        <p>قُلْ يَا أَيُّهَا الْكَافِرُونَ</p>
        <span>{isArabic ? "النص القرآني يبقى عربيًا من اليمين إلى اليسار في اللغتين" : "Quranic text remains Arabic and right-to-left in either language"}</span>
      </div>
    </div>
  );
}

export function LanguageArchitecture() {
  return (
    <main className="la-board" dir="rtl" lang="ar">
      <header className="la-header">
        <div className="la-title-lockup"><span className="la-board-mark">ق</span><div><small>قُلْ · المرحلة ٠٤</small><h1>روح العلامة بين العربية والإنجليزية</h1></div></div>
        <div className="la-header-status"><b>اختبار بنية الهوية</b><span>نثبّت الفكرة؛ لا نختار الشعار بعد</span></div>
      </header>

      <section className="la-intro">
        <div><small>التوصية المبدئية</small><h2>عربية الأصل، ثنائية التصميم</h2><p>اسم قُلْ ومعناه مرتبطان بفعل التلاوة العربي. نحافظ على هذا الأصل، ونبني الإنجليزية كواجهة مكتملة لها نبرتها وإيقاعها — لا كترجمة لاحقة.</p></div>
        <aside><b>ما يبقى ثابتًا؟</b><span>الآية عربية · اتجاهها RTL · أحكام التجويد مرتبطة بالنطق العربي</span><span>ما يتغيّر؟ لغة الواجهة، اتجاه التنقّل، الشرح، ونبرة الرسائل</span></aside>
      </section>

      <section className="la-options">
        <div className="la-section-head"><div><small>المتغيّر الوحيد هنا: من يقود الاسم؟</small><h2>قارني الانطباع على شاشة منتج، لا في الشعار وحده</h2></div><span>اللغة المختارة تغيّر الواجهة؛ لا تمحو قُلْ</span></div>
        <div className="la-card-grid">
          {modes.map((mode) => (
            <article className={`la-mode la-mode-${mode.id}`} key={mode.id}>
              <header className="la-mode-head">
                <div><span className="la-mode-number">{mode.number}</span>{mode.recommendation && <b className="la-rec">{mode.recommendation}</b>}</div>
                <h3>{mode.title}</h3>
                <p>{mode.summary}</p>
              </header>
              <div className="la-wordmark-study">
                <small>ترتيب الاسم في الهوية</small>
                <div className="la-lockup">
                  {mode.arabicLead ? <><b>قُلْ</b><span>QUL</span></> : mode.id === "balanced" ? <><b>قُلْ</b><i>·</i><span>QUL</span></> : <><span className="la-q-first">QUL</span><b className="la-ar-second">قُلْ</b></>}
                </div>
                <div className="la-name-caption"><span>قُلْ</span><span>QUL</span><span>رفيق تعلّم التلاوة · Quran recitation companion</span></div>
              </div>
              <div className="la-mock-label"><b>واجهة عربية · RTL</b><span>الآية عربية في كل اللغات</span></div>
              <ProductHeader mode={mode} locale="ar" />
              <div className="la-mock-label la-en-label"><b>English interface · LTR</b><span>Arabic verse remains RTL</span></div>
              <ProductHeader mode={mode} locale="en" />
              <div className="la-tradeoff"><p><b>الإشارة:</b> {mode.signal}</p><p><b>المخاطرة:</b> {mode.risk}</p></div>
            </article>
          ))}
        </div>
      </section>

      <footer className="la-checklist">
        <b>اختبار الاختيار</b>
        <span>هل يتذكّر المستخدم الاسم؟</span><i />
        <span>هل يشعر المتعلّم الإنجليزي أنه مستخدم كامل؟</span><i />
        <span>هل يظل النص القرآني واضحًا وغير مقلوب؟</span><i />
        <strong>اقتراح: اعتمدي ٠١ ما لم تكشف الاختبارات عائقًا واضحًا.</strong>
      </footer>
    </main>
  );
}
