import "./_group.css";

const references = [
  {
    src: "/__mockup/images/web-moodboards/b2-ink1-1.webp",
    alt: "Modern Arabic calligraphy brand identity",
    title: "01 / Identity as invocation",
    detail: "Modern Arabic calligraphy brand identity",
    className: "left-[72px] top-[150px] w-[288px] h-[230px]",
    imageClass: "h-[190px]",
  },
  {
    src: "/__mockup/images/web-moodboards/b2-ink1-2.webp",
    alt: "Contemporary Arabic calligraphic mark study",
    title: "02 / The mark, considered",
    detail: "Contemporary calligraphic mark study",
    className: "left-[388px] top-[112px] w-[224px] h-[220px]",
    imageClass: "h-[180px]",
  },
  {
    src: "/__mockup/images/web-moodboards/b2-ink2-1.jpg",
    alt: "Editorial typography hierarchy and grid",
    title: "03 / A measured page",
    detail: "Editorial hierarchy & typographic grid",
    className: "left-[646px] top-[141px] w-[322px] h-[245px]",
    imageClass: "h-[205px]",
  },
  {
    src: "/__mockup/images/web-moodboards/b2-ink2-2.jpg",
    alt: "Minimalist editorial print spread",
    title: "04 / Space that listens",
    detail: "Minimalist editorial print spread",
    className: "left-[1000px] top-[131px] w-[354px] h-[289px]",
    imageClass: "h-[249px]",
  },
  {
    src: "/__mockup/images/web-moodboards/b2-ink3-1.jpg",
    alt: "Traditional carved reed qalam pen for Naskh",
    title: "05 / A tool with memory",
    detail: "Carved reed qalam pen for Naskh",
    className: "left-[88px] top-[433px] w-[278px] h-[264px]",
    imageClass: "h-[224px]",
  },
  {
    src: "/__mockup/images/web-moodboards/b2-ink3-2.jpg",
    alt: "Qalam nib craft and ink precision",
    title: "06 / Precision in the hand",
    detail: "Qalam nib craft & ink precision",
    className: "left-[1076px] top-[472px] w-[276px] h-[250px]",
    imageClass: "h-[210px]",
  },
];

const palette = [
  { name: "Cotton Rag Ivory", hex: "#F9F6EF", color: "#F9F6EF" },
  { name: "Deep Botanical Ink", hex: "#12382F", color: "#12382F" },
  { name: "Warm Parchment Sand", hex: "#E3D6C0", color: "#E3D6C0" },
  { name: "Muted Gold Leaf", hex: "#B68D46", color: "#B68D46" },
  { name: "Espresso Charcoal", hex: "#201D1A", color: "#201D1A" },
];

const keywords = [
  ["02", "Devotion"],
  ["04", "Dignity"],
  ["10", "Oral Heritage"],
  ["13", "Ink & Cotton"],
  ["16", "Qalam Stroke"],
  ["20", "Clear Legibility"],
];

