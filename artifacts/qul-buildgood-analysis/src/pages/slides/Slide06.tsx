export default function Slide06() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg text-text font-body">
      <div className="absolute right-0 top-0 h-[100vh] w-[21vw] bg-primary" />
      <main className="relative z-10 h-full px-[6vw] pt-[7vh] pb-[7vh]">
        <h1 className="max-w-[82vw] font-display text-[3.7vw] font-semibold leading-[1.08] tracking-[-0.03em]">
          Quran Foundation’s current API path is different
        </h1>
        <div className="mt-[4.5vh] grid grid-cols-2 gap-[3.5vw] pr-[12vw]">
          <div className="space-y-[2.2vh]">
            <p className="rounded-[1vw] bg-[#F6E6E3] p-[1.6vw] text-[2vw] leading-[1.2]">
              QUL requests verse 109:1 from api.quran.com/api/v4
            </p>
            <p className="rounded-[1vw] bg-[#F6E6E3] p-[1.6vw] text-[2vw] leading-[1.2]">
              The live response marks that host deprecated and links a successor
            </p>
            <p className="rounded-[1vw] bg-secondary p-[1.6vw] text-[2vw] leading-[1.2]">
              Current path: apis.quran.foundation/content/api/v4
            </p>
          </div>
          <div className="space-y-[2.2vh]">
            <p className="rounded-[1vw] bg-surface p-[1.6vw] text-[2vw] leading-[1.2] shadow-sm">
              QF docs require OAuth2 client credentials from its Developer Console
            </p>
            <p className="rounded-[1vw] bg-secondary p-[1.6vw] text-[2vw] leading-[1.2]">
              Remove API-derived Quran text and translation from the public source repository
            </p>
            <p className="rounded-[1vw] bg-surface p-[1.6vw] text-[2vw] leading-[1.2] shadow-sm">
              Add accessible credit: “Quran data provided by Quran Foundation” with a link
            </p>
            <p className="rounded-[1vw] bg-surface p-[1.6vw] text-[2vw] leading-[1.2] shadow-sm">
              Credit each translation resource separately
            </p>
          </div>
        </div>
        <p className="absolute bottom-[3.5vh] left-[6vw] max-w-[82vw] text-[1.5vw] leading-[1.2] text-muted">
          Sources: QF migration docs and developer terms; organizer transcript
        </p>
      </main>
    </div>
  );
}
