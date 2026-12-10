export default function Slide02() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute right-0 top-0 h-[100vh] w-[22vw] bg-secondary" />
      <div className="absolute right-[8vw] top-[15vh] h-[70vh] w-[1.2vw] rounded-full bg-accent" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Strong mission fit; one required integration is at risk
        </h1>
        <div className="mt-[5vh] grid grid-cols-2 gap-x-[5vw] gap-y-[3vh] pr-[15vw]">
          <p className="border-l-[0.45vw] border-primary pl-[1.3vw] text-[2.2vw] leading-[1.25]">
            QUL teaches Tajweed, a clear Quran-track need
          </p>
          <p className="border-l-[0.45vw] border-primary pl-[1.3vw] text-[2.2vw] leading-[1.25]">
            The live app and GitHub repository are public
          </p>
          <p className="border-l-[0.45vw] border-[#BC4F46] pl-[1.3vw] text-[2.2vw] leading-[1.25]">
            QUL currently calls a deprecated Quran.com API endpoint
          </p>
          <p className="border-l-[0.45vw] border-[#BC4F46] pl-[1.3vw] text-[2.2vw] leading-[1.25]">
            Public source contains an API-derived verse and translation fallback
          </p>
          <p className="border-l-[0.45vw] border-accent pl-[1.3vw] text-[2.2vw] leading-[1.25]">
            Competitors already cover curricula, recitation feedback, and memorization
          </p>
          <p className="border-l-[0.45vw] border-primary pl-[1.3vw] text-[2.2vw] leading-[1.25]">
            QUL’s edge depends on one chapter-based learn–practice–quiz loop
          </p>
        </div>
      </main>
    </div>
  );
}
