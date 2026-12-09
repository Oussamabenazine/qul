import type { ReactNode } from "react";
import "./qul-brand-assets.css";
import { QulLogoLockups } from "../qul-brand-lockups/QulLogoLockups";
import { AudioLedIdentitySolidGreen } from "../qul-audio-identity-solid/AudioLedIdentitySolidGreen";

const palette = [
  { name: "Base surface", hex: "#F9FBFB", color: "#F9FBFB", kind: "base" },
  { name: "Learning green", hex: "#397A69", color: "#397A69", kind: "green" },
  { name: "Deep ink", hex: "#203C4A", color: "#203C4A", kind: "ink" },
  { name: "Focus amber", hex: "#D39A4B", color: "#D39A4B", kind: "amber" },
  { name: "Warm feedback", hex: "#D97961", color: "#D97961", kind: "coral" },
  { name: "Reflection", hex: "#69718F", color: "#69718F", kind: "slate" },
  { name: "Quiet green tint", hex: "#E6F0EB", color: "#E6F0EB", kind: "mint" },
];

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

function ReviewTag({ children, confirmed = false }: { children: string; confirmed?: boolean }) {
  return <span className={`qba-tag${confirmed ? " is-confirmed" : ""}`}><i />{children}</span>;
}

function Icon({ name }: { name: string }) {
  const shared = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, ReactNode> = {
    listen: <><path d="M19.2 10.2a7.2 7.2 0 0 0-14.4 0v3.4a2 2 0 0 0 2 2h.8v-5.4a4.4 4.4 0 0 1 8.8 0v5.4h.8a2 2 0 0 0 2-2z" /><path d="M15.8 16.4c-.8 1.6-2.1 2.4-4 2.4" /></>,
    replay: <><path d="M5 8a7 7 0 1 1-1 6" /><path d="M5 4v4h4" /><path d="M12 8v4l3 2" /></>,
    record: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" /></>,
    chapter: <><path d="M5 5.5c2.6-1 5-.7 7 1v13c-2-1.7-4.4-2-7-1z" /><path d="M19 5.5c-2.6-1-5-.7-7 1v13c2-1.7 4.4-2 7-1z" /></>,
    practice: <><path d="M5 18.5 18.5 5" /><path d="M10 5h8.5v8.5" /><path d="M5 5v14h14" /></>,
    quiz: <><path d="M8 4h8l4 4v12H4V4z" /><path d="m8 13 2.5 2.5L16 10" /></>,
    progress: <><path d="M4 19V5M4 19h16" /><path d="m7 15 4-4 3 2 5-6" /><path d="M16 7h3v3" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}>{paths[name]}</svg>;
}

function TeachingDiagram() {
  return (
    <svg className="qba-field-map" viewBox="0 0 620 290" role="img" aria-label="Simplified Tajweed learning map naming broad articulation regions">
      <path d="M74 119 C136 48 243 32 319 58 C389 82 462 79 537 106" fill="none" stroke="#397A69" strokeWidth="2" />
      <path d="M74 119 C137 194 239 222 319 199 C389 179 466 181 537 106" fill="none" stroke="#D8E5DF" strokeWidth="2" />
      <path d="M78 119 C145 117 174 117 221 119 M222 119 C285 121 326 122 382 119 M383 119 C433 117 477 112 533 107" fill="none" stroke="#C2D5CC" strokeWidth="1.5" strokeDasharray="2 6" />
      <circle cx="115" cy="102" r="20" fill="#E8F1EC" stroke="#397A69" />
      <circle cx="299" cy="76" r="20" fill="#F7EDDC" stroke="#D39A4B" />
      <circle cx="486" cy="119" r="20" fill="#E9EBF2" stroke="#69718F" />
      <text x="115" y="107" textAnchor="middle" className="qba-map-n">01</text>
      <text x="299" y="81" textAnchor="middle" className="qba-map-n">02</text>
      <text x="486" y="124" textAnchor="middle" className="qba-map-n">03</text>
      <text x="115" y="151" textAnchor="middle" className="qba-map-label">THROAT</text>
      <text x="299" y="119" textAnchor="middle" className="qba-map-label">TONGUE</text>
      <text x="486" y="166" textAnchor="middle" className="qba-map-label">LIPS</text>
      <text x="74" y="250" className="qba-map-note">SIMPLIFIED LEARNING MAP</text>
      <text x="538" y="250" textAnchor="end" className="qba-map-note">REGIONS TO EXPLORE · NOT AN ANATOMICAL CLAIM</text>
    </svg>
  );
}

