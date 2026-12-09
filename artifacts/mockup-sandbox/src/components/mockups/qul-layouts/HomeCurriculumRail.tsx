import React from "react";
import "./homecurriculumrail.css";

const units = [
  ["01", "مَخَارِج الحُرُوف", "Articulation points", "5 zones · 17 makharij", "makharij"],
  ["02", "صِفَات الحُرُوف", "Letter characteristics", "Breath, strength & elevation", "sifat"],
  ["03", "أَحْكَام النُّون السَّاكِنَة", "Nun sākinah & tanwīn", "Izhar · Idgham · Iqlab · Ikhfa", "nun-sakinah"],
  ["04", "أَحْكَام المِيم السَّاكِنَة", "Mim sākinah", "Izhar · Idgham · Ikhfa", "mim-sakinah"],
  ["05", "أَحْكَام المَدّ", "The madd rules", "Natural & secondary elongation", "madd"],
  ["06", "التَّفْخِيم وَالتَّرْقِيق", "Heavy & light letters", "When to fill or soften the sound", "tafkhim-tarqiq"],
  ["07", "القَلْقَلَة", "Qalqalah", "A clear, measured echo", "qalqalah"],
  ["08", "هَمْزَة الوَصْل وَالقَطْع", "Hamzat al-wasl & al-qat‘", "Joining and beginning", "hamza"],
  ["09", "الوَقْف وَالابْتِدَاء", "Stopping & resuming", "Pause with meaning intact", "waqf"],
];

export function HomeCurriculumRail() {
  return (
    <main className="qrail">
      <header className="qrail-top">
        <a className="qrail-brand" href="/" aria-label="Qul home">
          <span className="qrail-mark">ق</span>
          <span><strong>qul</strong><small>RECITATION, WITH CARE</small></span>
        </a>
        <nav className="qrail-nav" aria-label="Main navigation">
          <a className="active" href="/">Your learning</a>
          <a href="/lesson?unit=makharij">Curriculum</a>
          <a href="/practice">Voice practice</a>
          <a href="/progress">Progress</a>
        </nav>
        <button className="qrail-lang" type="button" aria-label="Language: English">EN <span>⌄</span></button>
      </header>

      <div className="qrail-layout">
        <aside className="qrail-intro">
          <div className="qrail-kicker"><i /> HAFS ‘AN ‘ASIM · TAJWEED PATH</div>
          <p className="qrail-date">A quieter way to learn</p>
          <h1>Let every<br />letter <em>find</em><br />its place.</h1>
          <p className="qrail-deck">A complete, source-grounded path through the rules of recitation. Learn the principle, hear the difference, then make it your own.</p>
          <div className="qrail-actions">
            <a className="qrail-primary" href="/lesson?unit=makharij">Begin with articulation <span>↗</span></a>
            <a className="qrail-secondary" href="/practice"><span className="qrail-play">▶</span> Try a voice drill</a>
          </div>
          <div className="qrail-progress">
            <div className="qrail-progress-head"><span>YOUR PATH</span><span>0 <b>/ 9</b> explored</span></div>
            <div className="qrail-progress-line"><span /></div>
            <div className="qrail-progress-note"><span className="qrail-dot" /> Start anywhere. Return whenever.</div>
          </div>
          <div className="qrail-feature">
            <div className="qrail-feature-overline">A PRACTICE TO KEEP</div>
            <div className="qrail-feature-ar" dir="rtl" lang="ar">قُلْ هُوَ اللَّهُ أَحَدٌ</div>
            <div className="qrail-feature-text">Listen for where the back of the tongue meets the palate.</div>
            <a href="/practice">Hear the contrast <span>→</span></a>
            <div className="qrail-orbit orbit-one" /><div className="qrail-orbit orbit-two" />
          </div>
        </aside>

        <section className="qrail-curriculum" aria-labelledby="curriculum-heading">
          <div className="qrail-section-head">
            <div>
              <div className="qrail-kicker muted">THE COMPLETE CURRICULUM <span>·</span> 09 UNITS</div>
              <h2 id="curriculum-heading">A path through tajweed</h2>
            </div>
            <a href="/lesson" className="qrail-index-link">View all lessons <span>↗</span></a>
          </div>
          <div className="qrail-table-label"><span>UNIT / TOPIC</span><span>WHAT YOU’LL LEARN</span><span>START</span></div>
          <div className="qrail-list">
            {units.map(([n, ar, en, desc, slug], i) => (
              <a className={`qrail-row ${i === 0 ? "featured" : ""}`} href={`/lesson?unit=${slug}`} key={slug}>
                <span className="qrail-number">{n}</span>
                <span className="qrail-unit">
                  <span className="qrail-unit-ar" dir="rtl" lang="ar">{ar}</span>
                  <span className="qrail-unit-en">{en}</span>
                </span>
                <span className="qrail-desc">{desc}</span>
                <span className="qrail-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <div className="qrail-sources"><span className="qrail-seal">ق</span><span><strong>Rooted in the tradition.</strong> Lessons reference classical tajweed works, including al-Jazariyya.</span><a href="/lesson">How sources are used <span>→</span></a></div>
        </section>
      </div>
      <footer className="qrail-footer"><span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span><span>Learn patiently. Recite with presence.</span><span>QUL · 2025</span></footer>
    </main>
  );
}

export default HomeCurriculumRail;
