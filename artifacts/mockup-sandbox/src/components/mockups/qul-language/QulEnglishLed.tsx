import "./english-led.css";

function QulMark({ small = false }: { small?: boolean }) {
  return (
    <span className={`el-mark${small ? " el-mark-small" : ""}`} aria-label="QUL, قُلْ">
      <b>Q</b><i /><i />
    </span>
  );
}

function SoundIllustration() {
  return (
    <svg className="el-sound-illustration" viewBox="0 0 390 185" role="img" aria-label="Illustration of listening, noticing, and practicing">
      <path d="M24 119 C79 119 75 67 128 67 S178 137 226 137 S282 86 342 86" fill="none" stroke="#2A766A" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 8" />
      <circle cx="77" cy="94" r="42" fill="#DDECE4" />
      <circle cx="77" cy="94" r="29" fill="#F8F5EA" stroke="#2A766A" strokeWidth="2" />
      <path d="M69 78 L69 110 L94 94 Z" fill="#2A766A" />
      <circle cx="191" cy="104" r="51" fill="#FAE8D3" />
      <circle cx="191" cy="104" r="34" fill="#FFFDF7" stroke="#D89145" strokeWidth="2" />
      <text x="191" y="116" textAnchor="middle" fontSize="35" fontFamily="Amiri,serif" fill="#24483D">ق</text>
      <circle cx="317" cy="91" r="46" fill="#E7EAF4" />
      <circle cx="317" cy="91" r="30" fill="#FBFCFF" stroke="#52627E" strokeWidth="2" />
      <path d="M304 92 L314 102 L331 81" fill="none" stroke="#52627E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="77" y="156" textAnchor="middle" fontSize="10" fontFamily="DM Sans,sans-serif" fill="#65726B">LISTEN</text>
      <text x="191" y="173" textAnchor="middle" fontSize="10" fontFamily="DM Sans,sans-serif" fill="#65726B">NOTICE</text>
      <text x="317" y="153" textAnchor="middle" fontSize="10" fontFamily="DM Sans,sans-serif" fill="#65726B">PRACTICE</text>
    </svg>
  );
}

function AudioBars() {
  return <div className="el-audio-bars" aria-label="Audio waveform">{[12,22,16,32,24,17,34,21,13,28,18,35,23,12,25,17,30,20,14,27,19,33,14,23,11].map((height, i) => <i key={i} style={{ height }} />)}</div>;
}

function HomeScreen() {
  return (
    <div className="el-phone el-phone-home">
      <div className="el-phone-header"><div className="el-mini-brand"><QulMark small /><span>QUL</span></div><span className="el-language-pill">العربية</span></div>
      <div className="el-home-welcome"><small>YOUR RECITATION JOURNEY</small><h4>Learn Tajweed.<br />Recite with confidence.</h4><p>A calm, clear path through Hafs ‘an ‘Asim.</p></div>
      <div className="el-home-art"><SoundIllustration /></div>
      <div className="el-progress-head"><b>Your learning path</b><span>3 of 9 units</span></div>
      <div className="el-progress-line"><i /></div>
      <div className="el-course">
        <span className="el-course-icon">01</span>
        <div><small>UP NEXT · 6 MIN</small><b>Articulation points</b><span>Continue where you left off</span></div>
        <button aria-label="Continue lesson">→</button>
      </div>
      <div className="el-course el-course-muted">
        <span className="el-course-icon">02</span>
        <div><small>UNIT 02</small><b>Letter qualities</b><span>Build a clear foundation</span></div>
        <span className="el-course-chevron">›</span>
      </div>
      <div className="el-phone-nav"><span className="active">⌂<small>Learn</small></span><span>◖<small>Practice</small></span><span>◷<small>Progress</small></span></div>
    </div>
  );
}

function LessonScreen() {
  return (
    <div className="el-phone el-phone-lesson">
      <div className="el-phone-header"><span className="el-back">←</span><span>ARTICULATION · UNIT 01</span><span className="el-more">•••</span></div>
      <div className="el-lesson-title"><small>MAKHARIJ · THE LETTERS</small><h4>Meet the letter <em>Qaf</em></h4><p>Notice where the sound begins, then listen to the example.</p></div>
      <div className="el-lesson-verse" dir="rtl" lang="ar">
        <small>AL-KAFIRUN · 1</small>
        <p><mark>قُلْ</mark> يَا أَيُّهَا الْكَافِرُونَ</p>
        <span>Quranic text remains Arabic and right-to-left</span>
      </div>
      <div className="el-rule-note">
        <span className="el-rule-glyph">ق</span>
        <div><small>MAKHRAJ · POINT OF ARTICULATION</small><b>From the back of the tongue</b><p>Lift the back of the tongue gently. Keep the sound full without pressing.</p></div>
      </div>
      <div className="el-audio-preview"><button className="el-play" aria-label="Play example">▶</button><div><b>Hear the Qaf in context</b><small>Sheikh Al-Husary · Hafs</small></div><span>0.75×</span></div>
      <button className="el-primary-button">Practice this sound <span>→</span></button>
      <div className="el-step-indicator"><i /><i className="on" /><i /><i /><span>Lesson 2 of 4</span></div>
    </div>
  );
}

