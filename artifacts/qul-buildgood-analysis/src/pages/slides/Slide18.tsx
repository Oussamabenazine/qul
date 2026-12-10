export default function Slide18() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute bottom-0 right-0 h-[24vh] w-[42vw] rounded-tl-[3vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Close the compliance and product gaps before 13 December
        </h1>
        <div className="mt-[4.5vh] grid grid-cols-2 gap-x-[4vw] gap-y-[2.2vh]">
          <p className="rounded-[0.9vw] bg-[#F6E6E3] p-[1.6vw] text-[2vw] leading-[1.2]">
            1 · Migrate from the deprecated endpoint to the current QF Content API
          </p>
          <p className="rounded-[0.9vw] bg-[#F6E6E3] p-[1.6vw] text-[2vw] leading-[1.2]">
            2 · Remove API-derived verse and translation data from public source
          </p>
          <p className="rounded-[0.9vw] bg-surface p-[1.6vw] text-[2vw] leading-[1.2] shadow-sm">
            3 · Add accessible Quran Foundation and translation credits
          </p>
          <p className="rounded-[0.9vw] bg-surface p-[1.6vw] text-[2vw] leading-[1.2] shadow-sm">
            4 · Route practice and quiz by the selected chapter
          </p>
          <p className="rounded-[0.9vw] bg-secondary p-[1.6vw] text-[2vw] leading-[1.2]">
            5 · Prepare the public URL, repo link, judge access, need/audience note, and four-minute demo
          </p>
          <p className="rounded-[0.9vw] bg-secondary p-[1.6vw] text-[2vw] leading-[1.2]">
            6 · Freeze the submitted build at the deadline until winners are announced
          </p>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] max-w-[86vw] text-[1.5vw] leading-[1.2] text-muted">
          Sources: BuildGood guide and organizer transcript
        </p>
      </main>
    </div>
  );
}
