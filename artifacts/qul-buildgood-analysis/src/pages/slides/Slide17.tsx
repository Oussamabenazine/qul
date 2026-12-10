export default function Slide17() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute left-0 top-0 h-[100vh] w-[24vw] bg-primary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Position QUL as a Tajweed curriculum, not a letter drill
        </h1>
        <div className="mt-[5vh] max-w-[78vw] rounded-[1.4vw] bg-secondary p-[2.2vw]">
          <p className="font-display text-[2.8vw] font-semibold leading-[1.14] tracking-[-0.02em]">
            Promise: learn one Tajweed chapter at a time
          </p>
        </div>
        <div className="mt-[3.5vh] grid grid-cols-2 gap-x-[4vw] gap-y-[2.5vh]">
          <p className="text-[2vw] leading-[1.22]">Give each chapter a detailed lesson, guided application, and matching quiz</p>
          <p className="text-[2vw] leading-[1.22]">Use Quran Foundation content through its current Content API</p>
          <p className="text-[2vw] leading-[1.22]">Show progress that remains useful after Ramadan</p>
          <p className="text-[2vw] leading-[1.22]">Add teacher or halaqa connection only when it improves real learner outcomes</p>
        </div>
      </main>
    </div>
  );
}
