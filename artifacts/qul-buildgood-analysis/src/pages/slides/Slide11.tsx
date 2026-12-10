export default function Slide11() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute bottom-0 left-0 h-[27vh] w-[38vw] rounded-tr-[3vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Tarteel focuses on memorization feedback
        </h1>
        <div className="mt-[5vh] grid grid-cols-[0.7fr_1.3fr] gap-[5vw]">
          <svg className="mt-[4vh] h-[34vh] w-full" viewBox="0 0 460 300" fill="none" aria-hidden="true">
            <path d="M12 151H62L83 90L113 223L148 48L180 202L213 117L241 179L274 73L310 220L345 112L376 151H448" stroke="#397A69" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 267H448" stroke="#D8E3DF" strokeWidth="5" strokeLinecap="round" />
            <circle cx="148" cy="48" r="16" fill="#D39A4B" />
            <circle cx="310" cy="220" r="16" fill="#D39A4B" />
          </svg>
          <div className="space-y-[3vh]">
            <p className="text-[2.15vw] leading-[1.22]">AI tracks recitation and flags skipped or changed words</p>
            <p className="text-[2.15vw] leading-[1.22]">Listing also describes tashkeel error flags and live correction</p>
            <p className="text-[2.15vw] leading-[1.22]">Goals and review support memorization habits</p>
            <p className="text-[2.15vw] leading-[1.22]">Strong substitute for recitation checking; not a rule-by-rule Tajweed course</p>
            <p className="text-[2.15vw] leading-[1.22]">Features are described by the app’s own store listing</p>
          </div>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] text-[1.5vw] leading-[1.2] text-muted">
          Source: Tarteel App Store Tunisia listing, captured 10 Dec 2026
        </p>
      </main>
    </div>
  );
}
