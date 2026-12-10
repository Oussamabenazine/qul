export default function Slide04() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute right-0 top-0 h-[100vh] w-[17vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[78vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          The Quran track weights engagement and integration
        </h1>
        <div className="mt-[5vh] grid grid-cols-4 gap-[1.4vw]">
          <div className="flex min-h-[25vh] flex-col justify-between rounded-[1.2vw] bg-primary p-[1.7vw] text-white">
            <p className="font-display text-[4.5vw] font-semibold leading-none">30% ·</p>
            <p className="text-[2vw] leading-[1.2]">community impact and meaningful engagement</p>
          </div>
          <div className="flex min-h-[25vh] flex-col justify-between rounded-[1.2vw] bg-secondary p-[1.7vw]">
            <p className="font-display text-[4.5vw] font-semibold leading-none text-primary">25% ·</p>
            <p className="text-[2vw] leading-[1.2]">Quran Foundation API use: content, Quran ID, and user features</p>
          </div>
          <div className="flex min-h-[25vh] flex-col justify-between rounded-[1.2vw] bg-surface p-[1.7vw] shadow-sm">
            <p className="font-display text-[4.5vw] font-semibold leading-none text-primary">25% ·</p>
            <p className="text-[2vw] leading-[1.2]">product quality and technical execution</p>
          </div>
          <div className="flex min-h-[25vh] flex-col justify-between rounded-[1.2vw] bg-[#F5EAD8] p-[1.7vw]">
            <p className="font-display text-[4.5vw] font-semibold leading-none text-text">20% ·</p>
            <p className="text-[2vw] leading-[1.2]">innovation and creativity</p>
          </div>
        </div>
        <div className="mt-[3.5vh] grid grid-cols-2 gap-[3vw]">
          <p className="border-b-[0.25vw] border-primary pb-[1.5vh] text-[2vw] leading-[1.2]">
            Content API or MCP is required to qualify
          </p>
          <p className="border-b-[0.25vw] border-accent pb-[1.5vh] text-[2vw] leading-[1.2]">
            Quran ID and User APIs are encouraged; login is not required for an account-free app
          </p>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] text-[1.5vw] leading-[1.2] text-muted">
          Source: BuildGood Quran track brief; organizer clarification
        </p>
      </main>
    </div>
  );
}