function PracticeScreen() {
  return (
    <div className="el-phone el-phone-practice">
      <div className="el-phone-header"><span className="el-back">←</span><span>PRIVATE PRACTICE</span><span className="el-close">×</span></div>
      <div className="el-practice-head"><small>QAF · SURAH AL-KAFIRUN</small><h4>Listen once.<br />Then try it yourself.</h4></div>
      <div className="el-practice-verse" dir="rtl" lang="ar"><p>قُلْ يَا أَيُّهَا الْكَافِرُونَ</p><span>Example from the lesson</span></div>
      <div className="el-player">
        <div className="el-player-meta"><b>Listen to the example</b><span>0:04 / 0:07</span></div>
        <AudioBars />
        <div className="el-player-controls"><button>−15s</button><button className="el-play">▶</button><button>+15s</button><span>0.5×</span></div>
      </div>
      <div className="el-repeat"><span className="el-repeat-icon">↻</span><div><b>Repeat this example</b><small>Take as many listens as you need</small></div><i className="el-switch" /></div>
      <button className="el-record-button"><span>●</span> Record your attempt</button>
      <div className="el-privacy"><span>⌂</span> Your recording stays private on this device.</div>
      <div className="el-kind-feedback">No score. No rush. Practice at your own pace.</div>
    </div>
  );
}

export function QulEnglishLed() {
  return (
    <main className="el-board" dir="ltr" lang="en">
      <header className="el-board-header">
        <div className="el-brand-lockup"><QulMark /><div><b>QUL</b><small>Quran recitation companion <span lang="ar" dir="rtl">· قُلْ</span></small></div></div>
        <div className="el-stage"><span>IDENTITY CONCEPT · 05</span><b>English-led, Arabic-rooted</b></div>
      </header>
      <section className="el-thesis">
        <div className="el-thesis-main">
          <small>THE IDEA</small>
          <h1>Learn Tajweed.<br /><span>Recite with confidence.</span></h1>
          <p>QUL leads the English-language brand. The Arabic name remains visible and meaningful; Quranic text stays in Arabic, with its original direction in every interface.</p>
          <div className="el-thesis-tags"><span>Hafs ‘an ‘Asim</span><span>Learn · Listen · Practice</span><span>Arabic + English</span></div>
        </div>
        <div className="el-illustration-card">
          <small>THE LEARNING RHYTHM</small>
          <SoundIllustration />
          <p>Listen with attention. Notice one thing. Practice without pressure.</p>
        </div>
      </section>
      <section className="el-system">
        <div className="el-system-heading"><div><small>A SMALL, PURPOSEFUL VISUAL SYSTEM</small><h2>Every detail has a teaching job.</h2></div><span>Initial proposal · not a final brand system</span></div>
        <div className="el-system-grid">
          <div className="el-system-card">
            <small>WORDMARK</small>
            <div className="el-large-lockup"><QulMark /><div><b>QUL</b><span lang="ar" dir="rtl">قُلْ</span></div></div>
            <p>Latin name leads in English; Arabic source remains present, not decorative.</p>
          </div>
          <div className="el-system-card">
            <small>COLOR ROLES</small>
            <div className="el-swatches"><i style={{background:"#203C4A"}} /><i style={{background:"#2A766A"}} /><i style={{background:"#F4F1E8"}} /><i style={{background:"#E5A24A"}} /><i style={{background:"#D97961"}} /></div>
            <p>Ink for trust · teal for learning · amber for focus · coral for warm encouragement.</p>
          </div>
          <div className="el-system-card">
            <small>TYPE + ICONS</small>
            <div className="el-type-line"><b>Space Grotesk</b><span lang="ar" dir="rtl">قُلْ · Amiri</span></div>
            <div className="el-icon-line"><span>▶</span><span>↻</span><span>●</span><span>◷</span><span>ق</span></div>
            <p>Direct English UI · readable Arabic examples · one rounded, functional icon family.</p>
          </div>
          <div className="el-system-card el-illustration-principle">
            <small>ILLUSTRATION PRINCIPLE</small>
            <div className="el-mini-process"><span>Listen</span><i>→</i><span>Notice</span><i>→</i><span>Practice</span></div>
            <p>Small original diagrams explain a real learning action; no generic Islamic ornament.</p>
          </div>
        </div>
      </section>
      <section className="el-screen-section">
        <div className="el-system-heading"><div><small>THE BRAND IN REAL TASKS</small><h2>Three screens, one learner journey.</h2></div><span>Arabic examples stay RTL inside English UI</span></div>
        <div className="el-screen-grid">
          <article className="el-screen-card">
            <div className="el-screen-card-head"><span>01</span><div><b>Find your next lesson</b><small>Curriculum · calm progress · clear next step</small></div></div>
            <HomeScreen />
          </article>
          <article className="el-screen-card">
            <div className="el-screen-card-head"><span>02</span><div><b>Understand one rule</b><small>Quranic example · exact articulation · audio</small></div></div>
            <LessonScreen />
          </article>
          <article className="el-screen-card">
            <div className="el-screen-card-head"><span>03</span><div><b>Practice without pressure</b><small>Replay · record locally · no judgment</small></div></div>
            <PracticeScreen />
          </article>
        </div>
      </section>
      <footer className="el-footer">
        <b>What this direction should prove</b>
        <span>English-first discovery feels natural</span><i />
        <span>QUL remains connected to قُلْ</span><i />
        <span>Arabic Quran text is never mirrored</span><i />
        <span>Visuals clarify a teaching step</span>
      </footer>
    </main>
  );
}
