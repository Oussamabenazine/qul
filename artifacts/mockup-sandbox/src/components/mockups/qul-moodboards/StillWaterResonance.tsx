import "./_group.css";

export function StillWaterResonance() {
  const palette = [
    { name: "Deep Obsidian", material: "smoked basalt", hex: "#121817", color: "#121817" },
    { name: "Abyssal Teal", material: "still water", hex: "#0D3B3A", color: "#0D3B3A" },
    { name: "Luminous Ivory", material: "uncoated paper", hex: "#F4EFE6", color: "#F4EFE6" },
    { name: "Warm Sand Mist", material: "honed travertine", hex: "#D8CBB8", color: "#D8CBB8" },
    { name: "Soft Resonance", material: "brushed gold", hex: "#D4AF6A", color: "#D4AF6A" },
  ];

  return (
    <main className="relative h-[800px] w-full overflow-hidden bg-[#121817] text-[#F4EFE6]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.16]" style={{ backgroundImage: "radial-gradient(#d8cbb8 0.45px, transparent 0.45px)", backgroundSize: "5px 5px" }} />

      <header className="relative z-10 flex h-[72px] items-center justify-between border-b border-[#F4EFE6]/15 px-[54px] font-outfit">
        <div className="flex items-center gap-4">
          <span className="font-arabic text-[30px] leading-none text-[#D4AF6A]">قُلْ</span>
          <span className="h-6 w-px bg-[#F4EFE6]/25" />
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#F4EFE6]/65">Qul / Brand direction</span>
        </div>
        <div className="flex items-center gap-8 text-[9px] uppercase tracking-[0.24em] text-[#F4EFE6]/45">
          <span>Direction B</span>
          <span>Still water &amp; resonance</span>
          <span className="text-[#D4AF6A]">01 — 03</span>
        </div>
      </header>

      <section className="relative h-[474px] px-[54px] pt-[28px]">
        <div className="absolute left-[54px] top-[34px] z-10 w-[282px]">
          <p className="font-outfit text-[9px] uppercase tracking-[0.3em] text-[#D4AF6A]">A quieter kind of precision</p>
          <h1 className="mt-5 font-outfit text-[46px] font-light leading-[0.98] tracking-[-0.055em] text-[#F4EFE6]">
            Still Water
            <br />
            <span className="text-[#D8CBB8]">&amp; Resonance</span>
          </h1>
          <p className="mt-5 max-w-[224px] font-outfit text-[12px] leading-[1.8] text-[#F4EFE6]/60">
            A calm, attentive practice space. One clear sound, held long enough to become your own.
          </p>
          <div className="mt-9 flex items-center gap-3">
            <span className="h-px w-8 bg-[#D4AF6A]" />
            <span className="font-outfit text-[9px] uppercase tracking-[0.24em] text-[#F4EFE6]/55">Acoustic minimalism</span>
          </div>
        </div>

        <figure className="absolute left-[358px] top-[27px] h-[420px] w-[534px] overflow-hidden">
          <img src="/__mockup/images/mood-water-ripples.jpg" alt="Concentric ripples on deep teal water with a delicate gold highlight" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121817]/50 via-transparent to-[#0D3B3A]/10" />
          <figcaption className="absolute bottom-4 left-5 flex items-center gap-3 font-outfit text-[8px] uppercase tracking-[0.24em] text-[#F4EFE6]/75">
            <span className="h-px w-6 bg-[#D4AF6A]" /> Sound, made visible
          </figcaption>
          <div className="absolute right-5 top-5 flex h-[78px] w-[78px] items-center justify-center rounded-full border border-[#D4AF6A]/60">
            <svg viewBox="0 0 80 80" className="h-[70px] w-[70px]" aria-hidden="true">
              <circle cx="40" cy="40" r="4" fill="#D4AF6A" />
              <circle cx="40" cy="40" r="13" fill="none" stroke="#F4EFE6" strokeOpacity=".78" strokeWidth=".7" />
              <circle cx="40" cy="40" r="23" fill="none" stroke="#F4EFE6" strokeOpacity=".55" strokeWidth=".7" />
              <circle cx="40" cy="40" r="33" fill="none" stroke="#D4AF6A" strokeOpacity=".8" strokeWidth=".7" />
            </svg>
          </div>
        </figure>

        <aside className="absolute right-[54px] top-[27px] flex h-[420px] w-[320px] flex-col justify-between border-l border-[#F4EFE6]/15 pl-[26px]">
          <div>
            <p className="font-outfit text-[9px] uppercase tracking-[0.28em] text-[#D4AF6A]">Typography study / 01</p>
            <div className="mt-4 font-arabic text-[86px] leading-[1.15] text-[#F4EFE6]" dir="rtl">قُلْ</div>
            <div className="mt-1 font-arabic text-[27px] leading-tight text-[#D8CBB8]" dir="rtl">تَفْخِيم · تَرْقِيق</div>
            <p className="mt-4 font-outfit text-[9px] uppercase tracking-[0.18em] text-[#F4EFE6]/40">Amiri / vowelled Naskh</p>
          </div>
          <div className="border-t border-[#F4EFE6]/15 pt-5">
            <p className="font-outfit text-[22px] font-light tracking-[-0.035em] text-[#F4EFE6]">Recite with confidence.</p>
            <p className="mt-2 font-outfit text-[10px] leading-relaxed text-[#F4EFE6]/50">Clear guidance, without the noise.</p>
            <div className="mt-6 flex items-center gap-2">
              <span className="h-[3px] w-[3px] rounded-full bg-[#D4AF6A]" />
              <span className="font-outfit text-[8px] uppercase tracking-[0.22em] text-[#F4EFE6]/45">Single-point focus</span>
            </div>
          </div>
        </aside>
      </section>

      <section className="relative grid h-[254px] grid-cols-[250px_300px_1fr] border-t border-[#F4EFE6]/15 px-[54px]">
        <div className="relative flex flex-col justify-between border-r border-[#F4EFE6]/15 py-5 pr-7">
          <div>
            <p className="font-outfit text-[8px] uppercase tracking-[0.28em] text-[#D4AF6A]">Material / 02</p>
            <p className="mt-2 font-outfit text-[13px] font-light tracking-[-0.02em]">A grounded, tactile counterpoint.</p>
          </div>
          <div className="relative h-[105px] overflow-hidden">
            <img src="/__mockup/images/mood-water-stone.jpg" alt="Charcoal basalt, warm sand travertine and brushed gold ring" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[#121817]/10" />
            <span className="absolute bottom-2 left-2 font-outfit text-[7px] uppercase tracking-[0.22em] text-[#F4EFE6]/80">Basalt · travertine · gold</span>
          </div>
        </div>

        <div className="flex flex-col justify-between border-r border-[#F4EFE6]/15 px-6 py-5">
          <div>
            <p className="font-outfit text-[8px] uppercase tracking-[0.28em] text-[#D4AF6A]">Voice / 03</p>
            <div className="mt-3 space-y-[6px] font-outfit text-[11px] font-light text-[#F4EFE6]/80">
              <p>“Let’s practice.”</p>
              <p className="text-[#D8CBB8]">“Try again slowly.”</p>
              <p>“You are building control.”</p>
            </div>
          </div>
          <div className="font-arabic text-[37px] leading-none text-[#D4AF6A]" dir="rtl">قَ <span className="text-[#F4EFE6]/70">/</span> كَ</div>
        </div>

        <div className="flex flex-col justify-between py-5 pl-7">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-outfit text-[8px] uppercase tracking-[0.28em] text-[#D4AF6A]">Palette / 04</p>
              <p className="mt-2 font-outfit text-[13px] font-light tracking-[-0.02em]">Night meets the first light of Fajr.</p>
            </div>
            <span className="font-outfit text-[8px] uppercase tracking-[0.22em] text-[#F4EFE6]/35">Five tonal anchors</span>
          </div>
          <div className="grid grid-cols-5 gap-[10px]">
            {palette.map((chip) => (
              <div key={chip.hex} className="min-w-0">
                <div className="h-[42px] border border-[#F4EFE6]/15" style={{ backgroundColor: chip.color }} />
                <p className="mt-2 truncate font-outfit text-[8px] text-[#F4EFE6]/85">{chip.name}</p>
                <p className="mt-[2px] font-outfit text-[7px] uppercase tracking-[0.08em] text-[#F4EFE6]/38">{chip.hex}</p>
                <p className="mt-[2px] truncate font-outfit text-[7px] text-[#D8CBB8]/65">{chip.material}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-[#F4EFE6]/15 pt-3 font-outfit text-[7px] uppercase tracking-[0.14em] text-[#F4EFE6]/45">
            <span>Acoustic ripple</span><span>Deep teal stillness</span><span>Dark charcoal calm</span><span>Single-point focus</span><span>Tactile resonance</span><span>Night &amp; Fajr recitation</span>
          </div>
        </div>
      </section>

      <footer className="absolute bottom-0 flex h-[25px] w-full items-center justify-between border-t border-[#F4EFE6]/10 px-[54px] font-outfit text-[7px] uppercase tracking-[0.25em] text-[#F4EFE6]/35">
        <span>Qul — pronunciation practice, with presence</span>
        <span>Identity exploration / 2025</span>
      </footer>
    </main>
  );
}
