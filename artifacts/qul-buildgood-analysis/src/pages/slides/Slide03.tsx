export default function Slide03() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute left-0 top-[13vh] h-[70vh] w-[1.4vw] bg-primary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          What BuildGood expects from a Quran-track app
        </h1>
        <div className="mt-[5vh] grid grid-cols-2 gap-x-[5vw] gap-y-[3.2vh]">
          <p className="rounded-[1.2vw] bg-secondary p-[1.8vw] text-[2vw] leading-[1.25]">
            Build from a blank project during 7–13 December 2026
          </p>
          <p className="rounded-[1.2vw] bg-surface p-[1.8vw] text-[2vw] leading-[1.25] shadow-sm">
            Submit a public app, code link, access instructions, and a demo of four minutes or less
          </p>
          <p className="rounded-[1.2vw] bg-surface p-[1.8vw] text-[2vw] leading-[1.25] shadow-sm">
            Explain the Ramadan need and who the app serves
          </p>
          <p className="rounded-[1.2vw] bg-secondary p-[1.8vw] text-[2vw] leading-[1.25]">
            Quran track theme: connect people’s Quran journeys across apps and communities
          </p>
          <p className="col-span-2 rounded-[1.2vw] bg-primary px-[2vw] py-[1.8vw] text-[2.2vw] font-medium leading-[1.2] text-white">
            Deadline: Sunday 13 Dec, 11:59 PM EST · Monday 14 Dec, 05:59 Tunis
          </p>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] max-w-[88vw] text-[1.5vw] leading-[1.2] text-muted">
          Sources: BuildGood FAQ, guide, Quran track brief; organizer transcript
        </p>
      </main>
    </div>
  );
}
