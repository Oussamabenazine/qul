import type { CSSProperties } from "react";
import "./_group.css";

const branches = [
  {
    id: "meaning",
    number: "01",
    side: "left",
    color: "#9A705D",
    x: 370,
    y: 165,
    w: 300,
    h: 110,
    title: "الاسم والمعنى",
    lead: "قُلْ — انطق / اقرأ",
    leaves: [
      { x: 55, y: 132, w: 280, text: "الصوت عبادة وتدبّر" },
      { x: 55, y: 188, w: 280, text: "النَّفَس قبل الحرف" },
      { x: 55, y: 244, w: 280, text: "التلقّي والمشافهة والسَّنَد" },
      { x: 55, y: 300, w: 280, text: "رفيق لتعلّم التلاوة، لا كتاب لتعلّم العربية" },
    ],
  },
  {
    id: "learner",
    number: "02",
    side: "left",
    color: "#77866B",
    x: 350,
    y: 371,
    w: 315,
    h: 126,
    title: "المتعلّم ورحلته",
    lead: "من التردّد إلى الطمأنينة والإتقان",
    leaves: [
      { x: 55, y: 369, w: 260, text: "الخوف من الخطأ ← مساحة خاصة آمنة" },
      { x: 55, y: 425, w: 260, text: "تدريب قصير، متدرّج وقابل للاستمرار" },
      { x: 55, y: 481, w: 260, text: "صلة حيّة ودائمة بالقرآن الكريم" },
    ],
  },
  {
    id: "sound",
    number: "03",
    side: "left",
    color: "#718792",
    x: 370,
    y: 603,
    w: 300,
    h: 126,
    title: "فنّ التلاوة",
    lead: "أحكام التجويد وإتقان الأداء",
    leaves: [
      { x: 55, y: 588, w: 280, text: "المخارج والصفات وإعطاء كل حرف حقّه" },
      { x: 55, y: 644, w: 280, text: "استمع ← تأنَّ ← تدرّب ← راجع أداءك" },
      { x: 55, y: 690, w: 280, text: "منهج حفص كامل؛ والحروف المتقاربة طبقة تدريب إضافية" },
    ],
  },
  {
    id: "voice",
    number: "04",
    side: "right",
    color: "#9A8060",
    x: 930,
    y: 165,
    w: 300,
    h: 110,
    title: "الشخصية ونبرة الخطاب",
    lead: "هادئة، رحيمة، واضحة وغير حُكمية",
    leaves: [
      { x: 1265, y: 132, w: 280, text: "«لنتدرّب بهدوء» · «جرّب مرة أخرى بتأنٍّ»" },
      { x: 1265, y: 188, w: 280, text: "«أنت تبني إتقانك خطوةً خطوة»" },
      { x: 1265, y: 244, w: 280, text: "لا لوم ولا نقاط ولا زينة إسلامية نمطية" },
    ],
  },
  {
    id: "territory",
    number: "05",
    side: "right",
    color: "#8A7890",
    x: 935,
    y: 371,
    w: 315,
    h: 126,
    title: "المجال الرقمي والثقافي",
    lead: "منتج تعليمي قرآني، لا زخرفة إسلامية",
    leaves: [
      { x: 1288, y: 369, w: 260, text: "شاشات واضحة للمصحف والصوت والتعلّم" },
      { x: 1288, y: 425, w: 260, text: "تجربة موبايل أولًا، عربية وإنجليزية" },
      { x: 1288, y: 481, w: 260, text: "الزخرفة تخدم الفهم؛ لا تنافسه" },
    ],
  },
  {
    id: "identity",
    number: "06",
    side: "right",
    color: "#788A83",
    x: 930,
    y: 603,
    w: 300,
    h: 126,
    title: "عناصر الهوية الرقمية",
    lead: "علامة · خطوط · أيقونات · واجهات",
    leaves: [
      { x: 1265, y: 588, w: 280, text: "علامة عربية مقروءة وتعمل بأحجام صغيرة" },
      { x: 1265, y: 644, w: 280, text: "خط قرآن واضح + خط واجهة متين بالعربية واللاتينية" },
      { x: 1265, y: 690, w: 280, text: "أيقونات وظيفية ورسوم تعليمية دقيقة" },
    ],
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

export function BrandStrategyMindMap() {
  return (
    <main className="qul-board" dir="rtl" lang="ar" aria-label="خريطة استراتيجية علامة قُلْ التجارية">
      <style>{`
        .qul-board {
          --paper: #fbfbf9;
          --ink: #18181b;
          --muted: #6e706f;
          --rule: #d9d9d3;
          position: relative;
          isolation: isolate;
          width: 1600px;
          height: 1050px;
          overflow: hidden;
          color: var(--ink);
           direction: rtl;
          background-color: var(--paper);
          background-image: radial-gradient(#d8d9d3 0.65px, transparent 0.65px);
          background-size: 18px 18px;
           font-family: 'Amiri', serif;
          box-sizing: border-box;
        }
        .qul-board *, .qul-board *::before, .qul-board *::after { box-sizing: border-box; }
        .qul-board::before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(90deg, rgba(251,251,249,.52), rgba(251,251,249,.12) 30%, rgba(251,251,249,.12) 70%, rgba(251,251,249,.52));
        }
        .q-header {
          height: 96px;
          padding: 24px 48px 20px;
          border-bottom: 1px solid #c9cac4;
          display: grid;
          grid-template-columns: 1fr 1.32fr 1fr;
          align-items: center;
          gap: 30px;
          background: rgba(251,251,249,.77);
           direction: rtl;
        }
        .q-header-item { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
        .q-header-item:nth-child(2) { text-align: center; }
         .q-header-item:nth-child(3) { text-align: left; }
        .q-overline {
          color: #787a77;
           font: 400 13px/1.25 'Amiri', serif;
           letter-spacing: 0;
        }
        .q-header-title {
           font-size: 16px;
          font-weight: 700;
           letter-spacing: 0;
          line-height: 1.35;
        }
        .q-map {
          position: relative;
          height: 732px;
          overflow: hidden;
        }
        .q-wiring {
          position: absolute;
          inset: 0;
          width: 1600px;
          height: 732px;
          overflow: visible;
          pointer-events: none;
        }
        .q-primary, .q-leaf, .q-hub {
          position: absolute;
          z-index: 2;
        }
        .q-primary {
           padding: 15px 20px 13px 17px;
          background: rgba(251,251,249,.9);
          border: 1px solid #d6d7d1;
          box-shadow: 0 3px 9px rgba(34,36,32,.035);
        }
        .q-primary::before {
          content: "";
          position: absolute;
          top: 12px;
          bottom: 12px;
           right: 0;
          width: 2px;
          background: var(--branch);
        }
        .q-primary-top {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 11px;
          color: #747672;
           font: 400 12px/1.2 'Amiri', serif;
           letter-spacing: 0;
        }
         .q-primary-index { color: var(--branch); font: 12px/1 'JetBrains Mono', monospace; direction: ltr; }
         .q-primary-title { font-size: 14px; font-weight: 700; letter-spacing: 0; }
        .q-primary-lead {
           font-family: 'Amiri', serif;
           font-size: 23px;
           line-height: 1.15;
           letter-spacing: 0;
        }
        .q-leaf {
          min-height: 39px;
           padding: 8px 14px 8px 11px;
          display: flex;
          align-items: center;
          background: rgba(251,251,249,.79);
           border-right: 1px solid var(--branch);
          color: #343532;
           font-size: 14px;
           line-height: 1.3;
           letter-spacing: 0;
        }
        .q-hub {
          left: 700px;
          top: 278px;
          width: 200px;
          height: 176px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: rgba(251,251,249,.96);
          border: 1px solid #bfc1ba;
          border-radius: 48% 52% 49% 51% / 52% 47% 53% 48%;
          box-shadow: 0 0 0 8px rgba(251,251,249,.35), 0 5px 18px rgba(34,36,32,.045);
        }
        .q-hub::after {
          content: "";
          position: absolute;
          inset: 7px;
          border: 1px solid rgba(167,169,161,.38);
          border-radius: 49% 51% 52% 48% / 46% 54% 48% 52%;
          pointer-events: none;
        }
        .q-hub-arabic {
          margin-top: -4px;
          font: 400 48px/.95 'Amiri', serif;
          direction: rtl;
        }
        .q-hub-latin {
          margin-top: 4px;
          font: 500 10px/1 'JetBrains Mono', monospace;
          letter-spacing: .26em;
           direction: ltr;
        }
        .q-hub-promise {
          margin-top: 10px;
          color: #666862;
           font: 400 19px/1 'Amiri', serif;
        }
        .q-hub-caption {
          position: absolute;
          bottom: -24px;
          color: #858781;
           font: 400 11px/1 'Amiri', serif;
           letter-spacing: 0;
          white-space: nowrap;
        }
        .q-keywords {
          height: 222px;
          border-top: 1px solid #c9cac4;
          padding: 17px 48px 22px;
          background: rgba(251,251,249,.92);
        }
        .q-keyword-heading {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 20px;
          margin-bottom: 17px;
        }
        .q-keyword-title {
           font-size: 17px;
          line-height: 1.2;
          font-weight: 700;
           letter-spacing: 0;
        }
        .q-keyword-context {
          color: #858781;
           font: 400 12px/1.2 'Amiri', serif;
           letter-spacing: 0;
        }
        .q-keyword-groups {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
           gap: 28px;
        }
        .q-keyword-group {
          padding-top: 10px;
          border-top: 1px solid #d8d9d3;
        }
        .q-keyword-group-title {
          margin-bottom: 9px;
          color: #71736f;
           font: 400 13px/1 'Amiri', serif;
           letter-spacing: 0;
        }
        .q-keyword-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 12px;
          row-gap: 7px;
        }
        .q-keyword {
          display: flex;
          gap: 8px;
          align-items: baseline;
          min-width: 0;
           font-size: 13px;
          line-height: 1.2;
          white-space: nowrap;
        }
        .q-keyword-num {
          color: #999b95;
          font: 9px/1 'JetBrains Mono', monospace;
          font-variant-numeric: tabular-nums;
           direction: ltr;
        }
        @media (max-width: 767px) {
          .qul-board { transform-origin: top left; }
        }
      `}</style>

      <header className="q-header">
        <div className="q-header-item">
          <span className="q-overline">المرحلة الأولى · خريطة استراتيجية العلامة واستخراج الكلمات</span>
        </div>
        <div className="q-header-item">
          <span className="q-overline">قُلْ — رفيق رقمي لإتقان تلاوة القرآن وأحكام التجويد</span>
          <span className="q-header-title">منهج شامل للتلاوة؛ لا درس واحد ولا هوية زخرفية جاهزة</span>
        </div>
        <div className="q-header-item">
          <span className="q-overline">مسودة للمراجعة · لا ألوان ولا اتجاه بصري معتمد بعد</span>
        </div>
      </header>

        <section className="q-map" aria-label="ستة فروع لاستراتيجية علامة قُلْ">
        <svg className="q-wiring" viewBox="0 0 1600 732" aria-hidden="true">
          <defs>
            {branches.map((branch) => (
              <marker
                key={`marker-${branch.id}`}
                id={`arrow-${branch.id}`}
                markerWidth="7"
                markerHeight="7"
                refX="6"
                refY="3.5"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M0,0 L7,3.5 L0,7" fill="none" stroke={branch.color} strokeWidth="1.1" />
              </marker>
            ))}
          </defs>
          {branches.map((branch, index) => {
            const isLeft = branch.side === "left";
            const primaryEdge = isLeft ? branch.x + branch.w : branch.x;
            const primaryCenterY = branch.y + branch.h / 2;
            const hubX = isLeft ? 707 : 893;
            const hubY = [315, 366, 417][index % 3] + (index > 2 ? 0 : 0);
            const primaryPath = isLeft
              ? `M ${hubX} ${hubY} C ${hubX - 40} ${hubY}, ${primaryEdge + 75} ${primaryCenterY}, ${primaryEdge} ${primaryCenterY}`
              : `M ${hubX} ${hubY} C ${hubX + 40} ${hubY}, ${primaryEdge - 75} ${primaryCenterY}, ${primaryEdge} ${primaryCenterY}`;
            return (
              <g key={`wires-${branch.id}`} fill="none" stroke={branch.color} strokeLinecap="round" strokeLinejoin="round">
                <path d={primaryPath} strokeWidth="1.35" opacity=".79" markerEnd={`url(#arrow-${branch.id})`} />
                {branch.leaves.map((leaf, leafIndex) => {
                  const leafCenterY = leaf.y + 19.5;
                  const startX = isLeft ? branch.x : branch.x + branch.w;
                  const endX = isLeft ? leaf.x + leaf.w : leaf.x;
                  const direction = isLeft ? -1 : 1;
                  const path = `M ${startX} ${primaryCenterY} C ${startX + direction * 35} ${primaryCenterY}, ${endX - direction * 42} ${leafCenterY}, ${endX} ${leafCenterY}`;
                  return (
                    <path
                      key={`${branch.id}-leaf-wire-${leafIndex}`}
                      d={path}
                      strokeWidth=".9"
                      opacity=".62"
                      markerEnd={`url(#arrow-${branch.id})`}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>

        {branches.map((branch) => (
          <div
            key={branch.id}
            className="q-primary"
            style={{
              left: branch.x,
              top: branch.y,
              width: branch.w,
              height: branch.h,
              "--branch": branch.color,
            } as CSSProperties}
          >
            <div className="q-primary-top">
              <span className="q-primary-index">{branch.number}</span>
              <span aria-hidden="true">/</span>
              <span className="q-primary-title">{branch.title}</span>
            </div>
            <div className="q-primary-lead">{branch.lead}</div>
          </div>
        ))}

        {branches.map((branch) =>
          branch.leaves.map((leaf, leafIndex) => (
            <div
              key={`${branch.id}-leaf-${leafIndex}`}
              className="q-leaf"
              style={{
                left: leaf.x,
                top: leaf.y,
                width: leaf.w,
                "--branch": branch.color,
              } as CSSProperties}
            >
              {leaf.text}
            </div>
          )),
        )}

        <div className="q-hub">
          <span className="q-hub-arabic">قُلْ</span>
          <span className="q-hub-latin">QUL</span>
          <span className="q-hub-promise">اقرأ بثقة وطمأنينة</span>
          <span className="q-hub-caption">جوهر التجربة</span>
        </div>
      </section>

      <section className="q-keywords" aria-label="عشرون كلمة مفتاحية مقترحة للمراجعة">
        <div className="q-keyword-heading">
          <h2 className="q-keyword-title">٢٠ كلمة مفتاحية — مسودة للنقاش والتعديل</h2>
          <span className="q-keyword-context">من استراتيجية المنتج إلى البحث عن الهوية الرقمية</span>
        </div>
        <div className="q-keyword-groups">
          {keywordGroups.map((group, groupIndex) => (
            <div className="q-keyword-group" key={group.title}>
              <div className="q-keyword-group-title">{group.title}</div>
              <div className="q-keyword-list">
                {group.words.map((word, wordIndex) => {
                  const number = String(groupIndex * 5 + wordIndex + 1).padStart(2, "0");
                  return (
                    <div className="q-keyword" key={word}>
                      <span className="q-keyword-num">{number}</span>
                      <span>{word}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
