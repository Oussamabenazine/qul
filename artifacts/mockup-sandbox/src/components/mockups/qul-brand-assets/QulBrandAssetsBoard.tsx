import type { ReactNode } from "react";
import "./qul-brand-assets.css";
import { QulLogoLockups } from "../qul-brand-lockups/QulLogoLockups";
import { AudioLedIdentitySolidGreen } from "../qul-audio-identity-solid/AudioLedIdentitySolidGreen";
import { QulEnglishLed } from "../qul-language/QulEnglishLed";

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
    listen: <><path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" /></>,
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
    <svg className="qba-diagram" viewBox="0 0 470 222" role="img" aria-label="Teaching diagram showing sound moving through listen, notice, and practice steps">
      <path d="M62 85 C122 85 126 136 188 136 S265 78 324 78 S381 126 414 126" fill="none" stroke="#A8C7B8" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" />
      <circle cx="83" cy="86" r="42" fill="#E7F0EB" />
      <circle cx="83" cy="86" r="27" fill="#F9FBFB" stroke="#397A69" strokeWidth="1.5" />
      <path d="M78 72v28l20-14z" fill="#397A69" />
      <circle cx="230" cy="118" r="49" fill="#F5ECDD" />
      <circle cx="230" cy="118" r="32" fill="#F9FBFB" stroke="#D39A4B" strokeWidth="1.5" />
      <path d="M213 117c8-14 26-14 34 0M218 124c6-9 18-9 24 0" fill="none" stroke="#397A69" strokeWidth="2" strokeLinecap="round" />
      <circle cx="386" cy="91" r="42" fill="#E9EBF2" />
      <circle cx="386" cy="91" r="27" fill="#F9FBFB" stroke="#69718F" strokeWidth="1.5" />
      <path d="m375 91 8 8 15-17" fill="none" stroke="#69718F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="83" y="157" textAnchor="middle">01 · LISTEN</text>
      <text x="230" y="190" textAnchor="middle">02 · NOTICE</text>
      <text x="386" y="162" textAnchor="middle">03 · PRACTICE</text>
      <text x="230" y="116" textAnchor="middle" className="qba-diagram-ar" direction="rtl">مَخْرَج</text>
      <text x="230" y="132" textAnchor="middle" className="qba-diagram-note">articulation point</text>
    </svg>
  );
}

function SourceLockup() {
  return (
    <div className="qba-lockup-crop" aria-label="Accepted QUL logo and English horizontal lockup">
      <div className="qba-lockup-scale"><QulLogoLockups /></div>
    </div>
  );
}

