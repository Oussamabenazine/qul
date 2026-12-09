import "./speech-q-study.css";

type SpeechMarkVariant = "outline" | "filled" | "filled-dots";

const studies: Array<{
  id: SpeechMarkVariant;
  number: string;
  title: string;
  concept: string;
  benefit: string;
  question: string;
}> = [
  {
    id: "outline",
    number: "01",
    title: "Stage 05 · outline reference",
    concept: "Speech-shaped outline, green Q, two accent dots.",
    benefit: "Light and familiar; the speech form stays open.",
    question: "Does the outline still feel strong as an app mark?",
  },
  {
    id: "filled",
    number: "02",
    title: "Filled · no dots",
    concept: "Solid speech shape with a white Q as the open space.",
    benefit: "Bold and immediate; fewer details at small sizes.",
    question: "Does removing the dots make the mark clearer?",
  },
  {
    id: "filled-dots",
    number: "03",
    title: "Filled · two dots",
    concept: "Solid speech shape, white Q, and two listening dots.",
    benefit: "Keeps the speech cue while adding a sound signal.",
    question: "Do the dots add meaning or compete with the Q?",
  },
];

function SpeechMark({ variant, size = 100, dark = false }: { variant: SpeechMarkVariant; size?: number; dark?: boolean }) {
  const isOutline = variant === "outline";
  const showDots = variant !== "filled";
  const bg = dark ? "#203C4A" : "#2A766A";
  const qColor = isOutline ? "#2A766A" : "#FFFFFF";
  const dotColor = dark ? "#E5A24A" : "#D39A4B";

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Speech-shaped QUL mark" role="img">
      <path
        d="M24 13 H73 C81 13 87 19 87 27 V62 C87 70 81 76 73 76 H49 L29 90 V76 H24 C16 76 10 70 10 62 V27 C10 19 16 13 24 13 Z"
        fill={isOutline ? "none" : bg}
        stroke={isOutline ? "#2A766A" : bg}
        strokeWidth={isOutline ? "5" : "1"}
        strokeLinejoin="round"
      />
      <text
        x="47"
        y="65"
        textAnchor="middle"
        fill={qColor}
        fontFamily="Space Grotesk, sans-serif"
        fontSize="51"
        fontWeight="700"
        letterSpacing="-5"
      >
        Q
      </text>
      {showDots && (
        <>
          <circle cx="69" cy="23" r="4.2" fill={dotColor} />
          <circle cx="79" cy="31" r="3.2" fill={isOutline ? "#203C4A" : dotColor} />
        </>
      )}
    </svg>
  );
}

function SizeTests({ variant }: { variant: SpeechMarkVariant }) {
  return (
    <div className="sq-size-tests">
      {[24, 48].map((size) => (
        <div className="sq-size-row" key={size}>
          <b>{size}px</b>
          <div className="sq-sample-light"><SpeechMark variant={variant} size={size} /></div>
          <div className="sq-sample-dark"><SpeechMark variant={variant} size={size} dark /></div>
        </div>
      ))}
    </div>
  );
}

function Lockup({ variant }: { variant: SpeechMarkVariant }) {
  return (
    <div className="sq-lockup">
      <SpeechMark variant={variant} size={46} />
      <div><b>QUL</b><span lang="ar" dir="rtl">قُلْ</span></div>
    </div>
  );
}

export function SpeechQStudy() {
  return (
    <main className="sq-board" dir="ltr" lang="en">
      <header className="sq-header">
        <div className="sq-brand"><SpeechMark variant="outline" size={38} /><div><b>QUL</b><span>RECITATION, LEARNED WITH CARE <i lang="ar" dir="rtl">· قُلْ</i></span></div></div>
        <div className="sq-status"><small>BRAND STUDY · EXPLORATION ONLY</small><b>Starting point: the Stage 05 speech-shaped Q</b></div>
      </header>
      <div className="sq-status-line"><b>Kept:</b><span>English-led · Arabic-rooted</span><i/><span>Audio-first · nine-chapter curriculum</span><b className="sq-not-final">No final logo selected</b></div>
      <section className="sq-intro">
        <div><small>THE MARK YOU PREFERRED</small><h1>A speech shape around the Q.</h1><p>QUL carries the idea of saying and recitation. Keep the speech-shaped outline from the header mark, test a filled silhouette with a white Q, then decide whether two dots help or distract.</p></div>
        <aside><b>Scope of this round</b><span>Brand mark, dots, app-icon legibility, and bilingual lockup only.</span><span>The Stage 05 product-UI treatment is held as the reference for later.</span></aside>
      </section>
      <section className="sq-comparison">
        <div className="sq-heading"><div><small>ONE SHAPE · TWO FILL TREATMENTS · DOTS ON/OFF</small><h2>Compare the mark at real mobile-icon sizes.</h2></div><span>24 px · 48 px · 128 px · light + dark</span></div>
        <div className="sq-study-grid">
          {studies.map((study) => (
            <article className={`sq-study sq-${study.id}`} key={study.id}>
              <header><span>{study.number}</span><div><b>{study.title}</b><small>{study.concept}</small></div></header>
              <div className="sq-large-comparison">
                <div className="sq-big-tile sq-light-tile"><SpeechMark variant={study.id} size={128} /><small>128 px · light</small></div>
                <div className="sq-big-tile sq-dark-tile"><SpeechMark variant={study.id} size={128} dark /><small>128 px · dark</small></div>
              </div>
              <SizeTests variant={study.id} />
              <div className="sq-lockup-block"><small>WORDMARK RELATIONSHIP · QUL + قُلْ</small><Lockup variant={study.id} /></div>
              <div className="sq-study-note"><p><b>Potential:</b> {study.benefit}</p><p><b>Review:</b> {study.question}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="sq-brand-rules">
        <div><b>Keep the mark connected to the name</b><span>QUL leads in English; قُلْ stays paired as the Arabic source.</span></div>
        <div><b>Let the dots earn their place</b><span>They should clarify speech or listening, not become extra decoration.</span></div>
        <div><b>Return to UI after identity</b><span>Reuse the Stage 05 screen-element treatment when product UI work resumes.</span></div>
      </section>
      <footer className="sq-footer"><b>Still exploratory:</b><span>the Q speech mark is a preferred starting point; neither the filled badge nor the dot treatment is approved yet.</span></footer>
    </main>
  );
}
