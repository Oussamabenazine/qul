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
  const chapters = [
    "Makharij · Articulation",
    "Sifat · Letter qualities",
    "Nun Sakinah & Tanwin",
    "Mim Sakinah",
    "Ghunnah",
    "Al-Mudud · Elongation",
    "Tafkhim & Tarqiq",
    "Al-Qalqalah",
    "Al-Waqf & Ibtida’",
  ];
  return (
    <div className="el-phone el-phone-home">
      <div className="el-phone-header"><div className="el-mini-brand"><QulMark small /><span>QUL</span></div><span className="el-language-pill">العربية</span></div>
      <div className="el-home-welcome"><small>THE HAFS ‘AN ‘ASIM CURRICULUM</small><h4>Nine chapters.<br />One complete journey.</h4><p>Explore a rule, practice it, then check what you know.</p></div>
      <div className="el-curriculum-progress"><span>YOUR CURRICULUM</span><b>01—09</b><i><em /></i></div>
      <div className="el-chapter-list">
        {chapters.map((chapter, index) => (
          <div className={`el-chapter-row${index === 0 ? " current" : ""}`} key={chapter}>
            <span>{String(index + 1).padStart(2, "0")}</span><b>{chapter}</b><i>{index === 0 ? "OPEN" : "›"}</i>
          </div>
        ))}
      </div>
      <div className="el-curriculum-note">Each chapter includes detailed lessons, guided practice, and a chapter quiz.</div>
      <div className="el-phone-nav"><span className="active">⌂<small>Learn</small></span><span>◖<small>Practice</small></span><span>◷<small>Progress</small></span></div>
    </div>
  );
}

function ChapterDetailScreen() {
  const topics = [
    ["01", "What is a makhraj?", "Understand the point of articulation"],
    ["02", "The throat", "Six letters · three points"],
    ["03", "The tongue", "Explore its different positions"],
    ["04", "Lips & nasal passage", "Complete the articulation map"],
  ];
  return (
    <div className="el-phone el-phone-lesson">
      <div className="el-phone-header"><span className="el-back">←</span><span>CHAPTER 01 OF 09</span><span className="el-more">•••</span></div>
      <div className="el-lesson-title"><small>CHAPTER 01 · MAKHARIJ</small><h4>Articulation points</h4><p>Explore where the letters begin, one part of the mouth at a time.</p></div>
      <div className="el-chapter-summary"><span className="el-chapter-summary-icon">م</span><div><b>What you’ll explore</b><p>Learn the articulation map and how clear makharij support correct recitation.</p></div></div>
      <div className="el-topic-heading"><b>Explore this chapter</b><span>4 topics</span></div>
      <div className="el-topic-list">
        {topics.map(([number, title, detail]) => <div className="el-topic-row" key={number}><span>{number}</span><div><b>{title}</b><small>{detail}</small></div><i>›</i></div>)}
      </div>
      <div className="el-chapter-actions">
        <button className="el-action-practice"><span>◖</span><b>Guided practice</b><small>Apply this chapter</small></button>
        <button className="el-action-quiz"><span>✓</span><b>Chapter quiz</b><small>Check your understanding</small></button>
      </div>
      <div className="el-chapter-source">Classical sources · Hafs ‘an ‘Asim</div>
    </div>
  );
}

function GuidedPracticeScreen() {
  return (
    <div className="el-phone el-phone-practice">
      <div className="el-phone-header"><span className="el-back">←</span><span>CHAPTER 01 · GUIDED PRACTICE</span><span className="el-close">×</span></div>
      <div className="el-practice-head"><small>MAKHARIJ · PRACTICE PATH 01 / 04</small><h4>Listen. Notice.<br />Try the letters.</h4></div>
      <div className="el-practice-steps"><span className="done">1 · Learn</span><i>→</i><span className="active">2 · Listen</span><i>→</i><span>3 · Try</span></div>
      <div className="el-practice-verse" dir="rtl" lang="ar"><p>ء ه ع ح غ خ</p><span>Six letters articulated from the throat</span></div>
      <div className="el-practice-prompt"><b>Focus for this listen</b><span>Notice how the articulation point changes across the throat.</span></div>
      <div className="el-player">
        <div className="el-player-meta"><b>Hear the chapter example</b><span>Example 1 of 3</span></div>
        <AudioBars />
        <div className="el-player-controls"><button>Replay</button><button className="el-play">▶</button><button>Next example</button><span>0.75×</span></div>
      </div>
      <button className="el-record-button"><span>●</span> Try this chapter yourself</button>
      <div className="el-privacy"><span>⌂</span> Your voice practice stays private.</div>
      <div className="el-kind-feedback">This chapter includes more practice for each articulation area.</div>
    </div>
  );
}

