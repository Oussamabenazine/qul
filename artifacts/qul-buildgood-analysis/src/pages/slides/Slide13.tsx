export default function Slide13() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute left-0 top-0 h-[29vh] w-[100vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[84vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          QuranLab provides the Tajweed engine, not the curriculum
        </h1>
        <div className="mt-[5vh] grid grid-cols-2 gap-x-[5vw] gap-y-[3vh]">
          <p className="border-b-[0.25vw] border-primary pb-[1.4vh] text-[2.1vw] leading-[1.22]">
            Waqf model and SDKs are offered free across major platforms
          </p>
          <p className="border-b-[0.25vw] border-primary pb-[1.4vh] text-[2.1vw] leading-[1.22]">
            On-device outputs include sound timing, confidence, and Tajweed signals
          </p>
          <p className="border-b-[0.25vw] border-accent pb-[1.4vh] text-[2.1vw] leading-[1.22]">
            Apps can build their own teaching workflow on top
          </p>
          <p className="border-b-[0.25vw] border-[#D97961] pb-[1.4vh] text-[2.1vw] leading-[1.22]">
            QUL should not promise AI correction without validated in-app evidence
          </p>
        </div>
        <p className="mt-[3.5vh] rounded-[1vw] bg-primary px-[2vw] py-[1.7vh] text-[2.1vw] font-medium leading-[1.2] text-white">
          QuranLab is an enabling technology and a potential partner
        </p>
        <p className="absolute bottom-[3.5vh] left-[6vw] text-[1.5vw] leading-[1.2] text-muted">
          Source: QuranLab official site, captured 10 Dec 2026
        </p>
      </main>
    </div>
  );
}
