import "./productidentity.css";

const references = [
  {
    name: "Tarteel",
    category: "تلاوة · حفظ",
    image: "/__mockup/images/qulproductidentity/tarteel.webp",
    href: "https://tarteel.ai/",
    note: "منتج صوتي واضح الهدف؛ التلاوة والإنصات والتقدّم هي الواجهة، لا زخارف حولها.",
    takeaway: "نستفيد: إبراز فعل التلاوة. لا ننسخ: جعل الحفظ هو الوعد الأساسي.",
  },
  {
    name: "Quran.com",
    category: "قراءة · استماع · دراسة",
    image: "/__mockup/images/qulproductidentity/qurancom.webp",
    href: "https://quran.com/",
    note: "المصحف نفسه هو المنتج؛ خيارات القراءة والاستماع والتفسير جزء من تجربة موحّدة.",
    takeaway: "نستفيد: احترام النص وسهولة الوصول. نطوّر: طبقة التعلّم والتطبيق الصوتي.",
  },
  {
    name: "Qari AI",
    category: "تعليم قرآني رقمي",
    image: "/__mockup/images/qulproductidentity/qariai.jpg",
    href: "https://qariai.app/",
    note: "تجميع الأكاديمية والتدريب والألعاب تحت مظلة تعلّم قرآني.",
    takeaway: "نستفيد: وضوح نطاق التعلّم. نتجنّب: كثرة المسارات قبل إتقان الأساس.",
  },
  {
    name: "Tilawa",
    category: "تصحيح التلاوة · التجويد",
    image: "/__mockup/images/qulproductidentity/tilawa.webp",
    href: "https://tilawa.ai/en/",
    note: "يضع التغذية الراجعة الصوتية والتجويد داخل لحظة القراءة نفسها.",
    takeaway: "نستفيد: ربط القاعدة بالتطبيق. نميّز: تعليم تدريجي لا ادّعاء معلّم آلي.",
  },
  {
    name: "LaunchGood",
    category: "منتج إسلامي مجاور · تمويل جماعي",
    image: "/__mockup/images/qulproductidentity/launchgood.jpg",
    href: "https://www.launchgood.com/",
    note: "منصة رقمية تخدم مجتمعًا وقيمًا إسلامية عبر أفعال واضحة وثقة وحكايات حقيقية.",
    takeaway: "نستفيد: لغة إنسانية وثقة مجتمعية. لا نخلط التعلّم بمنصة تبرعات.",
  },
];

const keywordGroups = [
  {
    title: "الرسالة والشعور",
    words: ["صلة بالقرآن", "ثقة", "طمأنينة", "إتقان", "مرافقة"],
  },
  {
    title: "طريقة التعلّم",
    words: ["استماع واعٍ", "تكرار هادف", "تدرّج", "تغذية راجعة رحيمة", "تلقٍّ ومشافهة"],
  },
  {
    title: "جودة المنتج الرقمي",
    words: ["وضوح", "تركيز", "سهولة وصول", "خصوصية الصوت", "تقدّم ذو معنى"],
  },
  {
    title: "لغة الهوية والواجهة",
    words: ["مقروئية عربية", "علامة قابلة للتصغير", "أيقونات وظيفية", "رسم تعليمي", "اتساق بصري"],
  },
];

