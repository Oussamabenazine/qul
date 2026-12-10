export default function Slide09() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute left-0 top-0 h-[100vh] w-[34vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Learn Quran Tajwid is the closest course benchmark
        </h1>
        <div className="mt-[5vh] grid grid-cols-[0.9fr_1.1fr] gap-[5vw]">
          <div className="flex min-h-[56vh] items-end rounded-[1.5vw] bg-primary p-[2.4vw] text-white">
            <p className="font-display text-[3.1vw] font-medium leading-[1.15]">
              Listing describes step-by-step lessons from basics to advanced Tajweed
            </p>
          </div>
          <div className="space-y-[2.5vh]">
            <p className="text-[2vw] leading-[1.22]">Designed for self-study or learning with a teacher</p>
            <p className="text-[2vw] leading-[1.22]">App Store listing calls it scholar-certified</p>
            <p className="text-[2vw] leading-[1.22]">“Structured lessons” alone cannot differentiate QUL</p>
            <p className="text-[2vw] leading-[1.22]">QUL must make each chapter’s practice and quiz visibly continuous</p>
            <p className="text-[2vw] leading-[1.22]">Product claims are listing copy, not a hands-on audit</p>
          </div>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] text-[1.5vw] leading-[1.2] text-muted">
          Source: App Store Tunisia listing, captured 10 Dec 2026
        </p>
      </main>
    </div>
  );
}
