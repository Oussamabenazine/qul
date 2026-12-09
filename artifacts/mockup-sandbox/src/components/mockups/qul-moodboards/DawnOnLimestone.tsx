import "./_group.css";

const palette = [
  { name: "Raw Limestone", hex: "#F7F4EE", color: "#F7F4EE", note: "mineral matte" },
  { name: "Warm Sand", hex: "#E8DEC8", color: "#E8DEC8", note: "washed cotton" },
  { name: "Deep Zellige", hex: "#0F4C45", color: "#0F4C45", note: "glazed tile" },
  { name: "Antique Gold", hex: "#C59B5F", color: "#C59B5F", note: "brushed brass" },
  { name: "Charcoal Ink", hex: "#1C2422", color: "#1C2422", note: "qalam pigment" },
];

const words = [
  "Fajr Sunlight",
  "Raw Limestone",
  "Zellige Glaze",
  "Qalam Precision",
  "Unhurried Breath",
  "Open Sanctuary",
];

export function DawnOnLimestone() {
  return (
    <main
      className="relative mx-auto h-[800px] w-full max-w-[1280px] overflow-hidden"
      style={{ background: "#F7F4EE", color: "#1C2422" }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(#8d7b59 0.35px, transparent 0.35px)", backgroundSize: "5px 5px", opacity: 0.07 }} />

      <header className="absolute left-[54px] right-[54px] top-[28px] flex items-center justify-between border-b pb-[14px]" style={{ borderColor: "#b8ad99" }}>
        <div className="flex items-center gap-3">
          <span className="font-arabic text-[29px] leading-none" style={{ color: "#0F4C45" }} dir="rtl">قُلْ</span>
          <span className="font-dm text-[11px] uppercase tracking-[0.21em]">Qul / Brand direction</span>
        </div>
        <div className="font-dm flex items-center gap-7 text-[9px] uppercase tracking-[0.18em]" style={{ color: "#746e62" }}>
          <span>Identity study</span><span>Direction A</span><span>01 — 03</span>
        </div>
      </header>

      <section className="absolute left-[54px] top-[91px] w-[440px]">
        <p className="font-dm mb-2 text-[9px] uppercase tracking-[0.24em]" style={{ color: "#9a8056" }}>01 / Warm architectural sanctuary</p>
        <h1 className="font-cormorant m-0 text-[43px] font-medium leading-[0.94] tracking-[-0.035em]">Dawn on<br />Limestone</h1>
        <p className="font-dm mt-[13px] max-w-[350px] text-[12px] leading-[1.65]" style={{ color: "#66645d" }}>
          A quieter kind of precision. Warm stone, softened light, and a voice that makes room to begin again.
        </p>
      </section>

      <figure className="absolute left-[54px] top-[219px] m-0 h-[323px] w-[559px] overflow-hidden">
        <img className="h-full w-full object-cover" src="/__mockup/images/mood-dawn-architecture.jpg" alt="Sunlit limestone archway with deep emerald zellige tile" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(18,34,29,.14), transparent 58%), linear-gradient(0deg, rgba(17,29,25,.32), transparent 48%)" }} />
        <figcaption className="font-dm absolute bottom-[15px] left-[17px] text-[9px] uppercase tracking-[0.2em] text-[#f7f4ee]">Light enters slowly · Fajr study</figcaption>
        <span className="absolute right-[15px] top-[15px] border border-white/60 px-[8px] py-[5px] font-dm text-[8px] uppercase tracking-[0.16em] text-white">Material / 01</span>
      </figure>

      <section className="absolute right-[55px] top-[92px] flex h-[450px] w-[546px]">
        <div className="relative w-[289px] border-l pl-[25px]" style={{ borderColor: "#b8ad99" }}>
          <p className="font-dm mb-2 text-[9px] uppercase tracking-[0.22em]" style={{ color: "#9a8056" }}>02 / Voice &amp; form</p>
          <div className="font-arabic mt-[-2px] text-[116px] leading-[1.08]" style={{ color: "#0F4C45" }} dir="rtl">قُلْ</div>
          <div className="mt-[-3px] flex items-end gap-[15px] border-t pt-[10px]" style={{ borderColor: "#c9bfad" }}>
            <div>
              <span className="font-dm block text-[8px] uppercase tracking-[0.18em]" style={{ color: "#887b65" }}>Heavy</span>
              <span className="font-arabic block text-[42px] leading-[1.15]" style={{ color: "#1C2422" }} dir="rtl">قَ</span>
            </div>
            <div className="pb-[7px]">
              <svg width="90" height="35" viewBox="0 0 90 35" aria-label="Acoustic resonance from heavy to light">
                <path d="M2 18 C12 2 22 2 32 18 S52 34 62 18 S78 7 88 18" fill="none" stroke="#C59B5F" strokeWidth="1" />
                <path d="M2 18 C12 10 22 10 32 18 S52 26 62 18 S78 13 88 18" fill="none" stroke="#0F4C45" strokeWidth="0.8" opacity=".55" />
              </svg>
            </div>
            <div>
              <span className="font-dm block text-[8px] uppercase tracking-[0.18em]" style={{ color: "#887b65" }}>Light</span>
              <span className="font-arabic block text-[42px] font-normal leading-[1.15]" style={{ color: "#1C2422" }} dir="rtl">كَ</span>
            </div>
          </div>
          <div className="mt-[18px]">
            <p className="font-dm mb-[8px] text-[8px] uppercase tracking-[0.19em]" style={{ color: "#9a8056" }}>Voice / say it this way</p>
            <p className="font-cormorant m-0 text-[25px] italic leading-[1.1]">“Recite with confidence.”</p>
            <div className="font-dm mt-[11px] flex flex-col gap-[5px] text-[10px]" style={{ color: "#625e55" }}>
              <span>Let's practice.</span>
              <span>Try again slowly.</span>
              <span>You are building control.</span>
            </div>
          </div>
        </div>

        <figure className="relative ml-[22px] mt-[21px] h-[313px] w-[213px] shrink-0 overflow-hidden">
          <img className="h-full w-full object-cover" src="/__mockup/images/mood-dawn-craft.jpg" alt="Handmade cotton paper, reed qalam, emerald inkwell and antique brass" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(20,35,31,.42), transparent 50%)" }} />
          <figcaption className="font-dm absolute bottom-[12px] left-[12px] text-[8px] uppercase leading-[1.6] tracking-[0.14em] text-[#f7f4ee]">The hand remembers<br />what the ear refines.</figcaption>
        </figure>
      </section>

      <section className="absolute bottom-[39px] left-[54px] right-[54px] border-t pt-[15px]" style={{ borderColor: "#b8ad99" }}>
        <div className="flex items-start justify-between">
          <div className="w-[295px]">
            <p className="font-dm mb-[12px] text-[9px] uppercase tracking-[0.21em]" style={{ color: "#9a8056" }}>03 / Material palette</p>
            <div className="flex gap-[13px]">
              {palette.map((item) => (
                <div key={item.hex} className="w-[42px]">
                  <div className="h-[27px] w-[42px] border" style={{ background: item.color, borderColor: item.hex === "#F7F4EE" ? "#d2c9b9" : item.color }} />
                  <span className="font-dm mt-[5px] block text-[7px] leading-[1.2] tracking-[0.01em]" style={{ color: "#514e47" }}>{item.hex}</span>
                </div>
              ))}
            </div>
            <p className="font-dm mt-[7px] text-[7px] uppercase tracking-[0.1em]" style={{ color: "#8e8577" }}>Stone · sand · glaze · brass · ink</p>
          </div>
          <div className="ml-[30px] flex-1 border-l pl-[27px]" style={{ borderColor: "#c9bfad" }}>
            <p className="font-dm mb-[13px] text-[9px] uppercase tracking-[0.21em]" style={{ color: "#9a8056" }}>Extracted visual language</p>
            <div className="flex flex-wrap gap-x-[18px] gap-y-[12px]">
              {words.map((word, i) => (
                <span key={word} className="font-cormorant text-[17px] leading-none" style={{ color: i === 2 ? "#0F4C45" : "#343a35" }}>
                  {word}<sup className="font-dm ml-[4px] text-[7px]" style={{ color: "#b18c55" }}>0{i + 1}</sup>
                </span>
              ))}
            </div>
          </div>
          <div className="ml-[30px] w-[147px] border-l pl-[20px]" style={{ borderColor: "#c9bfad" }}>
            <p className="font-dm mb-[7px] text-[8px] uppercase tracking-[0.18em]" style={{ color: "#9a8056" }}>Type pairing</p>
            <p className="font-dm m-0 text-[10px] leading-[1.65]">DM Sans <span style={{ color: "#9a8056" }}>·</span> Cormorant<br /><span className="font-arabic text-[15px]" dir="rtl">Amiri / قُلْ</span></p>
          </div>
        </div>
      </section>

      <footer className="font-dm absolute bottom-[13px] left-[54px] right-[54px] flex justify-between text-[7px] uppercase tracking-[0.18em]" style={{ color: "#948b7c" }}>
        <span>QUL / قُلْ — pronunciation companion</span><span>Quietly exact. Always encouraging.</span><span>Studio study / 2025</span>
      </footer>
    </main>
  );
}
