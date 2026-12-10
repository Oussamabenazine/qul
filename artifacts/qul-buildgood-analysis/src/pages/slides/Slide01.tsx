export default function Slide01() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute inset-y-0 right-0 w-[41vw] bg-primary" />
      <div className="absolute right-[5vw] top-[12vh] h-[76vh] w-[36vw] rounded-[2.4vw] bg-secondary" />
      <svg
        className="absolute right-[6vw] top-[22vh] h-[56vh] w-[34vw]"
        viewBox="0 0 720 560"
        fill="none"
        aria-hidden="true"
      >
        <path d="M421 82C535 92 612 189 607 300C602 418 505 492 389 475C272 458 193 360 204 244C215 128 309 69 421 82Z" stroke="#397A69" strokeWidth="13" strokeLinecap="round" />
        <path d="M468 414L604 510" stroke="#397A69" strokeWidth="13" strokeLinecap="round" />
        <circle cx="421" cy="82" r="19" fill="#D39A4B" />
        <circle cx="557" cy="132" r="19" fill="#397A69" />
        <circle cx="607" cy="300" r="19" fill="#397A69" />
        <circle cx="551" cy="430" r="19" fill="#D39A4B" />
        <circle cx="389" cy="475" r="19" fill="#397A69" />
        <circle cx="254" cy="397" r="19" fill="#397A69" />
        <circle cx="204" cy="244" r="19" fill="#D39A4B" />
        <circle cx="289" cy="112" r="19" fill="#397A69" />
        <circle cx="465" cy="105" r="19" fill="#397A69" />
      </svg>
      <main className="relative z-10 flex h-full flex-col justify-center px-[7vw]">
        <div className="relative grid h-[7vw] w-[7vw] place-items-center rounded-[1.8vw] bg-primary">
          <span className="font-display text-[4.8vw] font-semibold leading-none text-white">Q</span>
          <span className="absolute right-[1.05vw] top-[1.05vw] h-[0.72vw] w-[0.72vw] rounded-full bg-accent" />
          <span className="absolute right-[1.05vw] top-[2.15vw] h-[0.72vw] w-[0.72vw] rounded-full bg-accent" />
        </div>
        <h1 className="mt-[4.5vh] max-w-[52vw] font-display text-[5.2vw] font-semibold leading-[1.04] tracking-[-0.035em] text-text">
          QUL and the BuildGood Quran Track
        </h1>
        <p className="mt-[3vh] max-w-[48vw] text-[2.2vw] leading-[1.25] text-muted">
          Fit, compliance, product gaps, and competitors · 10 Dec 2026
        </p>
      </main>
    </div>
  );
}
