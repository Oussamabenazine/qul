export default function Slide14() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute right-0 top-[16vh] h-[70vh] w-[1.3vw] bg-accent" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Nureen and Nur Quran serve adjacent learning needs
        </h1>
        <div className="mt-[5vh] grid grid-cols-2 gap-[4vw]">
          <div className="space-y-[2.6vh]">
            <p className="text-[2vw] leading-[1.22]">Nureen Stage 1 checks skipped or changed words and works offline</p>
            <p className="text-[2vw] leading-[1.22]">Nureen says Tajweed correction is a later update; stages 2–4 remain concepts</p>
          </div>
          <div className="space-y-[2.6vh]">
            <p className="text-[2vw] leading-[1.22]">Nur Quran describes a learning path from Arabic letters to Quran recitation</p>
            <p className="text-[2vw] leading-[1.22]">Its BuildGood post lists Mushaf, word-by-word audio, Tajweed, tafsir, and progress badges</p>
          </div>
        </div>
        <p className="mt-[4vh] max-w-[86vw] rounded-[1.2vw] bg-secondary p-[1.8vw] text-[2.05vw] leading-[1.22]">
          Both compete for learner attention but pursue broader learning goals
        </p>
        <p className="absolute bottom-[3.5vh] left-[6vw] max-w-[86vw] text-[1.5vw] leading-[1.2] text-muted">
          Sources: Nureen official site; Nur Quran public page and BuildGood transcript
        </p>
      </main>
    </div>
  );
}
