import "./qul-logo-lockups.css";

type LockupProps = { size?: "master" | "medium" | "small" | "micro" };

function QulMark() {
  return (
    <span className="ql-mark" aria-label="QUL mark: green badge, white Q, two yellow dots">
      <b>Q</b>
      <i />
      <i />
    </span>
  );
}

function Lockup({ size = "master" }: LockupProps) {
  return (
    <div className={`ql-lockup ql-size-${size}`}>
      <QulMark />
      <span className="ql-wordmark">QUL</span>
    </div>
  );
}

const sizeChecks = [
  { size: "medium" as const, badge: "40 px", context: "Compact navigation" },
  { size: "small" as const, badge: "32 px", context: "Dense interface" },
  { size: "micro" as const, badge: "24 px", context: "Smallest check" },
];

export function QulLogoLockups() {
  return (
    <main className="ql-board" lang="en">
      <header className="ql-header">
        <div className="ql-heading">
          <div className="ql-eyebrow"><span>QUL / IDENTITY STUDY</span><i /></div>
          <h1>One name.<br /><em>One arrangement.</em></h1>
          <p>The horizontal English lockup leads. A few smaller proofs check that the same mark stays legible as it scales down.</p>
        </div>
        <aside className="ql-status">
          <span className="ql-status-mark"><i /></span>
          <div>
            <small>STATUS · EXPLORATORY</small>
            <b>No final lockup approved</b>
          </div>
        </aside>
      </header>

      <section className="ql-study" aria-label="QUL horizontal English lockup study">
        <div className="ql-study-top">
          <span>MASTER LOCKUP · HORIZONTAL</span>
          <span>PREFERRED DIRECTION · EXPLORATORY</span>
        </div>
        <article className="ql-master">
          <div className="ql-master-stage">
            <Lockup />
            <span className="ql-axis" aria-hidden="true" />
          </div>
          <div className="ql-master-caption">
            <div><small>01 / MASTER</small><h2>Mark leads. QUL follows.</h2></div>
            <p>Solid green badge · white Q · two yellow dots<br />Tightened wordmark · no outer stroke</p>
          </div>
        </article>
      </section>

      <section className="ql-scale" aria-label="Smaller horizontal lockup size checks">
        <div className="ql-scale-heading">
          <div><small>02 / SIZE CHECK</small><h2>One lockup, scaled down.</h2></div>
          <p>Same horizontal relationship throughout.<br />No alternate arrangements.</p>
        </div>
        <div className="ql-scale-row">
          {sizeChecks.map((sample) => (
            <article className="ql-size-sample" key={sample.size}>
              <div className="ql-size-stage"><Lockup size={sample.size} /></div>
              <div className="ql-size-caption"><b>{sample.badge}</b><span>{sample.context}</span></div>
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
            <p>QUL is optically tightened, while preserving open counters and enough air between letters to stay balanced.</p>
          </div>
        </div>
        <div className="ql-note ql-note-mark">
          <span className="ql-note-index">C</span>
          <div>
            <small>MARK HELD CONSTANT</small>
            <p>Solid green badge, geometrically centered white Q, two fixed yellow listening dots, and no outer stroke.</p>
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
