export default function Slide05() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute bottom-0 left-0 h-[24vh] w-full bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          QUL passes access rules; API compliance is not yet met
        </h1>
        <div className="mt-[4.5vh] grid grid-cols-2 gap-x-[4vw] gap-y-[2.2vh]">
          <p className="rounded-[0.9vw] bg-surface px-[1.6vw] py-[1.3vh] text-[2vw] leading-[1.18] shadow-sm">
            PASS · public live app: https://qul-quran-pronunciation-trainer.replit.app
          </p>
          <p className="rounded-[0.9vw] bg-surface px-[1.6vw] py-[1.3vh] text-[2vw] leading-[1.18] shadow-sm">
            PASS · public repository: https://github.com/Oussamabenazine/qul
          </p>
          <p className="rounded-[0.9vw] bg-surface px-[1.6vw] py-[1.3vh] text-[2vw] leading-[1.18] shadow-sm">
            PASS · repository created 9 Dec, within build week
          </p>
          <p className="rounded-[0.9vw] bg-surface px-[1.6vw] py-[1.3vh] text-[2vw] leading-[1.18] shadow-sm">
            PASS · anonymous access; Quran ID is not required solely for sign-in
          </p>
          <p className="rounded-[0.9vw] bg-[#F6E6E3] px-[1.6vw] py-[1.3vh] text-[2vw] leading-[1.18]">
            RISK · current code calls a deprecated Quran.com endpoint
          </p>
          <p className="rounded-[0.9vw] bg-[#F6E6E3] px-[1.6vw] py-[1.3vh] text-[2vw] leading-[1.18]">
            RISK · public source contains an API-derived verse and translation fallback
          </p>
          <p className="col-span-2 rounded-[0.9vw] bg-[#F5EAD8] px-[1.6vw] py-[1.3vh] text-[2vw] leading-[1.18]">
            NOT VERIFIED · portal submission and demo video
          </p>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] text-[1.5vw] leading-[1.2] text-muted">
          Sources: QUL deployment, GitHub API, QF docs, project code
        </p>
      </main>
    </div>
  );
}
