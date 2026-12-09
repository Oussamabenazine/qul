import type { CSSProperties } from "react";
import "./_group.css";

const branches = [
  {
    id: "meaning",
    number: "01",
    side: "left",
    color: "#9A705D",
    x: 370,
    y: 165,
    w: 300,
    h: 110,
    title: "Etymology & Meaning",
    lead: "قُلْ — Say / Speak",
    leaves: [
      { x: 55, y: 132, w: 280, text: "Voice as devotion" },
      { x: 55, y: 188, w: 280, text: "Breath before letter" },
      { x: 55, y: 244, w: 280, text: "Oral transmission (Isnad)" },
      { x: 55, y: 300, w: 280, text: "Practice companion, not Arabic textbook" },
    ],
  },
  {
    id: "learner",
    number: "02",
    side: "left",
    color: "#77866B",
    x: 350,
    y: 371,
    w: 315,
    h: 126,
    title: "Learner & Emotional Arc",
    lead: "From Hesitation to Quiet Mastery",
    leaves: [
      { x: 55, y: 369, w: 260, text: "Fear of mispronouncing → Safe private sanctuary" },
      { x: 55, y: 425, w: 260, text: "One sound a day · 3-min ritual" },
      { x: 55, y: 481, w: 260, text: "Lifelong connection with the Quran" },
    ],
  },
  {
    id: "sound",
    number: "03",
    side: "left",
    color: "#718792",
    x: 370,
    y: 603,
    w: 300,
    h: 126,
    title: "The Craft of Recitation",
    lead: "Tajweed & Vocal Mastery",
    leaves: [
      { x: 55, y: 588, w: 280, text: "Makharij, sifat & giving every letter its right" },
      { x: 55, y: 644, w: 280, text: "Listen → Slow 0.5× → Speak → Reflect" },
      { x: 55, y: 700, w: 280, text: "Gentle 2D visual clarity (1st starter lesson: Tafkhim/Tarqiq)" },
    ],
  },
  {
    id: "voice",
    number: "04",
    side: "right",
    color: "#9A8060",
    x: 930,
    y: 165,
    w: 300,
    h: 110,
    title: "Personality & Voice",
    lead: "Warm, Grounded, Non-Judgmental",
    leaves: [
      { x: 1265, y: 132, w: 280, text: "“Let’s practice” · “Try again slowly”" },
      { x: 1265, y: 188, w: 280, text: "“You are building control”" },
      { x: 1265, y: 244, w: 280, text: "No streaks, points, shame, or cliché arabesque" },
    ],
  },
  {
    id: "territory",
    number: "05",
    side: "right",
    color: "#8A7890",
    x: 935,
    y: 371,
    w: 315,
    h: 126,
    title: "Sensory & Cultural Territory",
    lead: "Modern Islamic Minimalism",
    leaves: [
      { x: 1288, y: 369, w: 260, text: "Acoustic: concentric ripples & stillness" },
      { x: 1288, y: 425, w: 260, text: "Material: cotton rag, reed nib, raw stone, brass" },
      { x: 1288, y: 481, w: 260, text: "Light: Fajr dawn & quiet courtyard shadow" },
    ],
  },
  {
    id: "identity",
    number: "06",
    side: "right",
    color: "#788A83",
    x: 930,
    y: 603,
    w: 300,
    h: 126,
    title: "Identity Seeds Next",
    lead: "Visual System Exploration",
    leaves: [
      { x: 1265, y: 588, w: 280, text: "Logo mark: calligraphic قُلْ & breath-arc" },
      { x: 1265, y: 644, w: 280, text: "Typography: Quranic Naskh + modern sans" },
      { x: 1265, y: 700, w: 280, text: "Custom icons & 2D anatomical line illustrations" },
    ],
  },
];

const keywordGroups = [
  {
    title: "Soul & Emotion",
    words: ["Sanctuary", "Devotion", "Unhurried", "Dignity", "Confidence"],
  },
  {
    title: "Sound & Craft",
    words: ["Breath", "Resonance", "Articulation", "Cadence", "Oral Heritage"],
  },
  {
    title: "Material & Light",
    words: ["Fajr Light", "Raw Plaster", "Ink & Cotton", "Still Water", "Warm Brass"],
  },
  {
    title: "Form & Typography",
    words: ["Qalam Stroke", "Concentric Arc", "Generous Margin", "Tactile Minimal", "Clear Legibility"],
  },
];