function ElongationNotation() {
  return (
    <div className="qba-count-diagram" aria-label="Illustrative count cue for an elongation lesson">
      <div className="qba-count-top"><span>AL-MUDUD / EXAMPLE COUNT CUE</span><b>lesson-specific</b></div>
      <div className="qba-count-ar" lang="ar" dir="rtl">مَدّ <span>ـ</span></div>
      <div className="qba-count-track">{[1, 2, 3, 4, 5, 6].map((n) => <div className={n <= 4 ? "on" : ""} key={n}><i /><b>{String(n).padStart(2, "0")}</b></div>)}</div>
      <div className="qba-count-foot"><span>listen for duration</span><span>count only as taught in this lesson</span></div>
    </div>
  );
}

function LearningPathDiagram() {
  return (
    <div className="qba-learning-path" aria-label="Chapter learning path from lesson to guided practice to chapter quiz">
      <div><i>01</i><span>LEARN</span><b>Topic</b></div>
      <span className="qba-path-connector" />
      <div className="current"><i>02</i><span>TRY</span><b>Guided practice</b></div>
      <span className="qba-path-connector" />
      <div><i>03</i><span>CHECK</span><b>Chapter quiz</b></div>
    </div>
  );
}

function SourceLockup() {
  return (
    <div className="qba-lockup-crop" aria-label="Accepted QUL logo and English horizontal lockup">
      <div className="qba-lockup-scale"><QulLogoLockups /></div>
    </div>
  );
}

function SourceSizeChecks() {
  return (
    <div className="qba-size-crop" aria-label="QUL lockup size checks from the accepted logo source">
      <div className="qba-size-scale"><QulLogoLockups /></div>
    </div>
  );
}

function SolidSource() {
  return (
    <div className="qba-solid-crop" aria-label="Source reference for the confirmed solid green mark">
      <div className="qba-solid-scale"><AudioLedIdentitySolidGreen /></div>
    </div>
  );
}

