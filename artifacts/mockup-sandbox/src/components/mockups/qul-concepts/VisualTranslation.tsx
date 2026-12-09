import type { ReactNode } from "react";
import "./concepts.css";

const references = [
  {
    name: "LaunchGood",
    image: "/__mockup/images/qulproductidentity/launchgood.jpg",
    category: "منتج إسلامي مجاور",
    visual: "أخضر حيوي · رسوم توضيحية صغيرة · لغة إنسانية",
    reading: "رسوم صغيرة وحكاية إنسانية تجعل الفعل واضحًا وقريبًا.",
    use: "نأخذ الدفء والوضوح؛ ونحوّل الرسم إلى وسيلة شرح لا زينة.",
  },
  {
    name: "Tarteel",
    image: "/__mockup/images/qulproductidentity/tarteel.webp",
    category: "تلاوة وحفظ",
    visual: "تدرّج أخضر ساطع · Sans ثقيل · قائمة وتقدّم",
    reading: "التقدّم مرئي داخل قائمة السور والآيات، لا في لوحة منفصلة.",
    use: "نستعير التقدّم الهادئ؛ ونقيس التعلّم لا الحفظ وحده.",
  },
  {
    name: "Quran.com",
    image: "/__mockup/images/qulproductidentity/qurancom.webp",
    category: "قراءة واستماع",
    visual: "نص عربي كثيف وواضح · صفحة فاتحة · أدوات صوت ثابتة",
    reading: "نصّ المصحف هو المركز، وأدوات الاستماع ثابتة وقريبة.",
    use: "نحمي مقروئية الآية ونضع أدوات التدريب حولها لا فوقها.",
  },
];

function AudioWave({ warm = false }: { warm?: boolean }) {
  return (
    <span className={`vc-wave${warm ? " vc-wave-warm" : ""}`} aria-label="تمثيل بصري للصوت">
      {[12, 19, 28, 16, 24, 34, 20, 13, 27, 18, 10, 22, 31, 16, 12, 25, 18].map((h, i) => (
        <i key={i} style={{ height: h }} />
      ))}
    </span>
  );
}

function LessonPathScreen() {
  return (
    <div className="vc-screen vc-screen-path" dir="rtl" lang="ar">
      <div className="vc-screen-top"><b>قُلْ</b><span>رحلتك في التجويد</span><span className="vc-avatar">أ</span></div>
      <div className="vc-welcome"><small>أهلًا بعودتك</small><h4>خطوة هادئة نحو تلاوة أوضح</h4></div>
      <div className="vc-streak"><span className="vc-path-illustration"><i /><i /><i /><b>ق</b></span><span><strong>أتممت ٣ وحدات</strong><small>تقدّمك محفوظ، تابع من حيث توقفت</small></span><span className="vc-arrow">←</span></div>
      <div className="vc-section-title"><b>مسارك · رواية حفص</b><small>عرض المنهج</small></div>
      <div className="vc-unit vc-unit-done"><span className="vc-unit-check">✓</span><span><b>مخارج الحروف</b><small>١٢ درسًا · مكتمل</small></span><span className="vc-unit-meta">١٢ / ١٢</span></div>
      <div className="vc-unit vc-unit-current"><span className="vc-unit-play">▶</span><span><b>صفات الحروف</b><small>الدرس التالي · ٦ دقائق</small></span><span className="vc-unit-meta">ابدأ</span></div>
      <div className="vc-unit vc-unit-locked"><span className="vc-unit-lock">○</span><span><b>أحكام النون الساكنة</b><small>يُفتح بعد المسار الحالي</small></span></div>
      <button className="vc-screen-cta">تابع التعلّم <span>←</span></button>
    </div>
  );
}

function ListeningScreen() {
  return (
    <div className="vc-screen vc-screen-listening" dir="rtl" lang="ar">
      <div className="vc-screen-top"><span className="vc-back">→</span><span>تدرّب على الحكم</span><span className="vc-dots">•••</span></div>
      <div className="vc-listen-label"><span className="vc-live-dot" /> استمع إلى المثال</div>
      <div className="vc-ayah-card"><small>سورة الكافرون · ١</small><p>قُلْ يَا أَيُّهَا الْكَافِرُونَ</p><div className="vc-ayah-note">لاحظ مخرج <strong>ق</strong> من أقصى اللسان</div></div>
      <AudioWave />
      <div className="vc-audio-controls"><button>−١٥</button><button className="vc-play">▶</button><button>＋١٥</button><span>٠٫٧٥×</span></div>
      <div className="vc-repeat-row"><span className="vc-repeat-icon">⟲</span><span><b>تكرار هادف</b><small>استمع ثم جرّب بصوتك</small></span><span className="vc-toggle"><i /></span></div>
      <button className="vc-screen-cta">سجّل محاولتك <span>●</span></button>
      <div className="vc-privacy">تسجيلك خاص بك ولا يُشارك</div>
    </div>
  );
}

