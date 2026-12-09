import "./qul-logo-lockups.css";

type LockupProps = {
  bilingual?: boolean;
  vertical?: boolean;
};

function QulMark() {
  return (
    <span className="ql-mark" aria-label="QUL mark: green badge, white Q, two yellow dots">
      <b>Q</b>
      <i />
      <i />
    </span>
  );
}

function Lockup({ bilingual = false, vertical = false }: LockupProps) {
  return (
    <div className={`ql-lockup${vertical ? " ql-vertical" : " ql-horizontal"}${bilingual ? " ql-bilingual" : ""}`}>
      <QulMark />
      <span className="ql-word-stack">
        {bilingual && <span className="ql-arabic" lang="ar" dir="rtl">قُلْ</span>}
        <span className="ql-wordmark">QUL</span>
      </span>
    </div>
  );
}

const options = [
  { number: "01", title: "English · horizontal", note: "Mark leads · wordmark follows", bilingual: false, vertical: false },
  { number: "02", title: "English · vertical", note: "Mark above · wordmark below", bilingual: false, vertical: true },
  { number: "03", title: "Bilingual · horizontal", note: "Arabic above English · mark leads", bilingual: true, vertical: false },
  { number: "04", title: "Bilingual · vertical", note: "Arabic above English · mark above", bilingual: true, vertical: true },
];

export function QulLogoLockups() {
  return (
    <main className="ql-board" lang="en">
      <header className="ql-header">
        <div className="ql-heading">
          <div className="ql-eyebrow"><span>QUL / IDENTITY STUDY</span><i /></div>
          <h1>One name.<br /><em>Four arrangements.</em></h1>
          <p>A focused comparison of English-led and bilingual lockups for an Arabic-rooted recitation companion.</p>
        </div>
        <aside className="ql-status">
          <span className="ql-status-mark"><i /></span>
          <div>
            <small>STATUS · EXPLORATORY</small>
            <b>No final lockup approved</b>
          </div>
        </aside>
      </header>

      <section className="ql-study" aria-label="Four QUL logo lockup arrangements">
        <div className="ql-study-top">
          <span>LOCKUP COMPARISON</span>
          <span>FIXED MARK · #397A69 / #D39A4B</span>
        </div>
        <div className="ql-options">
          {options.map((option) => (
            <article className={`ql-option${option.bilingual ? " is-bilingual" : ""}`} key={option.number}>
              <div className="ql-option-meta">
                <span>{option.number}</span>
                <small>{option.bilingual ? "EN + AR" : "EN ONLY"}</small>
              </div>
              <div className="ql-stage">
                <Lockup bilingual={option.bilingual} vertical={option.vertical} />
                <span className={`ql-axis ${option.vertical ? "ql-axis-vertical" : ""}`} aria-hidden="true" />
              </div>
              <div className="ql-option-caption">
                <h2>{option.title}</h2>
                <p>{option.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ql-notes" aria-label="Design notes">
        <div className="ql-note ql-note-type">
          <span className="ql-note-index">A</span>
          <div>
            <small>TYPE PAIRING</small>
            <p><b>Space Grotesk</b> with <b>IBM Plex Sans Arabic.</b> Related in weight and width; Arabic remains a distinct script, not decoration.</p>
          </div>
        </div>
        <div className="ql-note ql-note-spacing">
          <span className="ql-note-index">B</span>
          <div>
            <small>WORDMARK FIT</small>
            <p>QUL is optically tightened as a unit. Letter spacing is tuned for the joins and open counters to read balanced, not mechanical.</p>
          </div>
        </div>
        <div className="ql-note ql-note-mark">
          <span className="ql-note-index">C</span>
          <div>
            <small>MARK HELD CONSTANT</small>
            <p>Solid green badge, white Q, two yellow listening dots. No outer stroke; unchanged across all four arrangements.</p>
          </div>
        </div>
      </section>
      <footer className="ql-footer">
        <span>QUL · ENGLISH-LED, ARABIC-ROOTED</span>
        <span>STUDY ONLY <i /> NOT A FINAL APPROVAL</span>
      </footer>
    </main>
  );
}