export function ProductIdentityResearch() {
  return (
    <main className="pi-board" dir="rtl" lang="ar">
      <header className="pi-header">
        <div className="pi-brand-lockup">
          <span className="pi-mark" aria-hidden="true">ق</span>
          <div>
            <p className="pi-kicker">قُلْ · بحث الهوية الرقمية</p>
            <h1>من استراتيجية التلاوة إلى منتج رقمي ناضج</h1>
          </div>
        </div>
        <div className="pi-header-meta">
          <span>المرحلة ٠٢ · بحث تنافسي بصري</span>
          <span>مسودة بحثية — لا اتجاه نهائي معتمد</span>
        </div>
      </header>

      <section className="pi-thesis">
        <div className="pi-thesis-main">
          <span className="pi-index">فرضية العمل</span>
          <p>قُلْ ليس تطبيقًا إسلاميًا عامًا ولا تمرينًا لحرفين؛ بل <strong>رفيق رقمي لتعلّم أحكام التجويد والتدرّب على تلاوة القرآن برواية حفص عن عاصم.</strong></p>
        </div>
        <div className="pi-thesis-side">
          <span>ما الذي تغيّر؟</span>
          <p>نستبدل صور الحجر والكتان والضوء المجردة ببحث يبدأ من شاشات المنتجات، وضوح النص، الصوت، ومسارات التعلّم.</p>
        </div>
      </section>

      <section className="pi-benchmarks" aria-label="مراجع المنتجات الرقمية">
        <div className="pi-section-heading">
          <div>
            <span className="pi-kicker">قراءة منتجات حقيقية · لا نسخ للهوية</span>
            <h2>ماذا نتعلّم من التطبيقات القريبة والمجاورة؟</h2>
          </div>
          <span className="pi-counter">٠١ — ٠٥</span>
        </div>
        <div className="pi-ref-grid">
          {references.map((ref, index) => (
            <article className="pi-ref-card" key={ref.name}>
              <a href={ref.href} target="_blank" rel="noreferrer" className="pi-ref-image-link" aria-label={`فتح مرجع ${ref.name}`}>
                <img src={ref.image} alt={`لقطة مرجعية من ${ref.name}`} className="pi-ref-image" />
                <span className="pi-ref-number">{String(index + 1).padStart(2, "0")}</span>
              </a>
              <div className="pi-ref-copy">
                <div className="pi-ref-title">
                  <h3>{ref.name}</h3>
                  <span>{ref.category}</span>
                </div>
                <p>{ref.note}</p>
                <small>{ref.takeaway}</small>
              </div>
            </article>
          ))}
        </div>
        <div className="pi-sources">
          <span>مصادر أولية:</span>
          <a href="https://tarteel.ai/" target="_blank" rel="noreferrer">Tarteel — الموقع الرسمي</a>
          <a href="https://quran.org/identity" target="_blank" rel="noreferrer">Quran.org — قصة الهوية</a>
          <a href="https://quran.com/" target="_blank" rel="noreferrer">Quran.com</a>
          <a href="https://qariai.app/" target="_blank" rel="noreferrer">Qari AI</a>
          <a href="https://tilawa.ai/en/" target="_blank" rel="noreferrer">Tilawa</a>
          <a href="https://www.launchgood.com/" target="_blank" rel="noreferrer">LaunchGood</a>
        </div>
      </section>

      <section className="pi-insights">
        <div className="pi-insight">
          <span className="pi-index">١ · فرصة التميّز</span>
          <h2>من القراءة أو الحفظ إلى «تعلّم كيف تتلو»</h2>
          <p>المصحف الرقمي يقدّم النص، ومنتجات أخرى تركز على الحفظ أو تحليل التلاوة. مساحة قُلْ: شرح الحكم ثم سماعه ثم ممارسته داخل تلاوة حقيقية.</p>
        </div>
        <div className="pi-insight">
          <span className="pi-index">٢ · مبدأ المنتج</span>
          <h2>كل إشارة بصرية يجب أن تعلّم</h2>
          <p>اللون يشرح علاقة الحكم بالحرف، والحركة تبيّن موضع الصوت، والأيقونة تقود لفعل واضح. لا قباب ولا نقوش ولا أقواس لمجرد إضفاء طابع «إسلامي».</p>
        </div>
        <div className="pi-insight">
          <span className="pi-index">٣ · شرط الجودة</span>
          <h2>العربية ليست ترجمةً لاحقة</h2>
          <p>تُبنى الواجهات RTL من البداية، مع ضبط الحركات والاتصال العربي والتشكيل القرآني، ثم تُختبر الإنجليزية LTR دون كسر ترتيب المقاطع والأمثلة العربية.</p>
        </div>
      </section>

      <section className="pi-system">
        <div className="pi-system-intro">
          <span className="pi-kicker">اتجاهات استكشافية قبل القرار</span>
          <h2>الهوية كمنظومة منتج</h2>
          <p>هذه فرضيات تصميم قابلة للمقارنة، وليست ألوانًا نهائية أو خيارات يجب اعتمادها.</p>
          <div className="pi-keyword-title">الكلمات المنقّحة للمراجعة</div>
          {keywordGroups.map((group, groupIndex) => (
            <div className="pi-keyword-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.words.map((word, i) => `${String(groupIndex * 5 + i + 1).padStart(2, "0")} · ${word}`).join("　")}</p>
            </div>
          ))}
        </div>
        <div className="pi-hypotheses">
          <article className="pi-hypothesis">
            <div className="pi-hypothesis-top"><span>أ</span><small>فرضية هوية ٠١</small></div>
            <h3>الكلمة بوصفها العلامة</h3>
            <p className="pi-logo-specimen specimen-calligraphic">قُلْ</p>
            <p>استكشاف كلمة عربية مرسومة خصيصًا؛ مقروءة أولًا، ثم قابلة للاختزال إلى أيقونة تطبيق دون أن تفقد معناها.</p>
            <div className="pi-mini-row"><b>خط</b><span>نسخ قرآني للنص · Sans عربي عملي للواجهة</span></div>
            <div className="pi-mini-row"><b>أيقونات</b><span>خطية بسيطة، شبكة ٢٤px، دلالات فعلية</span></div>
            <div className="pi-swatches"><i style={{ background: "#164E45" }} /><i style={{ background: "#F4F0E8" }} /><i style={{ background: "#D49A38" }} /><em>زمردي · ورقي · كهرماني (اختبار)</em></div>
          </article>
          <article className="pi-hypothesis">
            <div className="pi-hypothesis-top"><span>ب</span><small>فرضية هوية ٠٢</small></div>
            <h3>الصوت كإشارة تعليمية</h3>
            <p className="pi-logo-specimen specimen-signal">قَ  ◌  كَ</p>
            <p>علامة مبنية من نبضة صوت/نقطة مخرج، مع فصل واضح بين «التلاوة» و«التحليل» بدل موجة صوت عامة.</p>
            <div className="pi-mini-row"><b>خط</b><span>Arabic grotesk واضح · Naskh للأمثلة</span></div>
            <div className="pi-mini-row"><b>أيقونات</b><span>مخرج، استماع، تكرار، تسجيل — عائلة واحدة</span></div>
            <div className="pi-swatches"><i style={{ background: "#193B57" }} /><i style={{ background: "#F7F6F0" }} /><i style={{ background: "#CE6652" }} /><em>حبر أزرق · عاجي محايد · مرجاني (اختبار)</em></div>
          </article>
          <article className="pi-hypothesis">
            <div className="pi-hypothesis-top"><span>ج</span><small>فرضية هوية ٠٣</small></div>
            <h3>نظام واجهات المصحف</h3>
            <p className="pi-logo-specimen specimen-interface"><span>قُلْ</span><b>٠١</b><b>⟲</b></p>
            <p>علامة تحريرية دقيقة ونظام بصري مستمد من الترقيم والإشارات التعليمية، لا من زخرفة المخطوطات.</p>
            <div className="pi-mini-row"><b>خط</b><span>خط عربي للنص الطويل · خط لاتيني متوافق</span></div>
            <div className="pi-mini-row"><b>أيقونات</b><span>هندسية هادئة، عالية التباين، بلا تفاصيل دقيقة</span></div>
            <div className="pi-swatches"><i style={{ background: "#26312E" }} /><i style={{ background: "#FAF9F6" }} /><i style={{ background: "#758C72" }} /><em>فحمي أخضر · أبيض دافئ · أخضر هادئ (اختبار)</em></div>
          </article>
        </div>
      </section>

      <footer className="pi-footer">
        <div><b>الشاشات التي يجب أن تحكم الهوية:</b> مكتبة المنهج · صفحة الحكم · عرض الآية · مشغّل التلاوة · تمرين صوتي · نتيجة وتقدّم.</div>
        <div>الخطوة التالية بعد مراجعة الكلمات: اختبار علامات الشعار عند ٢٤px ثم تطبيق النظام على شاشات فعلية.</div>
      </footer>
    </main>
  );
}