function AyahLessonScreen() {
  return (
    <div className="vc-screen vc-screen-ayah" dir="rtl" lang="ar">
      <div className="vc-screen-top"><span className="vc-back">→</span><span>إظهار الحكم في الآية</span><span className="vc-bookmark">♡</span></div>
      <div className="vc-surah">سورة قريش · الآية ١</div>
      <div className="vc-mushaf-line">لِإِيلَافِ قُرَيْشٍ</div>
      <div className="vc-rule-tag"><i /> قاف مفخّمة <span>اضغط للتعلّم</span></div>
      <div className="vc-explain"><span className="vc-explain-icon">ق</span><div><b>لماذا ننتبه إلى القاف؟</b><p>مخرجها من أقصى اللسان، وتُؤدّى باستعلاء من غير مبالغة.</p></div></div>
      <div className="vc-ayah-player"><button className="vc-play">▶</button><div><b>استمع إلى الآية</b><small>الحُصري · رواية حفص</small></div><span className="vc-speed">١×</span></div>
      <button className="vc-screen-cta">تدرّب على هذا الحكم <span>←</span></button>
      <div className="vc-verse-footnote">مثال قرآني · موضع الحكم ملوّن لشرح القاعدة</div>
    </div>
  );
}

function DirectionCard({
  number,
  title,
  premise,
  tokens,
  logo,
  font,
  iconLabels,
  strengths,
  caution,
  children,
  className,
}: {
  number: string;
  title: string;
  premise: string;
  tokens: string[];
  logo: ReactNode;
  font: string;
  iconLabels: string[];
  strengths: string;
  caution: string;
  children: ReactNode;
  className: string;
}) {
  return (
    <article className={`vc-direction ${className}`}>
      <header className="vc-direction-head">
        <div><span className="vc-direction-number">{number}</span><span className="vc-direction-label">فرضية بصرية · للمقارنة</span></div>
        <h3>{title}</h3>
        <p>{premise}</p>
      </header>
      <div className="vc-identity-row">
        <div className="vc-logo-cell"><small>إشارة العلامة</small><div className="vc-logo">{logo}</div></div>
        <div className="vc-type-cell"><small>صوت الخط</small><b className="vc-type-sample">{font}</b><span>قرآن مقروء + واجهة عملية</span></div>
      </div>
      <div className="vc-token-row">
        <div className="vc-swatches">{tokens.map((color) => <i key={color} style={{ background: color }} />)}</div>
        <div className="vc-icon-set">{iconLabels.map((item) => <span key={item}>{item}</span>)}</div>
      </div>
      <div className="vc-screen-label"><span>تجربة شاشة</span><b>{number === "٠١" ? "المسار" : number === "٠٢" ? "الاستماع والتدريب" : "الآية والحكم"}</b></div>
      {children}
      <footer className="vc-direction-foot">
        <p><b>يخدم:</b> {strengths}</p>
        <p><b>انتبه إلى:</b> {caution}</p>
      </footer>
    </article>
  );
}

