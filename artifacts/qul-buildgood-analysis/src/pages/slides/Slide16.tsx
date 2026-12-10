export default function Slide16() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute right-0 top-0 h-[100vh] w-[17vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          The strongest opportunity is a complete chapter learning loop
        </h1>
        <div className="mt-[4.5vh] grid grid-cols-2 gap-x-[5vw] gap-y-[2.2vh] pr-[13vw]">
          <p className="text-[2vw] leading-[1.2]">Lesson depth is already offered by course apps</p>
          <p className="text-[2vw] leading-[1.2]">Voice correction is already offered by AI coaches and SDKs</p>
          <p className="text-[2vw] leading-[1.2]">Quran reading tools are widely available</p>
          <p className="text-[2vw] leading-[1.2]">Chapter-linked practice and assessment are the differentiator to validate</p>
        </div>
        <div className="mt-[4vh] rounded-[1.2vw] bg-primary px-[2.2vw] py-[2.3vh] text-center text-[2.35vw] font-semibold leading-[1.2] text-white">
          QUL target: rule → Quran example → guided practice → quiz → progress
        </div>
        <p className="mt-[3vh] text-[2vw] leading-[1.22]">The current app has not completed that loop yet</p>
      </main>
    </div>
  );
}
