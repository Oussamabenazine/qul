import { useState } from "react";
import "./_group.css";

const futureModules = [
  "More letter contrasts",
  "More tajweed rules",
  "Personalized feedback",
  "Full 3D for all 28 letters",
  "Teacher review",
];

export function ManuscriptEditorial() {
  const [word, setWord] = useState<"heart" | "dog">("heart");
  const [practiceStarted, setPracticeStarted] = useState(false);

  const isHeart = word === "heart";

  return (
    <main className="min-h-[100dvh] bg-[#eee5d2] px-3 py-4 text-[#27343e]">
      <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[28px] border border-[#d9cbb0] bg-[#f8f3e8] shadow-[0_18px_60px_rgba(69,54,34,0.12)]">
        <header className="flex items-center justify-between px-6 pt-6">
          <a href="#top" aria-label="Qul home" className="flex items-center gap-2.5">
            <span className="font-arabic text-[29px] leading-none text-[#24466b]" dir="rtl" lang="ar">قُلْ</span>
            <span className="font-editorial text-[19px] tracking-[0.01em] text-[#33434b]">Qul</span>
          </a>
          <span className="font-outfit text-[10px] font-medium uppercase tracking-[0.2em] text-[#827a68]">A study companion</span>
        </header>

        <section id="top" className="relative px-6 pb-7 pt-9">
          <div aria-hidden="true" className="pointer-events-none absolute left-6 top-7 h-5 w-5 border-l border-t border-[#c4a668]" />
          <div aria-hidden="true" className="pointer-events-none absolute right-6 top-7 h-5 w-5 border-r border-t border-[#c4a668]" />
          <p className="font-outfit text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9b7840]">Listen closely · Begin gently</p>
          <h1 className="mt-4 max-w-[300px] font-editorial text-[36px] leading-[1.05] tracking-[-0.035em] text-[#253d50]">
            A clearer sound begins with one letter.
          </h1>
          <p className="mt-3 max-w-[310px] font-outfit text-[14px] leading-[1.65] text-[#68716e]">
            Learn to distinguish the full, heavy <span className="font-semibold text-[#24466b]">ق</span> from the light, gentle <span className="font-semibold text-[#b18534]">ك</span>—at your own pace.
          </p>

          <div className="relative mt-7 overflow-hidden rounded-[22px] border border-[#dfd2b8] bg-[#f2ebdc] px-5 pb-5 pt-4">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c4a668] to-transparent" />
            <div className="flex items-center justify-between">
              <span className="font-outfit text-[9px] font-semibold uppercase tracking-[0.2em] text-[#95896f]">The first distinction</span>
              <span className="font-outfit text-[10px] text-[#928873]">ق / ك</span>
            </div>
            <div className="mt-3 flex items-center justify-center gap-5">
              <div className="flex flex-col items-center">
                <span className="font-arabic text-[75px] leading-[1.05] text-[#24466b]" dir="rtl" lang="ar">قَ</span>
                <span className="mt-1 font-outfit text-[10px] font-medium uppercase tracking-[0.16em] text-[#24466b]">Heavy · Tafkhim</span>
              </div>
              <span className="mt-[-18px] font-editorial text-[20px] italic text-[#b6a88d]">vs</span>
              <div className="flex flex-col items-center">
                <span className="font-arabic text-[75px] leading-[1.05] text-[#b18534]" dir="rtl" lang="ar">كَ</span>
                <span className="mt-1 font-outfit text-[10px] font-medium uppercase tracking-[0.16em] text-[#9b752f]">Light · Tarqiq</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPracticeStarted((started) => !started)}
            className="mt-6 flex min-h-[52px] w-full items-center justify-between rounded-full bg-[#24466b] px-5 text-left font-outfit text-[13px] font-semibold tracking-[0.01em] text-[#fbf7ec] transition duration-200 hover:bg-[#1d3a5a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#bb984f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f3e8]"
            aria-expanded={practiceStarted}
          >
            <span>{practiceStarted ? "Pause Heavy & Light Practice" : "Start Heavy & Light Practice"}</span>
            <span aria-hidden="true" className="font-editorial text-[21px]">{practiceStarted ? "−" : "→"}</span>
          </button>
          {practiceStarted && (
            <div className="mt-3 rounded-2xl border border-[#c9d2d2] bg-[#e9efeb] px-4 py-3" role="status">
              <p className="font-outfit text-[12px] font-semibold text-[#315469]">Your listening practice is ready.</p>
              <p className="mt-1 font-outfit text-[11px] leading-relaxed text-[#697875]">Begin with the word pair below. Notice where each sound is formed, then say it slowly.</p>
            </div>
          )}

          <div className="mt-5 flex items-start gap-3 border-t border-[#e4dac8] pt-4">
            <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b18b4a]" />
            <p className="font-outfit text-[10px] leading-[1.6] text-[#827d70]">
              A quiet foundation in <span className="font-semibold text-[#4d5b5d]">Qaf · Ghayat al-Murid</span>
              <span className="px-1.5 text-[#b1a58e]">·</span> Qur’an Foundation API
            </p>
          </div>
        </section>

        <section className="border-t border-[#e5dbc9] bg-[#f5efe3] px-6 py-7">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-outfit text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9a7843]">Hear the difference</p>
              <h2 className="mt-1 font-editorial text-[25px] leading-tight text-[#2d414c]">One small shift.</h2>
            </div>
            <span className="font-arabic text-[18px] text-[#998a6e]" dir="rtl" lang="ar">قَلْب / كَلْب</span>
          </div>

          <div className="mt-4 flex rounded-full border border-[#d9cdb8] bg-[#ece4d5] p-1" role="tablist" aria-label="Choose a word to explore">
            <button
              type="button"
              role="tab"
              aria-selected={isHeart}
              onClick={() => setWord("heart")}
              className={`min-h-[38px] flex-1 rounded-full font-outfit text-[11px] font-semibold transition-colors ${isHeart ? "bg-[#24466b] text-[#fbf7ec] shadow-sm" : "text-[#69706c]"}`}
            >
              قَلْب · Heart
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isHeart}
              onClick={() => setWord("dog")}
              className={`min-h-[38px] flex-1 rounded-full font-outfit text-[11px] font-semibold transition-colors ${!isHeart ? "bg-[#b18534] text-[#fff9e9] shadow-sm" : "text-[#69706c]"}`}
            >
              كَلْب · Dog
            </button>
          </div>

          <div className="mt-4 flex min-h-[130px] items-center gap-4 rounded-[18px] border border-[#e0d5c3] bg-[#faf6ed] px-4 py-4">
            <div className={`flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full ${isHeart ? "bg-[#e5ebeb]" : "bg-[#f0e7d1]"}`}>
              <span className={`font-arabic text-[44px] leading-none ${isHeart ? "text-[#24466b]" : "text-[#a97c2b]"}`} dir="rtl" lang="ar">
                {isHeart ? "قَلْب" : "كَلْب"}
              </span>
            </div>
            <div>
              <p className="font-editorial text-[22px] leading-none text-[#30444e]">{isHeart ? "qalb" : "kalb"}</p>
              <p className="mt-1 font-outfit text-[12px] text-[#73766e]">{isHeart ? "heart" : "dog"}</p>
              <p className="mt-2 font-outfit text-[10px] leading-[1.5] text-[#8a8273]">
                {isHeart ? "A deep, full sound from the back of the tongue." : "A light sound, formed farther forward."}
              </p>
            </div>
          </div>
          <p className="mt-3 font-outfit text-[10px] leading-relaxed text-[#827d70]">
            The first letter changes the meaning. Let the sound—not speed—guide you.
          </p>
        </section>

        <section className="px-6 pb-7 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-outfit text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9a7843]">In the Qur’an</p>
              <h2 className="mt-1 font-editorial text-[23px] text-[#2d414c]">A verse to listen for</h2>
            </div>
            <span className="rounded-full border border-[#dfd1b5] px-2.5 py-1 font-outfit text-[9px] text-[#857b67]">109:1</span>
          </div>
          <div className="mt-4 rounded-[18px] border border-[#e1d5c0] bg-[#f3ecdd] px-4 py-5">
            <p className="font-arabic text-right text-[27px] leading-[1.8] text-[#344c5c]" dir="rtl" lang="ar">
              قُلْ يَا أَيُّهَا الْكَافِرُونَ
            </p>
            <p className="mt-2 font-outfit text-[11px] leading-relaxed text-[#77766d]">
              “Say, O disbelievers…” <span className="text-[#a69a82]">— Surah Al-Kafirun</span>
            </p>
            <p className="mt-3 border-t border-[#dfd2bb] pt-3 font-outfit text-[10px] leading-relaxed text-[#817c70]">
              Hear the opening <span className="font-semibold text-[#24466b]">قُلْ</span> with its full, resonant quality.
            </p>
          </div>
        </section>

        <section className="border-t border-[#e5dbc9] bg-[#f5efe3] px-6 pb-8 pt-6">
          <div className="mb-4">
            <p className="font-outfit text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9a7843]">A growing library</p>
            <h2 className="mt-1 font-editorial text-[24px] text-[#2d414c]">More, in time.</h2>
          </div>
          <div className="space-y-2.5">
            {futureModules.map((module, index) => (
              <div key={module} className="flex min-h-[56px] items-center justify-between rounded-[15px] border border-[#e2d8c7] bg-[#f8f3e8] px-4">
                <div className="flex items-center gap-3">
                  <span className="font-editorial text-[13px] text-[#b49b6b]">0{index + 2}</span>
                  <span className="font-outfit text-[12px] text-[#777970]">{module}</span>
                </div>
                <span className="rounded-full border border-[#dfd5c3] px-2 py-1 font-outfit text-[8px] font-medium uppercase tracking-[0.12em] text-[#958b78]">Coming soon</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center font-arabic text-[16px] text-[#8e7a52]" dir="rtl" lang="ar">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</p>
          <p className="mt-1 text-center font-outfit text-[9px] text-[#938a79]">“Recite the Qur’an with measured recitation.” · 73:4</p>
        </section>

        <footer className="border-t border-[#e5dbc9] px-6 py-4 text-center">
          <p className="font-outfit text-[9px] tracking-[0.08em] text-[#a09784]">QUL · LEARN WITH CARE</p>
        </footer>
      </div>
    </main>
  );
}