export function VisualTranslation() {
  return (
    <main className="vc-board" dir="rtl" lang="ar">
      <header className="vc-header">
        <div className="vc-brand"><span>ق</span><div><small>قُلْ · المرحلة ٠٣</small><h1>من الكلمات إلى تجربة مرئية</h1></div></div>
        <div className="vc-header-meta"><b>ورشة مفاهيم للهوية وتجربة المستخدم</b><span>٣ فرضيات منتج · لا قرار نهائي</span></div>
      </header>

      <section className="vc-thesis">
        <div className="vc-thesis-copy"><span>الثابت الاستراتيجي</span><p>قُلْ رفيق رقمي لتعلّم أحكام التجويد والتدرّب على تلاوة القرآن برواية حفص عن عاصم — <b>بوضوح ورحمة وإتقان.</b></p></div>
        <div className="vc-thesis-note"><b>ما نختبره الآن</b><p>أي لغة بصرية تساعد المتعلّم على فهم الحكم، سماعه، تطبيقه، ثم رؤية تقدّمه؟</p></div>
      </section>

      <section className="vc-bench">
        <div className="vc-section-heading"><div><small>قراءة لقطات مرجعية محفوظة في الجولة السابقة</small><h2>إشارات من منتجات حقيقية — وما لا ينبغي نسخه</h2></div><span>مراجع · لا محاكاة لهوية</span></div>
        <div className="vc-bench-grid">
          {references.map((ref, index) => (
            <article className="vc-bench-card" key={ref.name}>
              <a href={index === 0 ? "https://www.launchgood.com/" : index === 1 ? "https://tarteel.ai/" : "https://quran.com/"} target="_blank" rel="noreferrer" className="vc-bench-image">
                <img src={ref.image} alt={`لقطة مرجعية محفوظة من ${ref.name}`} />
                <span>{ref.name}</span>
              </a>
              <div className="vc-bench-copy"><small>{ref.category}</small><em>{ref.visual}</em><p>{ref.reading}</p><b>{ref.use}</b></div>
            </article>
          ))}
        </div>
        <div className="vc-bench-insight"><b>الفرصة الخاصة بقُلْ:</b><span>اجمعي بين وضوح المصحف، تدريب صوتي خاص، ومسار تعلّم مفهوم — دون ادّعاء أن الآلة تحلّ محل المعلّم.</span></div>
      </section>

      <section className="vc-translation">
        <div className="vc-section-heading"><div><small>ترجمة الكلمات المفتاحية إلى قرارات قابلة للاختبار</small><h2>ليست الكلمات زينةً؛ لكل كلمة أثر في الواجهة</h2></div></div>
        <div className="vc-principles">
          <div><span className="vc-principle-mark vc-mark-calm">●</span><b>طمأنينة + رحمة</b><small>حالة هادئة، وخطأ غير مُحرج، وتقدّم بلا عقاب.</small></div>
          <div><span className="vc-principle-mark vc-mark-audio">≈</span><b>استماع واعٍ + تكرار هادف</b><small>سرعة وتكرار وتسجيل في موضع الحاجة، لا عناصر صوتية مبهمة.</small></div>
          <div><span className="vc-principle-mark vc-mark-clear">ق</span><b>وضوح + مقروئية عربية</b><small>النص القرآني أولًا؛ وتباين اللون لا يكون الدليل الوحيد.</small></div>
          <div><span className="vc-principle-mark vc-mark-private">⌂</span><b>خصوصية + تقدّم ذو معنى</b><small>تسجيل محلي واضح، ووصف لما أتقنه المتعلّم بدل نقاط تنافسية.</small></div>
        </div>
      </section>

      <section className="vc-directions">
        <div className="vc-section-heading vc-direction-heading"><div><small>٣ إجابات مختلفة عن السؤال نفسه</small><h2>أي فرضية تجعل تعلّم التجويد أوضح وأقرب؟</h2></div><span>قارني الترتيب والسلوك قبل تفضيل اللون</span></div>
        <div className="vc-direction-grid">
          <DirectionCard
            className="vc-dir-guide"
            number="٠١"
            title="رفيق يوجّه خطوةً خطوة"
            premise="يركّز على المسار والطمأنينة. الرسم التعليمي يشرح الفكرة، ولا يزيّن الشاشة."
            tokens={["#244E45", "#F7F3EA", "#E6A44A", "#D77961"]}
            logo={<><b>قُلْ</b><i>•</i></>}
            font="قُلْ"
            iconLabels={["مسار", "درس", "إنجاز"]}
            strengths="المبتدئ الذي يحتاج تسلسلًا وتشجيعًا واضحًا."
            caution="لا يتحول المسار إلى لعبة نقاط أو لوحة إنجازات صاخبة."
          ><LessonPathScreen /></DirectionCard>
          <DirectionCard
            className="vc-dir-listen"
            number="٠٢"
            title="استمع، أَعِد، ثم جرّب"
            premise="يركّز على الممارسة الصوتية الخاصة. الإيقاع المرئي أداة فهم، لا تحليلًا يدّعي الحكم على التلاوة."
            tokens={["#173A52", "#F4F5F1", "#E7AA52", "#78A69A"]}
            logo={<><i className="vc-logo-pulse" /><b>قُلْ</b></>}
            font="قَ · كَ"
            iconLabels={["استمع", "كرّر", "سجّل"]}
            strengths="من يريد أن يسمع الفرق ويتمرّن على مهل."
            caution="تبقى الآية والحكم أوضح من الموجة الصوتية والقياسات."
          ><ListeningScreen /></DirectionCard>
          <DirectionCard
            className="vc-dir-mushaf"
            number="٠٣"
            title="الآية تشرح الحكم"
            premise="يجعل النص القرآني سطح التعلّم. لون الحكم والشرح القصير يربطان القاعدة بموضعها."
            tokens={["#263C34", "#FBF8F0", "#C97A58", "#D6B25F"]}
            logo={<><b>قُلْ</b><i className="vc-logo-rule" /></>}
            font="قُلْ · قُرَيْش"
            iconLabels={["آية", "حكم", "استمع"]}
            strengths="من يتعلّم القاعدة على مثال قرآني حقيقي."
            caution="لا نزيّن النص ولا نستخدم ألوانًا كثيرة تنافس التشكيل."
          ><AyahLessonScreen /></DirectionCard>
        </div>
      </section>

      <footer className="vc-decision">
        <div><b>معيار المراجعة</b><p>هل تفهمين الخطوة التالية؟ هل تظل الآية العربية مقروءة؟ هل يشرح كل لون أو رسم شيئًا؟ هل تبدو التجربة رحيمة وخاصة؟</p></div>
        <div><b>ما لا نحسمه بعد</b><p>الشعار النهائي · لوحة الألوان · الخطوط المرخصة · تفاصيل الرسم. نختارها بعد اختبار شاشة فعلية واتجاه مفهوم معك.</p></div>
      </footer>
    </main>
  );
}