function ChapterQuizScreen() {
  const chapters = [
    "Makharij", "Sifat", "Nun Sakinah", "Mim Sakinah", "Ghunnah",
    "Al-Mudud", "Tafkhim & Tarqiq", "Al-Qalqalah", "Al-Waqf",
  ];
  return (
    <div className="el-phone el-phone-quiz">
      <div className="el-phone-header"><span className="el-back">←</span><span>TAJWEED QUIZ · 01—09</span><span className="el-more">•••</span></div>
      <div className="el-quiz-title"><small>CHOOSE A CHAPTER</small><h4>Practice what you’re learning.</h4><p>Each quiz follows its curriculum chapter.</p></div>
      <div className="el-quiz-chapters">
        {chapters.map((chapter, index) => (
          <div className={`el-quiz-chapter${index === 0 ? " selected" : ""}`} key={chapter}>
            <span>{String(index + 1).padStart(2, "0")}</span><b>{chapter}</b><small>{index === 0 ? "START QUIZ" : "OPEN"}</small>
          </div>
        ))}
      </div>
      <div className="el-quiz-question">
        <small>CHAPTER 01 · SAMPLE QUESTION</small>
        <b>Which group contains the throat letters?</b>
        <span>ء · هـ · ع · ح · غ · خ</span>
      </div>
      <div className="el-quiz-note">Explore the chapter lesson before or after your quiz.</div>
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
          <h1>Nine chapters.<br /><span>One complete journey.</span></h1>
          <p>QUL leads the English-language brand for a complete Hafs ‘an ‘Asim Tajweed curriculum. Each chapter opens into detailed learning, guided practice, and its own quiz.</p>
          <div className="el-thesis-tags"><span>9 curriculum chapters</span><span>Explore · Practice · Quiz</span><span>Arabic + English</span></div>
        </div>
        <div className="el-illustration-card">
          <small>THE LEARNING RHYTHM</small>
          <SoundIllustration />
          <p>Explore a chapter. Practice its rules. Check your understanding.</p>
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
        <div className="el-system-heading"><div><small>THE BRAND IN REAL TASKS</small><h2>Four screens, one curriculum structure.</h2></div><span>Every chapter has learning, guided practice, and a quiz.</span></div>
        <div className="el-screen-grid">
          <article className="el-screen-card">
            <div className="el-screen-card-head"><span>01</span><div><b>Browse all nine chapters</b><small>The curriculum is the main product navigation</small></div></div>
            <HomeScreen />
          </article>
          <article className="el-screen-card">
            <div className="el-screen-card-head"><span>02</span><div><b>Explore a chapter in depth</b><small>Topics, sources, learning, and next actions</small></div></div>
            <ChapterDetailScreen />
          </article>
          <article className="el-screen-card">
            <div className="el-screen-card-head"><span>03</span><div><b>Practice this chapter</b><small>Chapter-specific prompts and examples</small></div></div>
            <GuidedPracticeScreen />
          </article>
          <article className="el-screen-card">
            <div className="el-screen-card-head"><span>04</span><div><b>Quiz by chapter</b><small>Choose chapters 01–09, then explore inside</small></div></div>
            <ChapterQuizScreen />
          </article>
        </div>
      </section>
      <footer className="el-footer">
        <b>What this direction should prove</b>
        <span>English-first discovery feels natural</span><i />
        <span>QUL remains connected to قُلْ</span><i />
        <span>Arabic Quran text is never mirrored</span><i />
        <span>ق / ك stays an optional chapter example</span>
      </footer>
    </main>
  );
}
