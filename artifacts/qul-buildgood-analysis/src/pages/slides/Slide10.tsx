export default function Slide10() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute bottom-0 right-0 h-[32vh] w-[30vw] rounded-tl-[3vw] bg-[#F5EAD8]" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[84vw] font-display text-[3.6vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Nine sections and voice recognition already exist in Arabic-first apps
        </h1>
        <div className="mt-[5vh] grid grid-cols-2 gap-[4vw]">
          <div className="rounded-[1.3vw] bg-primary p-[2.2vw] text-white">
            <p className="text-[2.2vw] font-semibold leading-[1.2]">
              Moalem Al-Tajweed groups rules into nine color-coded sections
            </p>
            <p className="mt-[3vh] border-t border-white/40 pt-[2.5vh] text-[2vw] leading-[1.22]">
              Its listing focuses on identifying rules in Quran text, not full theory
            </p>
          </div>
          <div className="rounded-[1.3vw] bg-secondary p-[2.2vw]">
            <p className="text-[2.2vw] font-semibold leading-[1.2]">
              Tajweedi advertises voice recognition, rule explanations, and makharij
            </p>
            <p className="mt-[3vh] border-t border-border pt-[2.5vh] text-[2vw] leading-[1.22]">
              Both are listed as free downloads; in-app pricing was not assessed
            </p>
          </div>
        </div>
        <p className="mt-[4vh] text-[2.1vw] font-medium leading-[1.22]">
          The number nine alone is not a defensible differentiator
        </p>
        <p className="absolute bottom-[3.5vh] left-[6vw] text-[1.5vw] leading-[1.2] text-muted">
          Sources: App Store Tunisia listings, captured 10 Dec 2026
        </p>
      </main>
    </div>
  );
}
