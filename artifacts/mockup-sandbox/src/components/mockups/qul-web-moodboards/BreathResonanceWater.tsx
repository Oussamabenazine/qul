import "./_group.css";

const references = [
  {
    src: "/__mockup/images/web-moodboards/b3-res1-1.jpg",
    title: "Concentric water / dark surface",
    code: "01 — STILL WATER",
    className: "absolute left-[42px] top-[136px] h-[286px] w-[352px]",
    imageClass: "object-[50%_50%]",
  },
  {
    src: "/__mockup/images/web-moodboards/b3-res1-2.jpg",
    title: "Acoustic rings / water",
    code: "02 — RESONANCE",
    className: "absolute left-[306px] top-[454px] h-[180px] w-[235px]",
    imageClass: "object-[50%_50%]",
  },
  {
    src: "/__mockup/images/web-moodboards/b3-res2-1.jpg",
    title: "Minimal sound-wave mark",
    code: "03 — SOUND MADE VISIBLE",
    className: "absolute left-[587px] top-[150px] h-[186px] w-[300px]",
    imageClass: "object-[50%_50%]",
  },
  {
    src: "/__mockup/images/web-moodboards/b3-res2-2.jpg",
    title: "Acoustic geometry / identity",
    code: "04 — ARTICULATION",
    className: "absolute left-[648px] top-[364px] h-[266px] w-[240px]",
    imageClass: "object-[50%_50%]",
  },
  {
    src: "/__mockup/images/web-moodboards/b3-res3-1.jpg",
    title: "Wabi-sabi / tactile ceramics",
    code: "05 — TACTILE MINIMAL",
    className: "absolute right-[45px] top-[149px] h-[300px] w-[255px]",
    imageClass: "object-[50%_50%]",
  },
  {
    src: "/__mockup/images/web-moodboards/b3-res3-2.jpg",
    title: "Organic stone / matte stillness",
    code: "06 — BREATH & CADENCE",
    className: "absolute right-[84px] top-[477px] h-[152px] w-[216px]",
    imageClass: "object-[50%_50%]",
  },
];

const palette = [
  { name: "Obsidian", hex: "#141918", color: "#141918" },
  { name: "Abyssal teal", hex: "#0F3D3C", color: "#0F3D3C" },
  { name: "Luminous ivory", hex: "#F4EFE6", color: "#F4EFE6" },
  { name: "Warm stone", hex: "#D6C9B6", color: "#D6C9B6" },
  { name: "Resonance gold", hex: "#D1AE6B", color: "#D1AE6B" },
];

const keywords = [
  ["05", "Confidence"],
  ["06", "Breath"],
  ["07", "Resonance"],
  ["08", "Articulation"],
  ["09", "Cadence"],
  ["14", "Still water"],
  ["17", "Concentric arc"],
  ["19", "Tactile minimal"],
];