export function BrandStrategyMindMap() {
  return (
    <main className="qul-board" aria-label="Qul brand strategy mind map">
      <style>{`
        .qul-board {
          --paper: #fbfbf9;
          --ink: #18181b;
          --muted: #6e706f;
          --rule: #d9d9d3;
          position: relative;
          isolation: isolate;
          width: 1600px;
          height: 1050px;
          overflow: hidden;
          color: var(--ink);
          background-color: var(--paper);
          background-image: radial-gradient(#d8d9d3 0.65px, transparent 0.65px);
          background-size: 18px 18px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          box-sizing: border-box;
        }
        .qul-board *, .qul-board *::before, .qul-board *::after { box-sizing: border-box; }
        .qul-board::before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(90deg, rgba(251,251,249,.52), rgba(251,251,249,.12) 30%, rgba(251,251,249,.12) 70%, rgba(251,251,249,.52));
        }
        .q-header {
          height: 96px;
          padding: 24px 48px 20px;
          border-bottom: 1px solid #c9cac4;
          display: grid;
          grid-template-columns: 1fr 1.32fr 1fr;
          align-items: center;
          gap: 30px;
          background: rgba(251,251,249,.77);
        }
        .q-header-item { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
        .q-header-item:nth-child(2) { text-align: center; }
        .q-header-item:nth-child(3) { text-align: right; }
        .q-overline {
          color: #787a77;
          font: 500 9px/1.25 'JetBrains Mono', monospace;
          letter-spacing: .12em;
          text-transform: uppercase;
        }
        .q-header-title {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .105em;
          line-height: 1.35;
          text-transform: uppercase;
        }
        .q-map {
          position: relative;
          height: 732px;
          overflow: hidden;
        }
        .q-wiring {
          position: absolute;
          inset: 0;
          width: 1600px;
          height: 732px;
          overflow: visible;
          pointer-events: none;
        }
        .q-primary, .q-leaf, .q-hub {
          position: absolute;
          z-index: 2;
        }
        .q-primary {
          padding: 15px 17px 13px 20px;
          background: rgba(251,251,249,.9);
          border: 1px solid #d6d7d1;
          box-shadow: 0 3px 9px rgba(34,36,32,.035);
        }
        .q-primary::before {
          content: "";
          position: absolute;
          top: 12px;
          bottom: 12px;
          left: 0;
          width: 2px;
          background: var(--branch);
        }
        .q-primary-top {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 11px;
          color: #747672;
          font: 500 9px/1 'JetBrains Mono', monospace;
          letter-spacing: .07em;
          text-transform: uppercase;
        }
        .q-primary-index { color: var(--branch); font-size: 10px; }
        .q-primary-title { font-size: 10px; font-weight: 700; letter-spacing: .12em; }
        .q-primary-lead {
          font-family: 'Instrument Serif', serif;
          font-size: 22px;
          line-height: 1.03;
          letter-spacing: -.025em;
        }
        .q-leaf {
          min-height: 39px;
          padding: 8px 11px 8px 14px;
          display: flex;
          align-items: center;
          background: rgba(251,251,249,.79);
          border-left: 1px solid var(--branch);
          color: #343532;
          font-size: 10px;
          line-height: 1.35;
          letter-spacing: .002em;
        }
        .q-hub {
          left: 700px;
          top: 278px;
          width: 200px;
          height: 176px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: rgba(251,251,249,.96);
          border: 1px solid #bfc1ba;
          border-radius: 48% 52% 49% 51% / 52% 47% 53% 48%;
          box-shadow: 0 0 0 8px rgba(251,251,249,.35), 0 5px 18px rgba(34,36,32,.045);
        }
        .q-hub::after {
          content: "";
          position: absolute;
          inset: 7px;
          border: 1px solid rgba(167,169,161,.38);
          border-radius: 49% 51% 52% 48% / 46% 54% 48% 52%;
          pointer-events: none;
        }
        .q-hub-arabic {
          margin-top: -4px;
          font: 400 48px/.95 'Amiri', serif;
          direction: rtl;
        }
        .q-hub-latin {
          margin-top: 4px;
          font: 500 10px/1 'JetBrains Mono', monospace;
          letter-spacing: .26em;
        }
        .q-hub-promise {
          margin-top: 10px;
          color: #666862;
          font: italic 16px/1 'Instrument Serif', serif;
        }
        .q-hub-caption {
          position: absolute;
          bottom: -24px;
          color: #858781;
          font: 8px/1 'JetBrains Mono', monospace;
          letter-spacing: .13em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .q-keywords {
          height: 222px;
          border-top: 1px solid #c9cac4;
          padding: 17px 48px 22px;
          background: rgba(251,251,249,.92);
        }
        .q-keyword-heading {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 20px;
          margin-bottom: 17px;
        }
        .q-keyword-title {
          font-size: 10px;
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: .12em;
        }
        .q-keyword-context {
          color: #858781;
          font: 9px/1.2 'JetBrains Mono', monospace;
          letter-spacing: .08em;
          text-transform: uppercase;
        }
        .q-keyword-groups {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 36px;
        }
        .q-keyword-group {
          padding-top: 10px;
          border-top: 1px solid #d8d9d3;
        }
        .q-keyword-group-title {
          margin-bottom: 9px;
          color: #71736f;
          font: 500 9px/1 'JetBrains Mono', monospace;
          letter-spacing: .09em;
          text-transform: uppercase;
        }
        .q-keyword-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 12px;
          row-gap: 7px;
        }
        .q-keyword {
          display: flex;
          gap: 8px;
          align-items: baseline;
          min-width: 0;
          font-size: 10px;
          line-height: 1.2;
          white-space: nowrap;
        }
        .q-keyword-num {
          color: #999b95;
          font: 9px/1 'JetBrains Mono', monospace;
          font-variant-numeric: tabular-nums;
        }
        @media (max-width: 767px) {
          .qul-board { transform-origin: top left; }
        }
      `}</style>

      <header className="q-header">
        <div className="q-header-item">
          <span className="q-overline">Stage 01 · Brand Strategy Mind Map & Keyword Extraction</span>
        </div>
        <div className="q-header-item">
          <span className="q-overline">Qul (قُلْ) — Quran Pronunciation & Tajweed Companion</span>
          <span className="q-header-title">An open field of meaning, learning & sound</span>
        </div>
        <div className="q-header-item">
          <span className="q-overline">Unbiased exploration before moodboards</span>
        </div>
      </header>

      <section className="q-map" aria-label="Six strategy branches radiating from the Qul brand idea">
        <svg className="q-wiring" viewBox="0 0 1600 732" aria-hidden="true">
          <defs>
            {branches.map((branch) => (
              <marker
                key={`marker-${branch.id}`}
                id={`arrow-${branch.id}`}
                markerWidth="7"
                markerHeight="7"
                refX="6"
                refY="3.5"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M0,0 L7,3.5 L0,7" fill="none" stroke={branch.color} strokeWidth="1.1" />
              </marker>
            ))}
          </defs>
          {branches.map((branch, index) => {
            const isLeft = branch.side === "left";
            const primaryEdge = isLeft ? branch.x + branch.w : branch.x;
            const primaryCenterY = branch.y + branch.h / 2;
            const hubX = isLeft ? 707 : 893;
            const hubY = [315, 366, 417][index % 3] + (index > 2 ? 0 : 0);
            const primaryPath = isLeft
              ? `M ${hubX} ${hubY} C ${hubX - 40} ${hubY}, ${primaryEdge + 75} ${primaryCenterY}, ${primaryEdge} ${primaryCenterY}`
              : `M ${hubX} ${hubY} C ${hubX + 40} ${hubY}, ${primaryEdge - 75} ${primaryCenterY}, ${primaryEdge} ${primaryCenterY}`;
            return (
              <g key={`wires-${branch.id}`} fill="none" stroke={branch.color} strokeLinecap="round" strokeLinejoin="round">
                <path d={primaryPath} strokeWidth="1.35" opacity=".79" markerEnd={`url(#arrow-${branch.id})`} />
                {branch.leaves.map((leaf, leafIndex) => {
                  const leafCenterY = leaf.y + 19.5;
                  const startX = isLeft ? branch.x : branch.x + branch.w;
                  const endX = isLeft ? leaf.x + leaf.w : leaf.x;
                  const direction = isLeft ? -1 : 1;
                  const path = `M ${startX} ${primaryCenterY} C ${startX + direction * 35} ${primaryCenterY}, ${endX - direction * 42} ${leafCenterY}, ${endX} ${leafCenterY}`;
                  return (
                    <path
                      key={`${branch.id}-leaf-wire-${leafIndex}`}
                      d={path}
                      strokeWidth=".9"
                      opacity=".62"
                      markerEnd={`url(#arrow-${branch.id})`}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>

        {branches.map((branch) => (
          <div
            key={branch.id}
            className="q-primary"
            style={{
              left: branch.x,
              top: branch.y,
              width: branch.w,
              height: branch.h,
              "--branch": branch.color,
            } as CSSProperties}
          >
            <div className="q-primary-top">
              <span className="q-primary-index">{branch.number}</span>
              <span aria-hidden="true">/</span>
              <span className="q-primary-title">{branch.title}</span>
            </div>
            <div className="q-primary-lead">{branch.lead}</div>
          </div>
        ))}

        {branches.map((branch) =>
          branch.leaves.map((leaf, leafIndex) => (
            <div
              key={`${branch.id}-leaf-${leafIndex}`}
              className="q-leaf"
              style={{
                left: leaf.x,
                top: leaf.y,
                width: leaf.w,
                "--branch": branch.color,
              } as CSSProperties}
            >
              {leaf.text}
            </div>
          )),
        )}

        <div className="q-hub">
          <span className="q-hub-arabic">قُلْ</span>
          <span className="q-hub-latin">QUL</span>
          <span className="q-hub-promise">Recite with confidence.</span>
          <span className="q-hub-caption">The center of the practice</span>
        </div>
      </section>

      <section className="q-keywords" aria-label="Twenty selected brand and visual keywords">
        <div className="q-keyword-heading">
          <h2 className="q-keyword-title">20 Selected Brand & Visual Keywords</h2>
          <span className="q-keyword-context">For web moodboard hunting · Pinterest · Behance · Cosmos</span>
        </div>
        <div className="q-keyword-groups">
          {keywordGroups.map((group, groupIndex) => (
            <div className="q-keyword-group" key={group.title}>
              <div className="q-keyword-group-title">{group.title}</div>
              <div className="q-keyword-list">
                {group.words.map((word, wordIndex) => {
                  const number = String(groupIndex * 5 + wordIndex + 1).padStart(2, "0");
                  return (
                    <div className="q-keyword" key={word}>
                      <span className="q-keyword-num">{number}</span>
                      <span>{word}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
