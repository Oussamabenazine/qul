export default function Slide08() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute right-0 top-0 h-[22vh] w-[34vw] rounded-bl-[3vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          The Quran learning category is active, not empty
        </h1>
        <div className="mt-[5vh] grid grid-cols-2 gap-[1.5vw]">
          <p className="rounded-[1.2vw] bg-primary p-[2vw] text-[2.2vw] leading-[1.2] text-white">
            Curriculum apps: Learn Quran Tajwid and Moalem Al-Tajweed
          </p>
          <p className="rounded-[1.2vw] bg-secondary p-[2vw] text-[2.2vw] leading-[1.2]">
            Voice feedback: Tajweedi, Tarteel, and Zayyin
          </p>
          <p className="rounded-[1.2vw] bg-[#F5EAD8] p-[2vw] text-[2.2vw] leading-[1.2]">
            Enabling technology: QuranLab’s Tajweed SDK
          </p>
          <p className="rounded-[1.2vw] bg-surface p-[2vw] text-[2.2vw] leading-[1.2] shadow-sm">
            Adjacent learning: Nureen, Nur Quran, teachers, and halaqa tools
          </p>
        </div>
        <p className="mt-[4vh] max-w-[88vw] border-l-[0.5vw] border-accent pl-[1.5vw] text-[2.15vw] font-medium leading-[1.23]">
          The sampled sources do not prove QUL’s exact chapter loop is unique
        </p>
        <p className="absolute bottom-[3.5vh] left-[6vw] text-[1.5vw] leading-[1.2] text-muted">
          Sources: App Store Tunisia listings, official product pages, BuildGood transcript
        </p>
      </main>
    </div>
  );
}
