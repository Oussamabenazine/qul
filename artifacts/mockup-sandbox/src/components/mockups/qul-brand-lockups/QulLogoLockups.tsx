import "./qul-logo-lockups.css";

type LockupProps = { vertical?: boolean };

function QulMark() {
  return (
    <span className="ql-mark" aria-label="QUL mark: green badge, white Q, two yellow dots">
      <b>Q</b>
      <i />
      <i />
    </span>
  );
}

function Lockup({ vertical = false }: LockupProps) {
  return (
    <div className={`ql-lockup${vertical ? " ql-vertical" : " ql-horizontal"}`}>
      <QulMark />
      <span className="ql-wordmark">QUL</span>
    </div>
  );
}

const options = [
  { number: "01", title: "Horizontal lockup", note: "Mark leads · wordmark follows", vertical: false },
  { number: "02", title: "Vertical lockup", note: "Mark above · wordmark below", vertical: true },
];

export function QulLogoLockups() {
  return (
    <main className="ql-board" lang="en">
      <header className="ql-header">
        <div className="ql-heading">
          <div className="ql-eyebrow"><span>QUL / IDENTITY STUDY</span><i /></div>
          <h1>One name.<br /><em>Two arrangements.</em></h1>
          <p>A focused comparison of the QUL English wordmark in two clear, considered arrangements.</p>
        </div>
        <aside className="ql-status">
          <span className="ql-status-mark"><i /></span>
          <div>
            <small>STATUS · EXPLORATORY</small>
            <b>No final lockup approved</b>
          </div>
        </aside>
      </header>

        <section className="ql-study" aria-label="Two English QUL logo lockup arrangements">
        <div className="ql-study-top">
          <span>LOCKUP COMPARISON</span>
          <span>FIXED MARK · #397A69 / #D39A4B</span>
        </div>
        <div className="ql-options">
          {options.map((option) => (
            <article className="ql-option" key={option.number}>
              <div className="ql-option-meta">
                <span>{option.number}</span>
                <small>ENGLISH ONLY</small>
              </div>
              <div className="ql-stage">
                <Lockup vertical={option.vertical} />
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
            <small>WORDMARK TYPE</small>
            <p><b>Space Grotesk</b> gives QUL a clear, contemporary voice with enough character to feel considered rather than generic.</p>
          </div>
        </div>
        <div className="ql-note ql-note-spacing">
          <span className="ql-note-index">B</span>
          <div>
            <small>WORDMARK FIT</small>
            <p>QUL is tightened as a unit, while preserving open counters and enough air between letters to stay balanced.</p>
          </div>
        </div>
        <div className="ql-note ql-note-mark">
          <span className="ql-note-index">C</span>
          <div>
            <small>MARK HELD CONSTANT</small>
            <p>Solid green badge, white Q, two yellow listening dots. The Q is centered in the badge; the mark stays unchanged across both arrangements.</p>
          </div>
        </div>
      </section>
      <footer className="ql-footer">
        <span>QUL · ENGLISH WORDMARK STUDY</span>
        <span>STUDY ONLY <i /> NOT A FINAL APPROVAL</span>
      </footer>
    </main>
  );
}
