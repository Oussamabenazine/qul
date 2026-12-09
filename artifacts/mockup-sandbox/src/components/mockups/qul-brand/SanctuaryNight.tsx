import "./_group.css";
import { useState } from "react";
import {
  BookOpen,
  Headphones,
  House,
  LockKeyhole,
  Play,
  Volume2,
  Waves,
  X,
} from "lucide-react";

type LetterKey = "qaf" | "kaf";
type TabKey = "Home" | "Practice" | "Listen" | "Library";

const upcomingModules = [
  "More letter contrasts",
  "More tajweed rules",
  "Personalized feedback",
  "Full 3D for all 28 letters",
  "Teacher review",
];

const letterDetails: Record<
  LetterKey,
  { letter: string; name: string; quality: string; hint: string; color: string }
> = {
  qaf: {
    letter: "قَ",
    name: "Qāf · heavy",
    quality: "Tafkhim · raised resonance",
    hint: "Lift the back of your tongue toward the soft palate.",
    color: "#77c8c4",
  },
  kaf: {
    letter: "كَ",
    name: "Kāf · light",
    quality: "Tarqiq · clear, light resonance",
    hint: "Keep the tongue relaxed and forward; let the sound stay light.",
    color: "#e7c489",
  },
};

export function SanctuaryNight() {
  const [activeLetter, setActiveLetter] = useState<LetterKey>("qaf");
  const [activeTab, setActiveTab] = useState<TabKey>("Home");
  const [practiceStarted, setPracticeStarted] = useState(false);
  const selected = letterDetails[activeLetter];

  const playTone = () => {
    if (typeof window === "undefined" || !("AudioContext" in window)) return;
    const context = new window.AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = activeLetter === "qaf" ? 190 : 245;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.42);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.44);
    oscillator.onended = () => void context.close();
  };

  const startPractice = () => {
    setActiveTab("Practice");
    setPracticeStarted(true);
  };

  return (
    <main className="font-outfit min-h-[100dvh] bg-[#081b27] text-[#f2eddf]">
      <div className="relative mx-auto min-h-[100dvh] w-full max-w-[430px] overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,rgba(29,77,78,0.42),transparent_46%),linear-gradient(180deg,#0b202b_0%,#091b27_55%,#071720_100%)] pb-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.13]" aria-hidden="true">
          <div className="absolute -right-16 top-40 h-56 w-56 rounded-full border border-[#c9b98e]/50" />
          <div className="absolute -right-8 top-48 h-56 w-56 rounded-full border border-[#c9b98e]/30" />
          <div className="absolute left-[-90px] top-[560px] h-72 w-72 rounded-full border border-[#7bcac1]/20" />
        </div>

        <header className="relative flex items-center justify-between px-6 pb-7 pt-8">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-cormorant text-[31px] font-semibold leading-none tracking-[0.03em] text-[#f4eddd]">Qul</span>
              <span className="font-arabic text-[22px] leading-none text-[#e8d3a8]" lang="ar" dir="rtl">قُلْ</span>
            </div>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.21em] text-[#a8bbb6]">A quieter way to learn</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#b5c3b3]/15 bg-[#102a34]/70 px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#dfc48c]" />
            <span className="text-[10px] tracking-[0.13em] text-[#d9d7c9]">PRE-DAWN SESSION</span>
          </div>
        </header>

        <section className="relative px-6">
          <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#9db5af]">Assalamu alaikum</p>
          <h1 className="font-cormorant max-w-[320px] text-[40px] font-medium leading-[0.98] tracking-[-0.025em] text-[#f4eedf]">
            Let every letter<br />find its place.
          </h1>
          <p className="mt-4 max-w-[300px] text-[13px] leading-[1.75] text-[#b4c2bc]">
            A gentle practice in the difference between heavy and light sounds.
          </p>
        </section>

        <section className="relative mx-4 mt-7 overflow-hidden rounded-[26px] border border-[#b4c9bb]/15 bg-[linear-gradient(145deg,rgba(20,54,61,0.92),rgba(13,37,48,0.96))] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-[#5aa7a0]/10 blur-3xl" />
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#a9bbb3]">A moment to listen</p>
              <h2 className="font-cormorant mt-1 text-[25px] font-medium text-[#f2ecdd]">Feel the contrast</h2>
            </div>
            <span className="mt-1 rounded-full border border-[#d5c18f]/25 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-[#d8c89f]">ق · ك</span>
          </div>

          <div className="relative mt-5 grid grid-cols-2 gap-3">
            {(["qaf", "kaf"] as const).map((key) => {
              const item = letterDetails[key];
              const isSelected = activeLetter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveLetter(key)}
                  aria-pressed={isSelected}
                  className={`group relative flex min-h-[105px] flex-col items-center justify-center rounded-[19px] border transition-all duration-300 ${
                    isSelected
                      ? "border-[#9fcbc2]/55 bg-[#1b464e]/80 shadow-[inset_0_0_28px_rgba(111,190,182,0.1)]"
                      : "border-[#d3c49f]/15 bg-[#102a35]/60 hover:border-[#d3c49f]/35"
                  }`}
                >
                  <span className="font-arabic text-[42px] leading-[1.05]" dir="rtl" lang="ar" style={{ color: item.color }}>{item.letter}</span>
                  <span className={`mt-1 text-[10px] tracking-[0.11em] ${isSelected ? "text-[#e7e5d7]" : "text-[#9caeaa]"}`}>{item.name}</span>
                </button>
              );
            })}
          </div>

          <div className="relative mt-5 rounded-[18px] border border-white/[0.07] bg-[#091e29]/70 px-4 pb-4 pt-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#9fb5af]">Listen for</p>
                <p className="mt-1 text-[12px] font-medium text-[#e8e5d9]">{selected.quality}</p>
              </div>
              <button
                type="button"
                onClick={playTone}
                aria-label={`Play a ${selected.name} tone preview`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c4d4c9]/20 bg-[#153b44] text-[#e6e1cf] transition hover:bg-[#1c5158] active:scale-95"
              >
                <Volume2 size={16} strokeWidth={1.6} />
              </button>
            </div>
            <div className="mt-3 flex h-10 items-center justify-center gap-[5px]" aria-label={`${selected.name} resonance waveform`}>
              {[10, 17, 25, 14, 31, 19, 11, 23, 33, 16, 26, 12, 20, 30, 14, 24, 10, 18, 29, 12, 22, 15, 27, 11].map((height, index) => (
                <span
                  key={index}
                  className="w-[3px] rounded-full transition-all duration-500"
                  style={{
                    height: `${activeLetter === "qaf" ? height : Math.max(7, height * 0.66)}px`,
                    backgroundColor: selected.color,
                    opacity: 0.38 + (index % 4) * 0.14,
                  }}
                />
              ))}
            </div>
            <div className="mt-1 flex items-start gap-2 border-t border-white/[0.07] pt-3">
              <Waves className="mt-0.5 shrink-0 text-[#9dbab2]" size={14} strokeWidth={1.5} />
              <p className="text-[11px] leading-[1.55] text-[#b8c6bf]">{selected.hint}</p>
            </div>
          </div>
          <p className="relative mt-3 text-center font-arabic text-[18px] text-[#d6c69f]" dir="rtl" lang="ar">
            قَلْب <span className="mx-2 font-outfit text-[10px] text-[#829a94]">heart</span>
            <span className="text-[#667e7b]">·</span>
            <span className="mx-2">كَلْب</span>
            <span className="font-outfit text-[10px] text-[#829a94]">dog</span>
          </p>
        </section>

        <section className="relative mx-6 mt-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9bb0aa]">Today’s gentle focus</p>
              <h2 className="font-cormorant mt-1 text-[24px] text-[#f0eadb]">Heavy &amp; light</h2>
            </div>
            <span className="font-arabic text-[27px] text-[#d8c69c]" dir="rtl" lang="ar">تَفْخِيم · تَرْقِيق</span>
          </div>
          <p className="mt-2 text-[12px] leading-[1.65] text-[#aebdb6]">
            Begin with ق and ك, then hear them in a familiar verse.
          </p>
          <button
            type="button"
            onClick={startPractice}
            className="mt-5 flex min-h-[54px] w-full items-center justify-between rounded-[16px] bg-[#dfc38c] px-5 text-left text-[#142b30] transition hover:bg-[#ead3a5] active:scale-[0.99]"
          >
            <span className="text-[13px] font-semibold tracking-[0.005em]">Start Heavy &amp; Light Practice</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#19363a]/10"><Play size={14} fill="currentColor" /></span>
          </button>
        </section>

        <section className="relative mx-4 mt-8 rounded-[22px] border border-[#b3c6bb]/12 bg-[#102933]/72 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9db4ac]">From the Qur’an</p>
              <h2 className="font-cormorant mt-1 text-[21px] text-[#f1eadb]">Surah Al-Kafirun</h2>
            </div>
            <span className="font-outfit text-[10px] tracking-[0.1em] text-[#b8c3b6]">109 : 1</span>
          </div>
          <p className="font-arabic mt-5 text-right text-[28px] leading-[1.7] text-[#eee3c7]" dir="rtl" lang="ar">
            قُلْ يَا أَيُّهَا الْكَافِرُونَ
          </p>
          <p className="mt-2 text-[12px] leading-[1.6] text-[#b3c1b9]">“Say, O disbelievers.”</p>
          <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
            <p className="text-[10px] text-[#91a79f]">Notice the opening قُلْ, then the light ك in الْكَافِرُونَ.</p>
            <button type="button" onClick={playTone} className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c6d0bc]/20 text-[#e0d2af]" aria-label="Listen to letter contrast">
              <Headphones size={15} strokeWidth={1.5} />
            </button>
          </div>
        </section>

        <section className="relative mt-9">
          <div className="mb-4 flex items-end justify-between px-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#96ada5]">A path, at your pace</p>
              <h2 className="font-cormorant mt-1 text-[24px] text-[#eee8da]">Coming in time</h2>
            </div>
            <span className="text-[10px] text-[#819891]">No rush</span>
          </div>
          <div className="flex gap-3 overflow-x-auto px-6 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {upcomingModules.map((module) => (
              <div
                key={module}
                aria-disabled="true"
                className="flex w-[148px] shrink-0 flex-col justify-between rounded-[17px] border border-[#b8c9bc]/10 bg-[#102731]/60 p-4 opacity-75"
              >
                <LockKeyhole size={15} className="text-[#b4a780]" strokeWidth={1.5} />
                <div className="mt-7">
                  <p className="font-cormorant text-[17px] leading-[1.05] text-[#d7d7ca]">{module}</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-[#859a92]">Coming soon</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {practiceStarted && (
          <div className="fixed inset-0 z-30 flex items-end justify-center bg-[#031016]/70 px-3 pb-[calc(env(safe-area-inset-bottom)+10px)] backdrop-blur-sm">
            <section className="w-full max-w-[410px] rounded-[26px] border border-[#c3cdb7]/20 bg-[#102a34] p-6 shadow-2xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#a2b8ad]">Practice · first listening</p>
                  <h2 className="font-cormorant mt-1 text-[28px] text-[#f1ecdf]">Hear the difference</h2>
                </div>
                <button type="button" onClick={() => setPracticeStarted(false)} aria-label="Close practice" className="rounded-full p-2 text-[#c0c9bd] hover:bg-white/10"><X size={18} /></button>
              </div>
              <p className="mt-3 text-[12px] leading-[1.65] text-[#b9c6bd]">Listen gently, then say each sound at your own pace.</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {(["qaf", "kaf"] as const).map((key) => (
                  <button key={key} type="button" onClick={() => { setActiveLetter(key); playTone(); }} className="rounded-[17px] border border-[#c1cdbd]/15 bg-[#0a202a] p-4 text-center">
                    <span className="font-arabic block text-[42px] text-[#e4d2a9]" lang="ar" dir="rtl">{letterDetails[key].letter}</span>
                    <span className="text-[10px] text-[#aebdb5]">{letterDetails[key].name}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 text-center text-[10px] leading-[1.5] text-[#91a79e]">Take a breath between sounds. There is no score—just careful listening.</p>
            </section>
          </div>
        )}

        {activeTab !== "Home" && activeTab !== "Practice" && (
          <div className="fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+80px)] z-20 mx-auto max-w-[390px] rounded-[18px] border border-[#b3c6bb]/15 bg-[#14313a] p-4 shadow-xl">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#a1b5ac]">{activeTab}</p>
            <p className="font-cormorant mt-1 text-[20px] text-[#f0eadc]">Your listening space</p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#b1c0b8]">This sanctuary is being prepared. Begin with today’s ق and ك practice whenever you are ready.</p>
            <button type="button" onClick={startPractice} className="mt-3 text-[11px] font-medium text-[#e3cb96]">Go to today’s practice</button>
          </div>
        )}

        <nav className="fixed inset-x-0 bottom-0 z-10 mx-auto max-w-[430px] border-t border-[#bfd0c2]/10 bg-[#081a24]/95 px-4 pb-[calc(env(safe-area-inset-bottom)+9px)] pt-3 backdrop-blur-xl" aria-label="Main navigation">
          <div className="grid grid-cols-4">
            {([
              ["Home", House],
              ["Practice", Waves],
              ["Listen", Headphones],
              ["Library", BookOpen],
            ] as const).map(([tab, Icon]) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  if (tab !== "Practice") setPracticeStarted(false);
                  if (tab === "Practice") setPracticeStarted(true);
                }}
                aria-current={activeTab === tab ? "page" : undefined}
                className={`flex flex-col items-center gap-1.5 py-1 text-[9px] tracking-[0.08em] transition ${
                  activeTab === tab ? "text-[#e2cb98]" : "text-[#718a86] hover:text-[#b4c4b9]"
                }`}
              >
                <Icon size={17} strokeWidth={1.6} />
                {tab}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </main>
  );
}