export function BreathResonanceWater() {
  return (
    <main className="relative h-[920px] w-[1440px] overflow-hidden bg-[#141918] text-[#F4EFE6]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#a7a08e 0.45px, transparent 0.45px)", backgroundSize: "5px 5px" }} />
      <div className="absolute inset-y-0 left-[922px] w-px bg-[#D6C9B6]/20" />

      <header className="absolute left-[42px] right-[45px] top-[31px] flex items-start justify-between border-b border-[#D6C9B6]/25 pb-[15px]">
        <div className="flex items-center gap-3">
          <span className="font-arabic text-[27px] leading-none text-[#D1AE6B]">قُلْ</span>
          <span className="h-5 w-px bg-[#D6C9B6]/35" />
          <span className="font-outfit text-[10px] font-medium uppercase tracking-[0.25em] text-[#D6C9B6]">Qul — identity explorations</span>
        </div>
        <div className="flex gap-8 font-mono-meta text-[9px] uppercase tracking-[0.12em] text-[#D6C9B6]/75">
          <span>Studio pinboard / 03</span>
          <span>Stage 02 · web-sourced</span>
          <span>1440 × 920</span>
        </div>
      </header>

      <section className="absolute left-[42px] top-[77px] z-10 w-[500px]">
        <div className="mb-2 flex items-center gap-2 font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#D1AE6B]">
          <span className="h-px w-7 bg-[#D1AE6B]" />
          Board 03 / breath, resonance & still water
        </div>
        <h1 className="font-editorial text-[42px] leading-[0.98] tracking-[-0.02em] text-[#F4EFE6]">Voice radiating<br />from stillness.</h1>
        <p className="mt-3 max-w-[390px] font-outfit text-[12px] font-light leading-[1.65] tracking-[0.02em] text-[#D6C9B6]/80">
          Acoustic precision meets nocturnal Fajr calm. A visual language for building a confident, accurate, lifelong vocal connection with the Quran.
        </p>
      </section>

      <section aria-label="Curated visual references" className="absolute inset-0">
        {references.map((item, index) => (
          <figure key={item.src} className={`${item.className} group`}>
            <div className="relative h-full w-full overflow-hidden border border-[#D6C9B6]/20 bg-[#0F3D3C]/25">
              <img src={item.src} alt={item.title} className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] ${item.imageClass}`} />
              <span className="absolute left-2 top-2 border border-[#F4EFE6]/40 bg-[#141918]/65 px-2 py-1 font-mono-meta text-[8px] tracking-[0.12em] text-[#F4EFE6]">Q / 0{index + 1}</span>
            </div>
            <figcaption className="mt-[7px] flex items-center justify-between gap-2 font-mono-meta text-[8px] uppercase tracking-[0.1em] text-[#D6C9B6]/80">
              <span>{item.code}</span><span className="text-[#D1AE6B]">↗</span>
            </figcaption>
          </figure>
        ))}
      </section>

      <div className="absolute left-[423px] top-[358px] z-10 flex h-[76px] w-[76px] items-center justify-center rounded-full border border-[#D1AE6B]/45 bg-[#141918]/90">
        <div className="absolute h-[55px] w-[55px] rounded-full border border-[#D1AE6B]/30" />
        <div className="absolute h-[34px] w-[34px] rounded-full border border-[#D1AE6B]/40" />
        <span className="font-arabic text-[32px] leading-none text-[#F4EFE6]">قُلْ</span>
      </div>

      <aside className="absolute right-[45px] top-[78px] w-[255px]">
        <div className="mb-4 flex items-center justify-between border-b border-[#D6C9B6]/25 pb-2">
          <span className="font-mono-meta text-[9px] uppercase tracking-[0.17em] text-[#D1AE6B]">Reference palette</span>
          <span className="font-mono-meta text-[8px] text-[#D6C9B6]/50">01—05</span>
        </div>
        <div className="space-y-[9px]">
          {palette.map((swatch) => (
            <div key={swatch.hex} className="flex items-center gap-3">
              <span className="h-[25px] w-[36px] border border-[#F4EFE6]/20" style={{ backgroundColor: swatch.color }} />
              <span className="flex-1 font-outfit text-[10px] text-[#F4EFE6]/85">{swatch.name}</span>
              <span className="font-mono-meta text-[8px] text-[#D6C9B6]/60">{swatch.hex}</span>
            </div>
          ))}
        </div>
        <div className="mt-[22px] border-t border-[#D6C9B6]/25 pt-[15px]">
          <div className="font-mono-meta text-[9px] uppercase tracking-[0.17em] text-[#D1AE6B]">Type / voice</div>
          <div className="mt-[11px] flex items-end gap-3">
            <span className="font-arabic text-[54px] leading-[0.9] text-[#F4EFE6]">قُلْ</span>
            <span className="pb-1 font-mono-meta text-[8px] uppercase tracking-[0.1em] text-[#D6C9B6]/60">Amiri<br />luminous ivory</span>
          </div>
          <p className="mt-3 font-editorial text-[22px] italic leading-none text-[#D6C9B6]">Recite with confidence.</p>
          <p className="mt-[6px] font-outfit text-[9px] uppercase tracking-[0.18em] text-[#D1AE6B]">Instrument Serif / soft authority</p>
        </div>
      </aside>

      <section className="absolute bottom-[153px] left-[42px] w-[505px] border-t border-[#D6C9B6]/25 pt-[12px]">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono-meta text-[9px] uppercase tracking-[0.17em] text-[#D1AE6B]">Mapped strategy / 20 keywords</span>
          <span className="font-mono-meta text-[8px] text-[#D6C9B6]/55">signal → feeling</span>
        </div>
        <div className="grid grid-cols-4 gap-x-4 gap-y-[10px]">
          {keywords.map(([number, word]) => (
            <div key={number} className="flex items-baseline gap-[7px] border-b border-[#D6C9B6]/10 pb-[5px]">
              <span className="font-mono-meta text-[8px] text-[#D1AE6B]">{number}</span>
              <span className="font-outfit text-[10px] text-[#F4EFE6]/85">{word}</span>
            </div>
          ))}
        </div>
      </section>

      <aside className="absolute bottom-[153px] right-[45px] w-[255px] border-t border-[#D6C9B6]/25 pt-[12px]">
        <span className="font-mono-meta text-[9px] uppercase tracking-[0.17em] text-[#D1AE6B]">Curator notes</span>
        <ul className="mt-3 space-y-[9px] font-outfit text-[10px] font-light leading-[1.35] text-[#D6C9B6]/85">
          <li className="flex gap-2"><span className="text-[#D1AE6B]">—</span>Sound made visible without noise</li>
          <li className="flex gap-2"><span className="text-[#D1AE6B]">—</span>Organic stillness &amp; breath cadence</li>
          <li className="flex gap-2"><span className="text-[#D1AE6B]">—</span>High-contrast dark sanctuary</li>
        </ul>
      </aside>

      <footer className="absolute bottom-[31px] left-[42px] right-[45px] flex items-end justify-between border-t border-[#D6C9B6]/25 pt-[13px]">
        <div className="flex items-center gap-5">
          <span className="font-arabic text-[25px] leading-none text-[#D1AE6B]">قُلْ</span>
          <span className="h-[25px] w-px bg-[#D6C9B6]/30" />
          <div>
            <p className="font-editorial text-[19px] leading-none text-[#F4EFE6]">Recite with confidence.</p>
            <p className="mt-1 font-mono-meta text-[8px] uppercase tracking-[0.15em] text-[#D6C9B6]/55">A lifelong relationship with the sound of revelation</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono-meta text-[8px] uppercase tracking-[0.15em] text-[#D6C9B6]/60">QUL / VISUAL TERRITORY 03</p>
          <p className="mt-1 font-mono-meta text-[8px] tracking-[0.08em] text-[#D1AE6B]">BREATH · RESONANCE · STILL WATER</p>
        </div>
      </footer>
    </main>
  );
}
