import "../qul-audio-identity/audio-identity.css";
import "./audio-identity-fb.css";
import {
  AudioWave,
  chapters,
  PracticeScreen,
  QuizScreen,
  ResonanceIllustration,
} from "../qul-audio-identity/AudioLedIdentity";

type StrokeWeight = "fine" | "core" | "bold";

function MarkGlyph({ weight = "core", size = "40" }: { weight?: StrokeWeight; size?: "24" | "31" | "36" | "40" | "56" }) {
  return (
    <span className={`ai-mark ai-mark-q ai-fb-mark ai-fb-${weight} ai-fb-size-${size}`} aria-label="QUL mark: Q with two listening dots and green outline">
      <b>Q</b><i /><i />
    </span>
  );
}

function LogoWeightStudy() {
  const options: Array<{ weight: StrokeWeight; label: string }> = [
    { weight: "fine", label: "01 · Fine green stroke" },
    { weight: "core", label: "02 · Core green stroke" },
    { weight: "bold", label: "03 · Bold green stroke" },
  ];
  return (
    <div className="ai-mark-options ai-fb-mark-options">
      {options.map((option) => (
        <div key={option.weight}>
          <MarkGlyph weight={option.weight} size="36" />
          <small>{option.label}</small>
        </div>
      ))}
    </div>
  );
}

function LogoSizeStudy() {
  const sizes: Array<"24" | "40" | "56"> = ["24", "40", "56"];
  return (
    <div className="ai-mark-options ai-fb-mark-options ai-fb-size-options">
      {sizes.map((size) => (
        <div key={size}>
          <MarkGlyph size={size} />
          <small>{size}px · same logo</small>
        </div>
      ))}
    </div>
  );
}

export function AudioLedIdentityF9FBFB({ treatment = "outline" }: { treatment?: "outline" | "solid" }) {
  const solid = treatment === "solid";
  return (
    <main className={`ai-board ai-fb-copy${solid ? " ai-fb-solid" : ""}`} dir="ltr" lang="en">
      <header className="ai-header">
        <div className="ai-brand"><MarkGlyph /><div><b>QUL</b><span>RECITATION, LEARNED WITH CARE <i lang="ar" dir="rtl">· قُلْ</i></span></div></div>
        <div className="ai-stage"><small>STAGE 06 COPY · BASE #F9FBFB</small><b>{solid ? "Preferred mark: green fill · white Q · two yellow dots" : "Preferred mark: Q · two dots · green outline"}</b></div>
      </header>
      <div className="ai-status"><b>Kept:</b><span>English-led hierarchy</span><i/><span>Listen · Notice · Practice</span><i/><span>Nine-chapter curriculum</span><b className="ai-unapproved">Test copy · identity still in progress</b></div>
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
        <div className="ai-section-head"><div><small>IDENTITY COPY · #F9FBFB BASE SURFACE</small><h2>Continue the QUL mark without changing its idea.</h2></div><span>Same Stage 06 board · new base-color test</span></div>
        <div className="ai-identity-grid">
          <article className="ai-identity-card ai-wordmark-card ai-fb-wordmark-card">
            <small>{solid ? "SELECTED MARK · GREEN FILL + WHITE Q + TWO YELLOW DOTS" : "SELECTED MARK · Q + TWO DOTS + GREEN OUTLINE"}</small>
            <div className="ai-lockup"><MarkGlyph /><div><b>QUL</b><span>قُلْ</span></div></div>
            {solid ? <LogoSizeStudy /> : <LogoWeightStudy />}
            <p><b>{solid ? "Keep this mark consistent at every size." : "Only the outline weight changes."}</b> {solid ? "Green badge, white Q, no stroke, and the same two yellow dots." : "Keep the Q, two dots, white interior, and green outer stroke in every option."}</p>
          </article>
          <article className="ai-identity-card">
            <small>COLOR · SOUND WITH MEANING</small>
            <div className="ai-palette"><i style={{background:"#203C4A"}}/><i style={{background:"#397A69"}}/><i style={{background:"#F9FBFB"}}/><i style={{background:"#D39A4B"}}/><i style={{background:"#D97961"}}/><i style={{background:"#69718F"}}/></div>
            <div className="ai-color-roles"><span>Trust</span><span>Learning</span><span>Base · #F9FBFB</span><span>Focus</span><span>Warm feedback</span><span>Reflection</span></div>
            <p>Compare the cooler near-white base with the previous warm surface; keep listening, attention, and feedback distinct.</p>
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
        <div className="ai-section-head"><div><small>THE VISUAL IDENTITY IN THE MIDDLE DIRECTION</small><h2>Practice and quiz both belong to the selected chapter.</h2></div><span>Context retained from Stage 06</span></div>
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
      <footer className="ai-footer"><b>Copy test:</b><span>Base surface #F9FBFB</span><i/><span>{solid ? "Green badge · white Q · two yellow dots" : "Q + two dots + green outline"}</span><i/><span>Original Stage 06 and Stage 05 UI reference stay unchanged</span></footer>
    </main>
  );
}
