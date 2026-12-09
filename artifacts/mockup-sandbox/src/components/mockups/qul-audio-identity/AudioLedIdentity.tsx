import "./audio-identity.css";

export const chapters = [
  "Makharij", "Sifat", "Nun Sakinah", "Mim Sakinah", "Ghunnah",
  "Al-Mudud", "Tafkhim & Tarqiq", "Al-Qalqalah", "Al-Waqf & Ibtida’",
];

function MarkGlyph({ mode = "q" }: { mode?: "q" | "arabic" | "path" }) {
  if (mode === "arabic") {
    return <span className="ai-mark ai-mark-ar" aria-label="قُلْ">قُلْ<i /><i /></span>;
  }
  if (mode === "path") {
    return <span className="ai-mark ai-mark-path" aria-label="QUL chapter path"><i /><i /><i /><b /></span>;
  }
  return <span className="ai-mark ai-mark-q" aria-label="QUL"><b>Q</b><i /><i /></span>;
}

export function ResonanceIllustration() {
  return (
    <svg className="ai-resonance" viewBox="0 0 430 185" role="img" aria-label="Listen, notice, practice, and continue through a Tajweed chapter">
      <path d="M64 96 C110 96 106 54 158 54 S204 135 254 135 S310 80 366 80" fill="none" stroke="#4B8B7A" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 8" />
      <circle cx="78" cy="96" r="46" fill="#DFEEE5" />
      <circle cx="78" cy="96" r="31" fill="#FAFCF8" stroke="#397A69" strokeWidth="2" />
      <path d="M70 81 L70 111 L94 96 Z" fill="#397A69" />
      <circle cx="215" cy="96" r="56" fill="#F7E9D3" />
      <circle cx="215" cy="96" r="39" fill="#FFFDF8" stroke="#D39A4B" strokeWidth="2" />
      <path d="M194 96 H236 M215 75 V117" stroke="#D39A4B" strokeWidth="1.5" strokeLinecap="round" opacity=".65" />
      <text x="215" y="109" textAnchor="middle" fontSize="32" fontFamily="Amiri,serif" fill="#254C41">غ</text>
      <circle cx="352" cy="96" r="46" fill="#E6EAF3" />
      <circle cx="352" cy="96" r="31" fill="#FBFCFF" stroke="#5B6683" strokeWidth="2" />
      <path d="M339 97 L349 107 L367 86" fill="none" stroke="#5B6683" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="78" y="163" textAnchor="middle" fontSize="9" fontFamily="DM Sans,sans-serif" fill="#62756C">LISTEN</text>
      <text x="215" y="174" textAnchor="middle" fontSize="9" fontFamily="DM Sans,sans-serif" fill="#62756C">NOTICE THE RULE</text>
      <text x="352" y="163" textAnchor="middle" fontSize="9" fontFamily="DM Sans,sans-serif" fill="#62756C">PRACTICE</text>
    </svg>
  );
}

export function AudioWave() {
  return <div className="ai-wave" aria-label="Example audio waveform">{[11,18,25,14,29,22,35,17,24,32,15,27,37,20,12,26,33,18,24,14,30,20,11,25,34].map((h, i) => <i key={i} style={{height:h}} />)}</div>;
}

export function PracticeScreen() {
  return (
    <div className="ai-phone ai-practice-phone">
      <div className="ai-phone-bar"><span>←</span><b>CHAPTER 05 · GHUNNAH</b><span>•••</span></div>
      <div className="ai-chapter-progress"><span className="ai-chapter-active">05</span><i /><span>06</span><i /><span>07</span><small>of 09 chapters</small></div>
      <div className="ai-practice-title"><small>GUIDED PRACTICE · 2 OF 4</small><h4>Listen for the held sound.</h4><p>In this chapter, notice how Ghunnah is carried through the nasal passage.</p></div>
      <div className="ai-ayah" dir="rtl" lang="ar"><small>AL-BAQARAH · 153</small><p>إِنَّ اللَّهَ مَعَ الصَّابِرِينَ</p><span>Quranic text stays Arabic and RTL in both interfaces</span></div>
      <div className="ai-listen-prompt"><b>What to notice</b><span>Hold the nasal sound for two counts, without forcing it.</span></div>
      <div className="ai-player">
        <div className="ai-player-meta"><b>Listen to the example</b><span>01 / 03</span></div>
        <AudioWave />
        <div className="ai-player-actions"><button>Replay</button><button className="ai-play">▶</button><button>Next example</button><span>0.75×</span></div>
      </div>
      <div className="ai-practice-bottom"><button>Try this chapter <b>●</b></button><small>Private practice · no score</small></div>
    </div>
  );
}

