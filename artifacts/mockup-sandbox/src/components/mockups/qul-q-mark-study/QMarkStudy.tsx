import "./q-mark-study.css";

type MarkVariant = "orbit" | "open" | "echo";

const variants: Array<{
  id: MarkVariant;
  number: string;
  name: string;
  idea: string;
  strength: string;
  watch: string;
}> = [
  {
    id: "orbit",
    number: "01",
    name: "Orbit · listening dots",
    idea: "A complete Q with two dots moving toward the opening.",
    strength: "Recognizable letterform; clear even at small sizes.",
    watch: "Dots may feel like decoration unless the spacing is intentional.",
  },
  {
    id: "open",
    number: "02",
    name: "Open · attentive Q",
    idea: "An open ring lets two listening dots enter the letter.",
    strength: "The opening suggests attention rather than playback alone.",
    watch: "A broken ring may become less recognizable at 24 px.",
  },
  {
    id: "echo",
    number: "03",
    name: "Echo · sound inside the Q",
    idea: "A small paired echo sits in the counter of the Q.",
    strength: "Connects the mark to the listening-first idea.",
    watch: "The interior detail needs careful reduction for app icons.",
  },
];

function QMark({ variant, size = 100, inverse = false }: { variant: MarkVariant; size?: number; inverse?: boolean }) {
  const stroke = inverse ? "#EDF4EC" : "#2A766A";
  const accent = inverse ? "#E5A24A" : "#D39A4B";
  const ink = inverse ? "#EDF4EC" : "#203C4A";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="QUL listening mark" role="img">
      {variant === "orbit" && (
        <>
          <circle cx="46" cy="53" r="31" fill="none" stroke={stroke} strokeWidth="7" />
          <path d="M60 73 L82 91" fill="none" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
          <circle cx="66" cy="18" r="5" fill={accent} />
          <circle cx="82" cy="29" r="4" fill={ink} />
        </>
      )}
      {variant === "open" && (
        <>
          <path d="M69 25 A31 31 0 1 0 77 64" fill="none" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
          <path d="M58 65 L82 87" fill="none" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
          <circle cx="73" cy="17" r="5" fill={accent} />
          <circle cx="87" cy="27" r="4" fill={ink} />
        </>
      )}
      {variant === "echo" && (
        <>
          <circle cx="46" cy="53" r="31" fill="none" stroke={stroke} strokeWidth="7" />
          <path d="M60 73 L82 91" fill="none" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
          <circle cx="44" cy="46" r="4" fill={accent} />
          <circle cx="56" cy="56" r="3.5" fill={ink} />
          <path d="M50 43 Q62 50 59 64" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity=".75" />
        </>
      )}
    </svg>
  );
}

function MiniLockup({ variant }: { variant: MarkVariant }) {
  return (
    <div className="qm-lockup">
      <span className="qm-lockup-mark"><QMark variant={variant} size={42} /></span>
      <div><b>QUL</b><span lang="ar" dir="rtl">قُلْ</span></div>
    </div>
  );
}

function ScaleTests({ variant }: { variant: MarkVariant }) {
  return (
    <div className="qm-scale-tests">
      {[24, 48].map((size) => (
        <div className="qm-scale-test" key={size}>
          <span className="qm-size-label">{size}px</span>
          <div className="qm-light-tile"><QMark variant={variant} size={size} /></div>
          <div className="qm-dark-tile"><QMark variant={variant} size={size} inverse /></div>
        </div>
      ))}
    </div>
  );
}

function PracticePlacement({ variant }: { variant: MarkVariant }) {
  return (
    <div className="qm-placement">
      <div className="qm-app-header"><MiniLockup variant={variant} /><span>العربية</span></div>
      <div className="qm-practice-control"><span className="qm-play">▶</span><span><b>Listen to this chapter example</b><small>Chapter 05 · Ghunnah</small></span><span className="qm-repeat">↻</span></div>
      <small className="qm-placement-note">The mark sits beside the curriculum and practice actions without replacing the QUL name.</small>
    </div>
  );
}

export function QMarkStudy() {
  return (
    <main className="qm-board" dir="ltr" lang="en">
      <header className="qm-header">
        <div className="qm-brand"><QMark variant="orbit" size={38} /><div><b>QUL</b><span>RECITATION, LEARNED WITH CARE <i lang="ar" dir="rtl">· قُلْ</i></span></div></div>
        <div className="qm-state"><small>LOGO MARK STUDY · EXPLORATION ONLY</small><b>Selected motif: Q + two listening dots</b></div>
      </header>
      <div className="qm-context"><b>Chosen foundations</b><span>English-led, Arabic-rooted</span><i /><span>Audio-first · Listen → Notice → Practice</span><i /><span>Complete nine-chapter curriculum</span><b className="qm-not-final">No mark is approved yet</b></div>
      <section className="qm-intro">
        <div><small>FOCUSED REFINEMENT · NOT A NEW BRAND DIRECTION</small><h1>Can a simple Q hold the listening idea?</h1><p>Three constructions test the same motif. The QUL wordmark and Arabic <span lang="ar" dir="rtl">قُلْ</span> lockup stay consistent so we can judge the mark, not a different identity each time.</p></div>
        <div className="qm-principles"><b>What the mark must do</b><span>Read as Q at 24 px</span><span>Keep two dots visible without looking like generic audio</span><span>Work beside QUL and <span lang="ar" dir="rtl">قُلْ</span></span></div>
      </section>
      <section className="qm-variants">
        <div className="qm-section-title"><div><small>THREE GEOMETRY STUDIES · SAME COLOR AND TYPOGRAPHY</small><h2>Compare the construction at actual app-mark sizes.</h2></div><span>Light and dark backgrounds</span></div>
        <div className="qm-variant-grid">
          {variants.map((variant) => (
            <article className={`qm-variant qm-${variant.id}`} key={variant.id}>
              <header><span>{variant.number}</span><div><b>{variant.name}</b><small>{variant.idea}</small></div></header>
              <div className="qm-hero-mark">
                <div className="qm-large-tile qm-large-light"><QMark variant={variant.id} size={128} /><small>128 px · light</small></div>
                <div className="qm-large-tile qm-large-dark"><QMark variant={variant.id} size={128} inverse /><small>128 px · dark</small></div>
                <MiniLockup variant={variant.id} />
              </div>
              <ScaleTests variant={variant.id} />
              <div className="qm-notes"><p><b>Potential:</b> {variant.strength}</p><p><b>Check:</b> {variant.watch}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="qm-application">
        <div className="qm-section-title"><div><small>BRAND IN PRODUCT · CHAPTER-BASED AUDIO PRACTICE</small><h2>Does the mark make sense outside the logo?</h2></div><span>Example use, not final screen design</span></div>
        <div className="qm-application-grid">
          {variants.map((variant) => <article key={variant.id}><div className="qm-app-caption"><b>{variant.number} · {variant.name}</b><span>header + audio action</span></div><PracticePlacement variant={variant.id} /></article>)}
        </div>
      </section>
      <footer className="qm-footer"><b>Decision still open:</b><span>which construction feels unmistakably QUL?</span><i/><span>which one remains clear when reduced?</span><i/><span>does it support the nine-chapter product, rather than define it as only an audio tool?</span></footer>
    </main>
  );
}
