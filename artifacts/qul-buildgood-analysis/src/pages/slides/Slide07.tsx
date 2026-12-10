export default function Slide07() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute left-[49vw] top-[18vh] h-[68vh] w-[1px] bg-border" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          QUL’s curriculum promise is ahead of its practice flow
        </h1>
        <div className="mt-[5vh] grid grid-cols-2 gap-x-[5vw]">
          <div className="space-y-[2.8vh] pr-[2vw]">
            <p className="text-[2.05vw] leading-[1.22]">Nine Hafs units and unit-based lesson navigation exist</p>
            <p className="text-[2.05vw] leading-[1.22]">Completing a lesson opens one global practice route</p>
            <p className="text-[2.05vw] leading-[1.22]">Guided Practice is still organized around ق / ك</p>
            <p className="text-[2.05vw] leading-[1.22]">The quiz is one mixed set of eight questions across units</p>
          </div>
          <div className="rounded-[1.4vw] bg-primary p-[2.3vw] text-white">
            <p className="text-[2.2vw] font-medium leading-[1.24]">
              Target: same unit → detailed lesson → guided practice → matching quiz → progress
            </p>
            <p className="mt-[4vh] border-t border-white/40 pt-[3vh] text-[2vw] leading-[1.22]">
              Keep ق / ك as contextual examples, not the main product
            </p>
          </div>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] text-[1.5vw] leading-[1.2] text-muted">
          Source: current QUL code and project brief
        </p>
      </main>
    </div>
  );
}