export function QuizScreen() {
  return (
    <div className="ai-phone ai-quiz-phone">
      <div className="ai-phone-bar"><span>←</span><b>TAJWEED QUIZ · 01—09</b><span>•••</span></div>
      <div className="ai-quiz-heading"><small>CHOOSE A CHAPTER</small><h4>Quiz what you’ve explored.</h4><p>Each chapter has its own questions and explanations.</p></div>
      <div className="ai-quiz-chapter-grid">
        {chapters.map((chapter,index)=><span className={index===4?"selected":""} key={chapter}><i>{String(index+1).padStart(2,"0")}</i>{chapter}</span>)}
      </div>
      <div className="ai-quiz-question">
        <div><small>CHAPTER 05 · QUESTION 1 / 5</small><span>01:12</span></div>
        <b>What should you notice when listening for Ghunnah?</b>
        <button className="ai-answer">A sustained nasal sound <i>✓</i></button>
        <button className="ai-answer">A short stop in the sound</button>
        <button className="ai-answer">A change in vowel length</button>
      </div>
      <div className="ai-quiz-feedback"><b>Why this matters</b><span>Explore the lesson or replay the example before continuing.</span></div>
    </div>
  );
}

export function AudioLedIdentity() {
  return (
    <main className="ai-board" dir="ltr" lang="en">
      <header className="ai-header">
        <div className="ai-brand"><MarkGlyph /><div><b>QUL</b><span>RECITATION, LEARNED WITH CARE <i lang="ar" dir="rtl">· قُلْ</i></span></div></div>
        <div className="ai-stage"><small>EXPLORATION · NOT A CONFIRMED BRAND</small><b>Current preference: Listen · Notice · Practice</b></div>
      </header>
      <div className="ai-status"><b>Chosen inputs:</b><span>English-led hierarchy</span><i/><span>Middle / audio-first concept</span><i/><span>Nine-chapter curriculum</span><b className="ai-unapproved">Still open: logo · colors · type · icons · illustration system</b></div>
      <section className="ai-thesis">
        <div className="ai-thesis-copy">
          <small>THE PRODUCT PROMISE</small>
          <h1>Hear the rule.<br /><span>Practice it with understanding.</span></h1>
          <p>QUL is an English-led, Arabic-rooted companion for the complete nine-chapter Hafs ‘an ‘Asim Tajweed curriculum. Audio supports every chapter; it does not replace the chapter structure.</p>
          <div className="ai-tags"><span>9 Tajweed chapters</span><span>Chapter-led Guided Practice</span><span>Chapter-based Quiz</span></div>
        </div>
        <div className="ai-illustration-card"><small>A REPEATABLE LEARNING RHYTHM</small><ResonanceIllustration /><p>Listen → notice one rule → practice → continue through the chapter</p></div>
      </section>
      <section className="ai-identity">
        <div className="ai-section-head"><div><small>BRAND ELEMENTS · TESTED AGAINST THE PRODUCT</small><h2>Build an audio identity that still belongs to Tajweed.</h2></div><span>Exploratory, not final</span></div>
        <div className="ai-identity-grid">
          <article className="ai-identity-card ai-wordmark-card">
            <small>WORDMARK + APP MARK</small>
            <div className="ai-lockup"><MarkGlyph /><div><b>QUL</b><span>قُلْ</span></div></div>
            <div className="ai-mark-options">
              <div><MarkGlyph mode="q" /><small>01 · Q-form + two listening dots</small></div>
              <div><MarkGlyph mode="arabic" /><small>02 · Arabic name as the mark</small></div>
              <div><MarkGlyph mode="path" /><small>03 · Three-step practice path</small></div>
            </div>
            <p><b>Recommended to test first:</b> QUL wordmark leads in English; the Arabic name remains paired with it. Avoid a generic waveform as the whole logo.</p>
          </article>
          <article className="ai-identity-card">
            <small>COLOR · SOUND WITH MEANING</small>
            <div className="ai-palette"><i style={{background:"#203C4A"}}/><i style={{background:"#397A69"}}/><i style={{background:"#F5F1E7"}}/><i style={{background:"#D39A4B"}}/><i style={{background:"#D97961"}}/><i style={{background:"#69718F"}}/></div>
            <div className="ai-color-roles"><span>Trust</span><span>Learning</span><span>Reading surface</span><span>Focus</span><span>Warm feedback</span><span>Reflection</span></div>
            <p>Use color to distinguish listening, attention, and feedback. Never make color the only way to identify a Tajweed rule.</p>
          </article>
          <article className="ai-identity-card">
            <small>TYPE · TWO LANGUAGES, ONE PRODUCT</small>
            <div className="ai-type-pair"><div><b>QUL</b><small>Space Grotesk · English UI</small></div><div lang="ar" dir="rtl"><b>قُلْ</b><small>IBM Plex Sans Arabic · interface</small></div></div>
            <div className="ai-quran-specimen" lang="ar" dir="rtl">إِنَّ اللَّهَ مَعَ الصَّابِرِينَ<small>Amiri · Al-Baqarah 2:153 · always RTL</small></div>
            <p>Keep Quran text distinct from interface typography; preserve Arabic script and diacritics in English UI.</p>
          </article>
          <article className="ai-identity-card">
            <small>ICON + ILLUSTRATION LANGUAGE</small>
            <div className="ai-icon-family"><span>▶</span><span>↻</span><span>●</span><span>◷</span><span>✓</span></div>
            <div className="ai-icon-labels"><span>Listen</span><span>Repeat</span><span>Record</span><span>Chapter</span><span>Review</span></div>
            <div className="ai-illustration-rule"><ResonanceIllustration /></div>
            <p>Soft geometric teaching diagrams show sound, articulation, or a learning step—never decorative audio squiggles.</p>
          </article>
        </div>
      </section>
      <section className="ai-product">
        <div className="ai-section-head"><div><small>THE VISUAL IDENTITY IN THE MIDDLE DIRECTION</small><h2>Practice and quiz both belong to the selected chapter.</h2></div><span>Example: Chapter 05 · Ghunnah</span></div>
        <div className="ai-product-grid">
          <article className="ai-screen-card"><div className="ai-screen-title"><span>01</span><div><b>Guided Practice · Chapter 05</b><small>Listen to an example, notice the rule, then practice.</small></div></div><PracticeScreen /></article>
          <div className="ai-chapter-rail">
            <small>THE SAME 9-CHAPTER STRUCTURE</small>
            <div className="ai-rail-list">{chapters.map((chapter,index)=><div className={index===4?"active":""} key={chapter}><i>{String(index+1).padStart(2,"0")}</i><span>{chapter}</span><b>{index===4?"●":"›"}</b></div>)}</div>
            <p>Confusing letter contrasts such as ق / ك can appear inside the relevant chapter as optional precision practice—not as the curriculum or the brand promise.</p>
          </div>
          <article className="ai-screen-card"><div className="ai-screen-title"><span>02</span><div><b>Quiz · same chapter</b><small>Questions, explanations, and lesson links stay together.</small></div></div><QuizScreen /></article>
        </div>
      </section>
      <footer className="ai-footer"><b>Keep the product unmistakable:</b><span>Full curriculum first</span><i/><span>Audio in service of learning</span><i/><span>English-led, Arabic-rooted</span><i/><span>Every chapter can be explored more deeply</span></footer>
    </main>
  );
}
