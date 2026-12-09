import "./_group.css";

const references = [
  {
    src: "/__mockup/images/web-moodboards/b1-arch1-1.jpg",
    alt: "Sunlit courtyard with sculptural shadows",
    label: "01 / COURTYARD LIGHT",
    note: "Light as hierarchy",
  },
  {
    src: "/__mockup/images/web-moodboards/b1-arch1-2.jpg",
    alt: "Quiet minimalist architecture in warm plaster",
    label: "02 / RAW PLASTER",
    note: "Zero visual noise",
  },
  {
    src: "/__mockup/images/web-moodboards/b1-arch2-1.jpg",
    alt: "Morning sunlight passing through a stone arch",
    label: "03 / FAJR LIGHT",
    note: "A beginning, not a spotlight",
  },
  {
    src: "/__mockup/images/web-moodboards/b1-arch2-2.jpg",
    alt: "Classical arch meeting contemporary geometry",
    label: "04 / FORM & THRESHOLD",
    note: "Room to enter slowly",
  },
  {
    src: "/__mockup/images/web-moodboards/b1-arch3-1.jpg",
    alt: "Tactile ceramic object with brushed brass detail",
    label: "05 / HAND & MATERIAL",
    note: "Handmade glaze vs. raw stone",
  },
  {
    src: "/__mockup/images/web-moodboards/b1-arch3-2.jpg",
    alt: "Handmade emerald Moroccan zellige tile",
    label: "06 / ZELLIGE",
    note: "A single deep note",
  },
];

const palette = [
  { name: "Warm Limestone", hex: "#F6F2EA", color: "#F6F2EA" },
  { name: "Sunlit Travertine", hex: "#E4D8C4", color: "#E4D8C4" },
  { name: "Deep Zellige", hex: "#0E4A42", color: "#0E4A42" },
  { name: "Brushed Brass", hex: "#B89152", color: "#B89152" },
  { name: "Deep Shadow Ink", hex: "#1B2220", color: "#1B2220" },
];

