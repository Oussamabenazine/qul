export default function Slide15() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute left-0 top-0 h-[100vh] w-[17vw] bg-secondary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          BuildGood peers show other ways to teach
        </h1>
        <div className="mt-[5vh] grid grid-cols-3 gap-[2vw]">
          <div className="border-t-[0.5vw] border-primary pt-[2vh]">
            <p className="text-[2.1vw] leading-[1.22]">Aayah Studio: audio submission, assessor review, and private weekly feedback</p>
          </div>
          <div className="border-t-[0.5vw] border-accent pt-[2vh]">
            <p className="text-[2.1vw] leading-[1.22]">Sanad Quiz: live halaqa and masjid quizzes anchored to Quran verses</p>
          </div>
          <div className="border-t-[0.5vw] border-[#D97961] pt-[2vh]">
            <p className="text-[2.1vw] leading-[1.22]">Hafiz Ramadan Circles: group milestones and Mutashabihat drills</p>
          </div>
        </div>
        <div className="mt-[6vh] max-w-[84vw] space-y-[2.3vh] rounded-[1.2vw] bg-primary p-[2vw] text-white">
          <p className="text-[2.1vw] leading-[1.22]">These examples point to teacher, peer, and continuity needs</p>
          <p className="border-t border-white/40 pt-[2vh] text-[2.1vw] leading-[1.22]">
            QUL can stay account-free while making its community outcome explicit
          </p>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] max-w-[88vw] text-[1.5vw] leading-[1.2] text-muted">
          Source: BuildGood transcript, lines 1290 and 1561–1579, 1582–1586
        </p>
      </main>
    </div>
  );
}