export function QulBrandAssetsBoard() {
  return (
    <main className="qba-board" lang="en" dir="ltr">
      <header className="qba-topbar">
        <div className="qba-brand-small"><span>QUL <small>BRAND ASSETS</small></span></div>
        <div className="qba-top-meta"><span>REVIEW BOARD</span><span>01 — 09 / TAJWEED CURRICULUM</span></div>
      </header>

      <section className="qba-intro">
        <div className="qba-intro-copy">
          <span className="qba-kicker">QUL / TAJWEED FIELD GUIDE · REVIEW 01</span>
          <h1>Learn the rule.<br /><em>Hear it. Practice it.</em></h1>
          <p>An annotated visual direction for the full nine-chapter Tajweed journey: a settled identity foundation, with type, icons, diagrams, and interface details proposed for review.</p>
          <div className="qba-intro-foot"><ReviewTag confirmed>Identity foundation confirmed</ReviewTag><ReviewTag>Visual direction proposed for review</ReviewTag></div>
        </div>
        <aside className="qba-curriculum-note">
          <div className="qba-note-head"><span>THE LEARNING ARC</span><b>9 chapters</b></div>
          <div className="qba-chapter-list">
            {chapters.map((chapter, index) => <div className={index === 0 ? "active" : ""} key={chapter}><i>{String(index + 1).padStart(2, "0")}</i><span>{chapter}</span><b>{index === 0 ? "START" : "·"}</b></div>)}
          </div>
          <p>Listen closely. Learn the rule. Practice with understanding.</p>
        </aside>
      </section>

      <section className="qba-section qba-mark-section">
        <div className="qba-section-heading"><div><span className="qba-index">FIELD NOTE 01 / IDENTITY</span><h2>The name stays clear.<br /><em>The mark stays fixed.</em></h2></div><ReviewTag confirmed>CONFIRMED FOUNDATION</ReviewTag></div>
        <div className="qba-mark-layout">
          <article className="qba-lockup-panel">
            <div className="qba-panel-head"><span>ENGLISH HORIZONTAL LOCKUP</span><ReviewTag confirmed>CONFIRMED</ReviewTag></div>
            <SourceLockup />
            <div className="qba-lockup-detail"><span>Solid green badge</span><i /><span>White Q centered</span><i /><span>Two yellow dots</span><i /><span>No outline</span></div>
          </article>
          <article className="qba-mark-notes">
            <div className="qba-mark-note"><span className="qba-note-n">A</span><div><b>One name. One arrangement.</b><p>English-only horizontal QUL wordmark. No Arabic brand wordmark or alternate logo.</p></div></div>
            <div className="qba-mark-note"><span className="qba-note-n">B</span><div><b>Arabic stays in the product.</b><p>Quranic Arabic content remains correctly set RTL, whether interface language is English or Arabic.</p></div></div>
            <div className="qba-mark-size-row"><SourceSizeChecks /></div>
          </article>
        </div>
        <div className="qba-source-caption"><span>Source study · Stage 06 solid-green treatment</span><span>Mark detail retained at practical sizes</span></div>
        <div className="qba-solid-source"><SolidSource /><p><b>Source reference only</b><br />Solid green badge, white Q, two yellow dots, no outer stroke.</p></div>
      </section>

      <section className="qba-section qba-palette-section">
        <div className="qba-section-heading"><div><span className="qba-index">FIELD NOTE 02 / PALETTE</span><h2>Quiet contrast, clear roles.</h2></div><ReviewTag>PALETTE ROLES · CANDIDATES</ReviewTag></div>
        <div className="qba-palette-grid">
          {palette.map((item) => <article className={`qba-swatch qba-swatch-${item.kind}`} key={item.name}><div className="qba-swatch-color" style={{ backgroundColor: item.color }}><span>{item.hex}</span></div><b>{item.name}</b><small>{item.hex}</small></article>)}
        </div>
        <p className="qba-palette-foot"><span><i className="qba-dot-confirmed" /> Tested base surface: #F9FBFB</span><span>Role assignments and supporting colors remain candidates for review.</span></p>
      </section>

      <section className="qba-section qba-type-section">
        <div className="qba-section-heading"><div><span className="qba-index">FIELD NOTE 03 / TYPE SPECIMENS</span><h2>One learning voice, two scripts.</h2></div><ReviewTag>TYPE FAMILIES · CANDIDATES</ReviewTag></div>
        <div className="qba-type-grid">
          <article className="qba-type-card qba-type-latin"><div className="qba-type-overline"><span>ENGLISH BRAND / UI</span><span>CANDIDATE · SPACE GROTESK</span></div><div className="qba-type-specimen">Listen. Learn the rule.</div><p>Brand voice and interface labels · open forms, confident rhythm.</p><span className="qba-type-meta">Aa Bb Cc · Learn / Practice / Review</span></article>
          <article className="qba-type-card qba-type-arabic" lang="ar" dir="rtl"><div className="qba-type-overline"><span>واجهة عربية · RTL</span><span>مرشّح · IBM PLEX SANS ARABIC</span></div><div className="qba-arabic-ui">استمع، ثم تدرّب</div><p>Arabic interface sample · natural RTL order and compact controls.</p><span className="qba-type-meta">عَيِّنَة واجهة · من اليمين إلى اليسار</span></article>
          <article className="qba-type-card qba-type-quran" lang="ar" dir="rtl"><div className="qba-type-overline"><span>QURANIC DISPLAY · RTL</span><span>CANDIDATE · AMIRI</span></div><div className="qba-quran-specimen">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</div><p>Quranic display remains distinct from interface text and always RTL.</p><span className="qba-type-meta">AL-MUZZAMMIL 73:4 · QURAN TEXT SAMPLE</span></article>
        </div>
      </section>

      <section className="qba-section qba-icons-section">
        <div className="qba-section-heading"><div><span className="qba-index">FIELD NOTE 04 / ACTION ICONS</span><h2>Small tools with clear jobs.</h2></div><ReviewTag>ICON FAMILY · CANDIDATE</ReviewTag></div>
        <div className="qba-icon-rail">
          {[["listen", "Listen"], ["replay", "Replay"], ["record", "Record"], ["chapter", "Chapter"], ["practice", "Practice"], ["quiz", "Quiz"], ["progress", "Progress"]].map(([icon, label]) => <div className="qba-icon-item" key={icon}><span><Icon name={icon} /></span><b>{label}</b></div>)}
        </div>
        <div className="qba-icon-principle"><span>24 PX · STROKE 1.7</span><p>Action controls, not brand marks. One rounded outline weight; recognizable silhouettes at compact app size.</p><span className="qba-icon-stroke"><i /><i /><i /></span></div>
      </section>

      <section className="qba-section qba-illustration-section">
        <div className="qba-section-heading"><div><span className="qba-index">FIELD NOTE 05 / TEACHING ATLAS</span><h2>Make the rule visible.</h2></div><ReviewTag>ILLUSTRATION DIRECTION · CANDIDATE</ReviewTag></div>
        <div className="qba-illustration-grid">
          <div className="qba-diagram-wrap"><div className="qba-diagram-title"><span>01 / MAKHARIJ</span><b>Map the lesson’s focus</b></div><TeachingDiagram /><small>SIMPLIFIED OVERVIEW · REGIONS NAMED FOR STUDY</small></div>
          <div className="qba-illustration-copy"><span>GEOMETRIC STUDY AID</span><h3>Show where attention goes—not what to assume.</h3><p>Broad regions organize lesson navigation. The simplified map is a teaching aid, not a claim about exact anatomy or letter placement.</p><div><i>01</i><span>Notice a region</span><i>02</i><span>Hear the example</span><i>03</i><span>Practice in context</span></div></div>
        </div>
        <div className="qba-diagram-pair">
          <article className="qba-mini-diagram"><div className="qba-diagram-title"><span>02 / AL-MUDUD</span><b>Timing notation, lesson-specific</b></div><ElongationNotation /></article>
          <article className="qba-mini-diagram"><div className="qba-diagram-title"><span>03 / CHAPTER RHYTHM</span><b>Learn · try · check</b></div><LearningPathDiagram /><small>Each chapter holds its own lesson, guided practice, and quiz.</small></article>
        </div>
      </section>

      <section className="qba-section qba-ui-section">
        <div className="qba-section-heading"><div><span className="qba-index">FIELD NOTE 06 / PRODUCT SPECIMENS</span><h2>Stage 05, in working details.</h2></div><ReviewTag>PROPOSED FOR REVIEW</ReviewTag></div>
        <div className="qba-ui-intro"><span>REFERENCE / STAGE 05</span><p>Keep its preferred UI-element treatment as the later product reference. These are small, representative component specimens—not redesigned screens or a final system.</p></div>
        <div className="qba-ui-specimens">
          <article className="qba-ui-specimen"><div className="qba-specimen-label"><i>01</i><span>CHAPTER TOPIC ROW</span></div><div className="qba-topic-sample"><span className="qba-topic-num">01</span><span className="qba-topic-copy"><b>Where articulation begins</b><small>Lesson · 4 min · Makharij</small></span><span className="qba-chevron">›</span></div><small className="qba-specimen-note">Numbered · quiet divider · clear next step</small></article>
          <article className="qba-ui-specimen"><div className="qba-specimen-label"><i>02</i><span>GUIDED PRACTICE</span></div><div className="qba-audio-sample"><div className="qba-audio-head"><span>EXAMPLE 01 / 03</span><b>Listen, then try</b></div><div className="qba-audio-main"><span className="qba-play-button">▶</span><div><b>Chapter example</b><small>Model recitation · 0:08</small></div><span className="qba-speed">0.75×</span></div><div className="qba-audio-actions"><span><Icon name="replay" /> Replay</span><span className="qba-record-action"><Icon name="record" /> Record yours</span></div></div><small className="qba-specimen-note">Listen → replay → private voice practice</small></article>
          <article className="qba-ui-specimen"><div className="qba-specimen-label"><i>03</i><span>CHAPTER QUIZ</span></div><div className="qba-quiz-sample"><div className="qba-quiz-head"><span>QUESTION 02 / 05</span><span>MAKHARIJ</span></div><b>Which region is the lesson asking you to notice?</b><div className="qba-answer" lang="ar" dir="rtl">الحَلْق <span>○</span></div><div className="qba-answer qba-answer-muted">Review the example <span>○</span></div></div><small className="qba-specimen-note">One question · contextual answer · calm review</small></article>
          <article className="qba-ui-specimen"><div className="qba-specimen-label"><i>04</i><span>CHAPTER PROGRESS</span></div><div className="qba-progress-sample"><div className="qba-progress-title"><b>Your curriculum</b><span>Chapter 03 of 09</span></div><div className="qba-progress-track"><i /></div><div className="qba-progress-list"><span>01</span><b>Nun Sakinah &amp; Tanwin</b><span className="qba-progress-state">IN PROGRESS</span></div><div className="qba-next-line">Next · Mim Sakinah <span>04 →</span></div></div><small className="qba-specimen-note">Progress tied to the full curriculum</small></article>
        </div>
        <div className="qba-ui-foot"><span>FIELD REFERENCE</span><span>Stage 05 preference · UI details only</span><span>Not approved screens</span></div>
      </section>

      <footer className="qba-footer">
        <div><span className="qba-index">NEXT · REVIEW BEFORE SYSTEMIZATION</span><h2>Foundations first. Exports next.</h2></div>
        <div className="qba-footer-notes"><p>This is a <b>brand-assets review board only</b>, not the design-system artifact.</p><p>Official reusable asset exports still need review and confirmation.</p></div>
        <div className="qba-footer-mark"><span>QUL<br /><small>RECITATION, LEARNED WITH CARE</small></span></div>
      </footer>
    </main>
  );
}