function Stage05Reference() {
  return (
    <div className="qba-stage-crop" aria-label="Small crop from the Stage 05 English-led UI reference">
      <div className="qba-stage-scale"><QulEnglishLed /></div>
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
        <div className="qba-brand-small"><span className="qba-mini-mark"><b>Q</b><i /><i /></span><span>QUL <small>BRAND ASSETS</small></span></div>
        <div className="qba-top-meta"><span>REVIEW BOARD</span><span>01 — 09 / TAJWEED CURRICULUM</span></div>
      </header>

      <section className="qba-intro">
        <div className="qba-intro-copy">
          <span className="qba-kicker">IDENTITY · REVIEW STAGE</span>
          <h1>A clear voice<br /><em>for careful recitation.</em></h1>
          <p>A working inventory of QUL’s visual foundations: what is settled, what still needs a decision, and how the identity can support a complete nine-chapter learning journey.</p>
          <div className="qba-intro-foot"><ReviewTag confirmed>Mark + English lockup confirmed</ReviewTag><span>Brand assets only · not the design-system artifact</span></div>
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
        <div className="qba-section-heading"><div><span className="qba-index">01 / IDENTITY</span><h2>The mark is settled.<br /><em>The system is still open.</em></h2></div><ReviewTag confirmed>CONFIRMED FOUNDATION</ReviewTag></div>
        <div className="qba-mark-layout">
          <article className="qba-lockup-panel">
            <div className="qba-panel-head"><span>ENGLISH HORIZONTAL LOCKUP</span><ReviewTag confirmed>CONFIRMED</ReviewTag></div>
            <SourceLockup />
            <div className="qba-lockup-detail"><span>Solid green badge</span><i /><span>White Q centered</span><i /><span>Two yellow dots</span><i /><span>No outline</span></div>
          </article>
          <article className="qba-mark-notes">
            <div className="qba-mark-note"><span className="qba-note-n">A</span><div><b>One name. One arrangement.</b><p>English-only horizontal QUL wordmark. No Arabic brand wordmark or alternate logo.</p></div></div>
            <div className="qba-mark-note"><span className="qba-note-n">B</span><div><b>Arabic stays in the product.</b><p>Quranic Arabic content remains correctly set RTL, whether interface language is English or Arabic.</p></div></div>
            <div className="qba-mark-size-row"><div><span className="qba-app-mark"><b>Q</b><i /><i /></span><small>24 px · app icon</small></div><div><span className="qba-app-mark qba-app-mark-40"><b>Q</b><i /><i /></span><small>40 px · navigation</small></div><div><span className="qba-app-mark qba-app-mark-56"><b>Q</b><i /><i /></span><small>56 px · feature size</small></div></div>
          </article>
        </div>
        <div className="qba-source-caption"><span>Source study · Stage 06 solid-green treatment</span><span>Mark detail retained at practical sizes</span></div>
        <div className="qba-solid-source"><SolidSource /><p><b>Source reference only</b><br />Solid green badge, white Q, two yellow dots, no outer stroke.</p></div>
      </section>

      <section className="qba-section qba-palette-section">
        <div className="qba-section-heading"><div><span className="qba-index">02 / COLOR</span><h2>Color with a teaching role.</h2></div><ReviewTag>PALETTE ROLES · CANDIDATES</ReviewTag></div>
        <div className="qba-palette-grid">
          {palette.map((item) => <article className={`qba-swatch qba-swatch-${item.kind}`} key={item.name}><div className="qba-swatch-color" style={{ backgroundColor: item.color }}><span>{item.hex}</span></div><b>{item.name}</b><small>{item.hex}</small></article>)}
        </div>
        <p className="qba-palette-foot"><span><i className="qba-dot-confirmed" /> Tested base surface: #F9FBFB</span><span>Role assignments and supporting colors remain candidates for review.</span></p>
      </section>

      <section className="qba-section qba-type-section">
        <div className="qba-section-heading"><div><span className="qba-index">03 / TYPE</span><h2>Two scripts. A clear hierarchy.</h2></div><ReviewTag>TYPE FAMILIES · CANDIDATES</ReviewTag></div>
        <div className="qba-type-grid">
          <article className="qba-type-card qba-type-latin"><div className="qba-type-overline"><span>01 · ENGLISH BRAND / UI</span><span>SPACE GROTESK</span></div><div className="qba-type-specimen">Learn with care.</div><p>English branding and interface typography; direct, legible, quietly distinctive.</p><span className="qba-type-meta">Aa Bb Cc · 0123456789</span></article>
          <article className="qba-type-card qba-type-arabic" lang="ar" dir="rtl"><div className="qba-type-overline"><span>واجهة عربية · RTL</span><span>IBM PLEX SANS ARABIC</span></div><div className="qba-arabic-ui">تعلّم التجويد خطوةً خطوة</div><p>Arabic interface text follows right-to-left reading order.</p><span className="qba-type-meta">أ ب ت ث · ١٢٣</span></article>
          <article className="qba-type-card qba-type-quran" lang="ar" dir="rtl"><div className="qba-type-overline"><span>QURANIC DISPLAY · RTL</span><span>AMIRI</span></div><div className="qba-quran-specimen">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</div><p>Keep Quranic display text distinct from interface copy and always RTL.</p><span className="qba-type-meta">SAMPLE · AL-MUZZAMMIL 73:4</span></article>
        </div>
      </section>

      <section className="qba-section qba-icons-section">
        <div className="qba-section-heading"><div><span className="qba-index">04 / ICONS</span><h2>One family, made for learning.</h2></div><ReviewTag>ICON FAMILY · CANDIDATE</ReviewTag></div>
        <div className="qba-icon-rail">
          {[["listen", "Listen"], ["replay", "Replay"], ["record", "Record"], ["chapter", "Chapter"], ["practice", "Practice"], ["quiz", "Quiz"], ["progress", "Progress"]].map(([icon, label]) => <div className="qba-icon-item" key={icon}><span><Icon name={icon} /></span><b>{label}</b></div>)}
        </div>
        <div className="qba-icon-principle"><span>DRAWING RULE</span><p>Consistent rounded strokes, distinct silhouettes, and simple forms that name an action—not a decorative audio motif.</p><span className="qba-icon-stroke"><i /><i /><i /></span></div>
      </section>

      <section className="qba-section qba-illustration-section">
        <div className="qba-section-heading"><div><span className="qba-index">05 / TEACHING ILLUSTRATION</span><h2>Every diagram has a job.</h2></div><ReviewTag>ILLUSTRATION DIRECTION · CANDIDATE</ReviewTag></div>
        <div className="qba-illustration-grid">
          <div className="qba-diagram-wrap"><TeachingDiagram /><small>LISTEN → NOTICE THE MAKHRAJ → PRACTICE</small></div>
          <div className="qba-illustration-copy"><span>EXPLAIN, DON’T ORNAMENT</span><h3>Small geometry can make a sound rule visible.</h3><p>Use restrained shapes to show sound, a point of articulation, or the next learning step. Keep the diagram tied to a real lesson; leave out ornamental religious motifs and generic waveform graphics.</p><div><i>01</i><span>Sound / action</span><i>02</i><span>Articulation / rule</span><i>03</i><span>Practice / recall</span></div></div>
        </div>
      </section>

      <section className="qba-stage-section">
        <div className="qba-stage-copy"><span className="qba-index">REFERENCE / STAGE 05</span><h2>Keep the product reference close, not prescriptive.</h2><p>The user-preferred Stage 05 UI-element treatment remains the reference for later product UI. This is a small visual reminder—not a redesign or approval of product screens.</p><ReviewTag>PRODUCT-UI REFERENCE</ReviewTag></div>
        <Stage05Reference />
      </section>

      <footer className="qba-footer">
        <div><span className="qba-index">NEXT · REVIEW BEFORE SYSTEMIZATION</span><h2>Foundations first. Exports next.</h2></div>
        <div className="qba-footer-notes"><p>This is a <b>brand-assets review board only</b>, not the design-system artifact.</p><p>Official reusable asset exports still need review and confirmation.</p></div>
        <div className="qba-footer-mark"><span className="qba-mini-mark"><b>Q</b><i /><i /></span><span>QUL<br /><small>RECITATION, LEARNED WITH CARE</small></span></div>
      </footer>
    </main>
  );
}
