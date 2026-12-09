import "./_group.css";

export function TheQuietMushaf() {
  const palette = [
    { name: "Burnished Ivory", hex: "#F9F5EC", material: "Rag paper" },
    { name: "Deep Botanical", hex: "#113D33", material: "Forest ink" },
    { name: "Heirloom Sand", hex: "#E2D5BE", material: "Lime plaster" },
    { name: "Muted Gold Leaf", hex: "#B8924A", material: "Brushed brass" },
    { name: "Warm Espresso", hex: "#23201C", material: "Sumi charcoal" },
  ];

  return (
    <main className="relative mx-auto h-[800px] w-full max-w-[1280px] overflow-hidden bg-[#F9F5EC] text-[#23201C]">
      <div className="pointer-events-none absolute inset-[18px] border border-[#B8924A]/45" />
      <div className="pointer-events-none absolute inset-[24px] border border-[#B8924A]/20" />

      <header className="relative z-10 flex h-[73px] items-center justify-between border-b border-[#113D33]/20 px-[52px]">
        <div className="flex items-center gap-3">
          <span className="font-arabic-naskh text-[31px] leading-none text-[#113D33]" lang="ar" dir="rtl">قُلْ</span>
          <span className="h-7 w-px bg-[#B8924A]/70" />
          <span className="font-dm text-[9px] font-medium uppercase tracking-[.25em] text-[#113D33]">Qul / Brand direction</span>
        </div>
        <div className="font-dm text-[9px] uppercase tracking-[.2em] text-[#756c5d]">Identity study <span className="mx-2 text-[#B8924A]">·</span> 03 / 06</div>
      </header>

      <section className="relative grid h-[468px] grid-cols-[1.06fr_.94fr] gap-[34px] px-[52px] pt-[27px]">
        <div className="relative h-[418px] overflow-hidden">
          <img
            src="/__mockup/images/mood-mushaf-paper.jpg"
            alt="Handmade ivory pages resting on forest emerald linen"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102b24]/75 via-transparent to-[#102b24]/5" />
          <div className="absolute left-5 top-5 flex items-center gap-2 font-dm text-[8px] uppercase tracking-[.24em] text-[#F9F5EC]">
            <span className="h-px w-7 bg-[#D8BD82]" /> Material study / 01
          </div>
          <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-[#F9F5EC]">
            <div>
              <p className="font-fraunces text-[24px] italic leading-tight">A practice held<br />in the hand.</p>
              <p className="mt-3 font-dm text-[8px] uppercase tracking-[.2em] text-[#E2D5BE]">Cotton rag · emerald linen · quiet light</p>
            </div>
            <span className="font-arabic-naskh text-[40px] leading-none text-[#D8BD82]" lang="ar" dir="rtl">قُلْ</span>
          </div>
          <div className="absolute bottom-[19px] right-[19px] h-9 w-9 border border-[#D8BD82]/70">
            <div className="absolute inset-[5px] rotate-45 border border-[#D8BD82]/60" />
          </div>
        </div>

        <div className="relative flex h-[418px] flex-col">
          <div className="flex items-center gap-3">
            <span className="font-dm text-[9px] uppercase tracking-[.24em] text-[#8a7755]">Direction C</span>
            <span className="h-px flex-1 bg-[#B8924A]/55" />
            <span className="font-dm text-[9px] text-[#8a7755]">The Quiet Mushaf</span>
          </div>
          <div className="mt-5 flex items-start justify-between">
            <div>
              <h1 className="font-fraunces text-[55px] font-normal leading-[.88] tracking-[-.055em] text-[#113D33]">The Quiet<br />Mushaf</h1>
              <p className="mt-4 max-w-[310px] font-cormorant text-[18px] leading-[1.2] text-[#625a4d]">A respectful companion for the small, steady work of recitation.</p>
            </div>
            <div className="relative mt-1 flex h-[76px] w-[76px] shrink-0 items-center justify-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <circle cx="50" cy="50" r="43" fill="none" stroke="#B8924A" strokeWidth=".8" />
                <circle cx="50" cy="50" r="37" fill="none" stroke="#B8924A" strokeWidth=".45" />
                <path d="M50 7 55 45 93 50 55 55 50 93 45 55 7 50 45 45Z" fill="none" stroke="#B8924A" strokeWidth=".7" />
                <path d="M22 22 50 30 78 22 70 50 78 78 50 70 22 78 30 50Z" fill="none" stroke="#B8924A" strokeWidth=".5" />
              </svg>
              <span className="font-arabic-naskh text-[23px] text-[#113D33]" lang="ar" dir="rtl">قَ</span>
            </div>
          </div>

          <div className="mt-[19px] grid grid-cols-[1.06fr_.94fr] gap-5 border-t border-[#B8924A]/45 pt-3">
            <div>
              <p className="font-dm text-[8px] uppercase tracking-[.22em] text-[#8a7755]">Voice / one</p>
              <p className="mt-1 font-dm text-[15px] font-medium tracking-[-.03em] text-[#113D33]">“Recite with confidence.”</p>
              <p className="mt-2 font-cormorant text-[15px] italic leading-tight text-[#685e4f]">“Let’s practice.”</p>
            </div>
            <div className="border-l border-[#B8924A]/35 pl-4">
              <p className="font-dm text-[8px] uppercase tracking-[.22em] text-[#8a7755]">Voice / two</p>
              <p className="mt-1 font-cormorant text-[15px] italic leading-tight text-[#685e4f]">“Try again slowly.”</p>
              <p className="mt-2 font-dm text-[11px] leading-tight text-[#113D33]">“You are building control.”</p>
            </div>
          </div>

          <div className="mt-auto flex h-[119px] gap-[17px]">
            <div className="relative w-[45%] overflow-hidden">
              <img
                src="/__mockup/images/mood-mushaf-brass.jpg"
                alt="Antique brass geometry and ivory ceramic on sand plaster"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-2 top-2 bg-[#F9F5EC]/90 px-2 py-1 font-dm text-[7px] uppercase tracking-[.18em] text-[#113D33]">Material study / 02</span>
            </div>
            <div className="flex flex-1 flex-col justify-between border-l border-[#B8924A]/45 pl-4">
              <div>
                <p className="font-dm text-[8px] uppercase tracking-[.22em] text-[#8a7755]">Letterform study / Naskh</p>
                <div className="mt-1 flex items-end justify-between">
                  <span className="font-arabic-naskh text-[39px] leading-[.9] text-[#113D33]" lang="ar" dir="rtl">قَلْب / كَلْب</span>
                  <span className="mb-1 font-cormorant text-[12px] italic text-[#83745c]">Qāf / Kāf</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-dm text-[8px] uppercase tracking-[.18em] text-[#8a7755]">Say it with care</span>
                <span className="h-px flex-1 bg-[#B8924A]/40" />
                <span className="font-arabic text-[17px] text-[#B8924A]" lang="ar" dir="rtl">كَ</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="absolute bottom-[43px] left-[52px] right-[52px] border-t border-[#113D33]/30 pt-[14px]">
        <div className="mb-[13px] flex items-center justify-between">
          <p className="font-dm text-[8px] uppercase tracking-[.24em] text-[#8a7755]">Visual language / collected impressions</p>
          <p className="font-cormorant text-[13px] italic text-[#756c5d]">Scholarly poise, never severity.</p>
        </div>
        <div className="flex items-start justify-between gap-5">
          <div className="flex flex-1 gap-[14px]">
            {palette.map((color) => (
              <div key={color.hex} className="min-w-0 flex-1">
                <div className="h-[37px] border border-[#23201C]/10" style={{ backgroundColor: color.hex }} />
                <p className="mt-[6px] truncate font-dm text-[8px] font-medium text-[#393329]">{color.name}</p>
                <p className="font-dm text-[7px] tracking-[.06em] text-[#8a7755]">{color.hex} <span className="text-[#b0a28a]">/ {color.material}</span></p>
              </div>
            ))}
          </div>
          <div className="ml-3 w-[245px] border-l border-[#B8924A]/45 pl-4">
            <p className="font-dm text-[8px] uppercase tracking-[.24em] text-[#8a7755]">Keywords</p>
            <p className="mt-[5px] font-cormorant text-[12px] leading-[1.25] text-[#113D33]">Burnished Rag Paper · Forest Emerald Ink · Muted Gold Leaf · Hand-Stitched Spine · Scholarly Poise · Lifelong Companion</p>
          </div>
        </div>
      </footer>

      <div className="pointer-events-none absolute bottom-[17px] left-[18px] font-dm text-[7px] uppercase tracking-[.2em] text-[#9b8a6a]">Qul / 2025</div>
      <div className="pointer-events-none absolute bottom-[17px] right-[18px] font-dm text-[7px] uppercase tracking-[.2em] text-[#9b8a6a]">A practice of presence</div>
    </main>
  );
}
