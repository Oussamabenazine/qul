export default function Slide12() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute right-0 top-0 h-[100vh] w-[25vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[78vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Zayyin turns recitation into live coached practice
        </h1>
        <p className="mt-[5vh] max-w-[75vw] rounded-[1.3vw] bg-primary p-[2.2vw] text-[2.4vw] font-medium leading-[1.2] text-white">
          Public BuildGood demo offers Read, Practice, and Memorize modes
        </p>
        <div className="mt-[3.5vh] grid grid-cols-2 gap-x-[4vw] gap-y-[2.5vh] pr-[15vw]">
          <p className="text-[2vw] leading-[1.22]">Practice requests microphone access and gives gentle AI feedback</p>
          <p className="text-[2vw] leading-[1.22]">Creator update claims all 114 surahs and rule-focused flags</p>
          <p className="text-[2vw] leading-[1.22]">Word meaning and word-level audio deepen the recitation experience</p>
          <p className="text-[2vw] leading-[1.22]">Direct practice competitor; no evidence of the same chapter curriculum</p>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] text-[1.5vw] leading-[1.2] text-muted">
          Sources: Zayyin live demo and BuildGood transcript, lines 1051–1064
        </p>
      </main>
    </div>
  );
}