export function LivingInkManuscript() {
  return (
    <main
      className="relative h-[920px] w-[1440px] overflow-hidden text-[#201D1A]"
      style={{
        backgroundColor: "#F9F6EF",
        backgroundImage:
          "radial-gradient(ellipse at 51% 47%, rgba(227,214,192,.23), transparent 43%), linear-gradient(90deg, rgba(18,56,47,.025) 1px, transparent 1px), linear-gradient(rgba(18,56,47,.025) 1px, transparent 1px)",
        backgroundSize: "auto, 42px 42px, 42px 42px",
      }}
    >
      <div className="pointer-events-none absolute inset-[18px] border border-[#12382F]/15" />
      <div className="pointer-events-none absolute left-[28px] top-[28px] h-[5px] w-[5px] rounded-full bg-[#B68D46]" />
      <div className="pointer-events-none absolute right-[28px] top-[28px] h-[5px] w-[5px] rounded-full bg-[#B68D46]" />

      <header className="absolute left-[54px] right-[54px] top-[40px] flex items-end justify-between border-b border-[#12382F]/25 pb-[14px]">
        <div className="flex items-end gap-[18px]">
          <div className="font-outfit text-[11px] font-medium uppercase tracking-[0.25em] text-[#12382F]">
            QUL / قُلْ
          </div>
          <div className="h-[14px] w-px bg-[#12382F]/30" />
          <div className="font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#6E6A5F]">
            Brand direction / 2025
          </div>
        </div>
        <div className="font-mono-meta text-[9px] uppercase tracking-[0.18em] text-[#6E6A5F]">
          Studio moodboard <span className="px-2 text-[#B68D46]">/</span> 02
        </div>
      </header>

      <section className="absolute left-[56px] top-[82px] z-10">
        <div className="font-mono-meta text-[9px] uppercase tracking-[0.2em] text-[#B68D46]">
          Stage 02 <span className="mx-1 text-[#12382F]/35">—</span> Web-sourced study
        </div>
        <h1 className="mt-[5px] font-editorial text-[29px] leading-none tracking-[-0.025em] text-[#12382F]">
          Living Ink <span className="px-1 text-[#B68D46]">&</span> Modern Manuscript
        </h1>
      </section>

      {references.map((reference) => (
        <figure
          key={reference.src}
          className={`absolute ${reference.className} z-[1]`}
        >
          <div className="overflow-hidden border border-[#12382F]/20 bg-[#E3D6C0]/35 p-[4px]">
            <img
              src={reference.src}
              alt={reference.alt}
              className={`block w-full object-cover ${reference.imageClass}`}
            />
          </div>
          <figcaption className="mt-[7px] flex items-baseline justify-between gap-2">
            <span className="font-mono-meta text-[8px] uppercase tracking-[0.08em] text-[#12382F]">
              {reference.title}
            </span>
            <span className="truncate text-right font-outfit text-[8px] tracking-[0.015em] text-[#777164]">
              {reference.detail}
            </span>
          </figcaption>
        </figure>
      ))}

      <aside className="absolute left-[390px] top-[393px] z-[2] w-[626px] border-y border-[#12382F]/25 py-[19px]">
        <div className="flex items-start justify-between">
          <span className="font-mono-meta text-[8px] uppercase tracking-[0.2em] text-[#B68D46]">
            Voice / practice / lineage
          </span>
          <span className="font-mono-meta text-[8px] uppercase tracking-[0.18em] text-[#777164]">
            A lifelong relationship with recitation
          </span>
        </div>
        <div className="mt-[8px] flex items-center justify-between">
          <span className="font-arabic-naskh text-[78px] leading-[0.92] text-[#12382F]" dir="rtl">
            قُلْ
          </span>
          <div className="mx-[24px] h-px flex-1 bg-[#B68D46]/50" />
          <span className="font-arabic text-[32px] leading-[1.35] text-[#12382F]" dir="rtl">
            وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
          </span>
        </div>
        <div className="mt-[14px] flex items-end justify-between border-t border-[#12382F]/15 pt-[11px]">
          <div>
            <p className="font-editorial text-[28px] leading-none text-[#201D1A]">
              Recite with confidence.
            </p>
            <p className="mt-[7px] max-w-[410px] font-outfit text-[10px] leading-[1.55] tracking-[0.01em] text-[#6E6A5F]">
              Timeless manuscript poise translated for modern daily practice.
            </p>
          </div>
          <span className="font-mono-meta text-[8px] uppercase tracking-[0.16em] text-[#12382F]/65">
            Arabic / Latin
          </span>
        </div>
      </aside>

      <div className="absolute left-[390px] top-[703px] z-[2] flex w-[626px] items-start justify-between gap-[24px]">
        <div className="w-[204px]">
          <p className="font-mono-meta text-[8px] uppercase tracking-[0.18em] text-[#B68D46]">
            Curator notes
          </p>
          <ul className="mt-[10px] space-y-[6px] font-outfit text-[9px] tracking-[0.01em] text-[#4F4B43]">
            <li className="flex gap-2"><span className="text-[#B68D46]">01</span> Qalam proportion & optical rhythm</li>
            <li className="flex gap-2"><span className="text-[#B68D46]">02</span> Generous margins as reverence</li>
            <li className="flex gap-2"><span className="text-[#B68D46]">03</span> Editorial clarity over decoration</li>
          </ul>
        </div>
        <div className="w-[385px]">
          <p className="font-mono-meta text-[8px] uppercase tracking-[0.18em] text-[#B68D46]">
            Palette / pigment & substrate
          </p>
          <div className="mt-[10px] flex gap-[13px]">
            {palette.map((swatch) => (
              <div key={swatch.hex} className="min-w-0 flex-1">
                <div
                  className="h-[25px] border border-[#201D1A]/15"
                  style={{ backgroundColor: swatch.color }}
                />
                <p className="mt-[5px] truncate font-outfit text-[8px] text-[#4F4B43]">
                  {swatch.name}
                </p>
                <p className="mt-[1px] font-mono-meta text-[7px] tracking-[0.02em] text-[#8A8477]">
                  {swatch.hex}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="absolute left-[396px] top-[840px] z-[2] w-[610px]">
        <div className="mb-[9px] flex items-center justify-between">
          <span className="font-mono-meta text-[8px] uppercase tracking-[0.2em] text-[#B68D46]">
            Strategy map / selected from 20
          </span>
          <span className="font-mono-meta text-[7px] uppercase tracking-[0.16em] text-[#8A8477]">
            Principles, not ornament
          </span>
        </div>
        <div className="flex flex-wrap gap-x-[18px] gap-y-[6px]">
          {keywords.map(([number, keyword]) => (
            <div key={number} className="flex items-baseline gap-[5px]">
              <span className="font-mono-meta text-[8px] text-[#B68D46]">{number}</span>
              <span className="font-outfit text-[9px] text-[#12382F]">{keyword}</span>
            </div>
          ))}
        </div>
      </aside>

      <footer className="absolute bottom-[31px] left-[54px] right-[54px] flex items-center justify-between border-t border-[#12382F]/20 pt-[10px]">
        <span className="font-mono-meta text-[8px] uppercase tracking-[0.17em] text-[#777164]">
          Qul / قُلْ <span className="px-2 text-[#B68D46]">—</span> Recitation, made clear
        </span>
        <span className="font-mono-meta text-[8px] uppercase tracking-[0.17em] text-[#777164]">
          Visual territory 02 <span className="px-2 text-[#B68D46]">/</span> Living ink & modern manuscript
        </span>
      </footer>
    </main>
  );
}