export function SacredArchitectureLight() {
  return (
    <main
      className="font-outfit relative h-[920px] w-[1440px] overflow-hidden"
      style={{ background: "#F6F2EA", color: "#1B2220" }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "radial-gradient(#877c69 0.55px, transparent 0.55px)",
          backgroundSize: "7px 7px",
        }}
      />

      <header className="absolute left-[64px] right-[64px] top-[34px] flex items-center justify-between border-b border-[#1B2220]/20 pb-[16px]">
        <div className="flex items-center gap-[12px]">
          <span className="font-arabic text-[28px] leading-none text-[#0E4A42]">قُلْ</span>
          <span className="h-[21px] w-px bg-[#1B2220]/25" />
          <span className="text-[10px] font-medium uppercase tracking-[0.22em]">Qul / Brand world</span>
        </div>
        <div className="font-mono-meta flex items-center gap-[25px] text-[9px] uppercase tracking-[0.12em] text-[#1B2220]/65">
          <span>Identity direction</span>
          <span>Stage 02 · Web-sourced moodboard</span>
          <span>01 / 04</span>
        </div>
      </header>

      <section className="absolute left-[64px] top-[93px] w-[410px]">
        <p className="font-mono-meta mb-[12px] text-[9px] uppercase tracking-[0.18em] text-[#0E4A42]">
          Board 01 — Sacred architecture & quiet light
        </p>
        <h1 className="font-cormorant text-[51px] leading-[0.91] tracking-[-0.035em]">
          A place for
          <br />
          every letter.
        </h1>
        <p className="mt-[15px] max-w-[345px] text-[12px] leading-[1.65] text-[#1B2220]/72">
          A calm architectural space where every letter has room to breathe.
          Building a confident, accurate, lifelong vocal connection with the Quran.
        </p>
      </section>

      <div className="absolute left-[64px] top-[320px] w-[380px] border-t border-[#1B2220]/25 pt-[14px]">
        <p className="font-mono-meta mb-[9px] text-[8px] uppercase tracking-[0.2em] text-[#1B2220]/55">
          Mapped strategy / 20 principles
        </p>
        <div className="flex flex-wrap gap-x-[16px] gap-y-[8px]">
          {[
            ["01", "Sanctuary"],
            ["03", "Unhurried"],
            ["11", "Fajr Light"],
            ["12", "Raw Plaster"],
            ["15", "Warm Brass"],
            ["18", "Generous Margin"],
          ].map(([number, word]) => (
            <div key={number} className="flex items-baseline gap-[6px]">
              <span className="font-mono-meta text-[8px] text-[#B89152]">{number}</span>
              <span className="text-[10px] tracking-[0.01em]">{word}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="absolute left-[490px] top-[89px] h-[670px] w-[690px]" aria-label="Architectural reference collage">
        <figure className="absolute left-0 top-0 w-[318px]">
          <div className="h-[245px] overflow-hidden bg-[#E4D8C4]">
            <img src={references[0].src} alt={references[0].alt} className="h-full w-full object-cover" />
          </div>
          <figcaption className="font-mono-meta mt-[8px] flex justify-between text-[8px] uppercase tracking-[0.11em] text-[#1B2220]/65">
            <span>{references[0].label}</span><span>{references[0].note}</span>
          </figcaption>
        </figure>
        <figure className="absolute left-[343px] top-[7px] w-[190px]">
          <div className="h-[158px] overflow-hidden bg-[#E4D8C4]">
            <img src={references[1].src} alt={references[1].alt} className="h-full w-full object-cover" />
          </div>
          <figcaption className="font-mono-meta mt-[8px] text-[8px] uppercase tracking-[0.11em] text-[#1B2220]/65">
            {references[1].label}
          </figcaption>
        </figure>
        <figure className="absolute left-[343px] top-[210px] w-[320px]">
          <div className="h-[235px] overflow-hidden bg-[#E4D8C4]">
            <img src={references[2].src} alt={references[2].alt} className="h-full w-full object-cover" />
          </div>
          <figcaption className="font-mono-meta mt-[8px] flex justify-between text-[8px] uppercase tracking-[0.11em] text-[#1B2220]/65">
            <span>{references[2].label}</span><span>{references[2].note}</span>
          </figcaption>
        </figure>
        <figure className="absolute left-[0px] top-[306px] w-[220px]">
          <div className="h-[178px] overflow-hidden bg-[#E4D8C4]">
            <img src={references[3].src} alt={references[3].alt} className="h-full w-full object-cover" />
          </div>
          <figcaption className="font-mono-meta mt-[8px] text-[8px] uppercase tracking-[0.11em] text-[#1B2220]/65">
            {references[3].label}
          </figcaption>
        </figure>
        <figure className="absolute left-[246px] top-[501px] w-[203px]">
          <div className="h-[137px] overflow-hidden bg-[#E4D8C4]">
            <img src={references[4].src} alt={references[4].alt} className="h-full w-full object-cover" />
          </div>
          <figcaption className="font-mono-meta mt-[8px] text-[8px] uppercase tracking-[0.11em] text-[#1B2220]/65">
            {references[4].label}
          </figcaption>
        </figure>
        <figure className="absolute left-[477px] top-[478px] w-[186px]">
          <div className="h-[160px] overflow-hidden bg-[#0E4A42]">
            <img src={references[5].src} alt={references[5].alt} className="h-full w-full object-cover" />
          </div>
          <figcaption className="font-mono-meta mt-[8px] flex justify-between text-[8px] uppercase tracking-[0.11em] text-[#1B2220]/65">
            <span>{references[5].label}</span><span>Glaze / stone</span>
          </figcaption>
        </figure>
        <div className="font-mono-meta absolute left-[247px] top-[328px] w-[83px] border-l border-[#B89152] pl-[9px] text-[8px] leading-[1.6] text-[#1B2220]/65">
          Light as
          <br />
          hierarchy
        </div>
        <div className="font-mono-meta absolute left-[0px] top-[510px] w-[208px] text-[8px] uppercase tracking-[0.1em] text-[#1B2220]/50">
          Silence is a material, too.
        </div>
      </section>

      <aside className="absolute right-[64px] top-[93px] w-[174px]">
        <div className="border-t border-[#1B2220]/25 pt-[11px]">
          <p className="font-mono-meta text-[8px] uppercase tracking-[0.18em] text-[#1B2220]/55">Voice & type</p>
          <div className="mt-[16px] border-b border-[#1B2220]/15 pb-[13px]">
            <p className="font-arabic text-[60px] leading-[0.9] text-[#0E4A42]" dir="rtl">قُلْ</p>
            <p className="font-mono-meta mt-[8px] text-[8px] uppercase tracking-[0.14em] text-[#1B2220]/55">Amiri / Arabic mark</p>
          </div>
          <p className="font-cormorant mt-[18px] text-[23px] italic leading-[1.05]">Recite with confidence.</p>
          <p className="font-mono-meta mt-[9px] text-[8px] uppercase tracking-[0.12em] text-[#1B2220]/55">Cormorant Garamond / Latin voice</p>
          <p className="mt-[17px] text-[10px] leading-[1.55] text-[#1B2220]/70">
            Respectful, assured, never hurried. A companion for a lifetime of recitation.
          </p>
        </div>

        <div className="mt-[34px] border-t border-[#1B2220]/25 pt-[11px]">
          <p className="font-mono-meta mb-[13px] text-[8px] uppercase tracking-[0.18em] text-[#1B2220]/55">Pulled from the references</p>
          <div className="space-y-[10px]">
            {palette.map((swatch) => (
              <div key={swatch.hex} className="flex items-center gap-[9px]">
                <span className="h-[22px] w-[29px] border border-[#1B2220]/15" style={{ background: swatch.color }} />
                <span className="min-w-0 flex-1 text-[9px] leading-[1.2]">{swatch.name}</span>
                <span className="font-mono-meta text-[8px] text-[#1B2220]/55">{swatch.hex}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <div className="absolute bottom-[64px] left-[64px] flex items-end gap-[25px]">
        <div className="font-cormorant text-[29px] italic leading-none text-[#0E4A42]">“Every letter, held with care.”</div>
        <p className="font-mono-meta max-w-[245px] text-[8px] uppercase leading-[1.6] tracking-[0.12em] text-[#1B2220]/55">
          The visual promise: a gentle space to return, listen, learn, and recite.
        </p>
      </div>

      <footer className="font-mono-meta absolute bottom-[31px] left-[64px] right-[64px] flex justify-between border-t border-[#1B2220]/20 pt-[11px] text-[8px] uppercase tracking-[0.15em] text-[#1B2220]/52">
        <span>Qul — lifelong Quranic recitation mastery</span>
        <span>Sanctuary / Unhurried / Fajr light</span>
        <span>Studio study · 2025</span>
      </footer>
    </main>
  );
}
