export default function Slide19() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute left-0 top-0 h-[100vh] w-[18vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Evidence and limits
        </h1>
        <div className="mt-[4.5vh] grid grid-cols-2 gap-x-[5vw] gap-y-[2.2vh]">
          <p className="text-[2vw] leading-[1.2]">BuildGood FAQ, guide, Quran track brief, and organizer transcript</p>
          <p className="text-[2vw] leading-[1.2]">QUL public app, GitHub repository, code, and deployment status</p>
          <p className="text-[2vw] leading-[1.2]">Quran Foundation API migration docs and developer terms</p>
          <p className="text-[2vw] leading-[1.2]">App Store Tunisia snapshot: selected Arabic Tajweed and Quran apps</p>
          <p className="text-[2vw] leading-[1.2]">Competitor claims come from public product pages and store descriptions</p>
          <p className="text-[2vw] leading-[1.2]">No market-share estimates or full review study; this is not legal advice</p>
        </div>
        <p className="absolute bottom-[4vh] left-[6vw] rounded-full bg-primary px-[2vw] py-[1.2vh] text-[1.6vw] font-medium text-white">
          Research cutoff: 10 Dec 2026
        </p>
      </main>
    </div>
  );
}
