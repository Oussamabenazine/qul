import "./_group.css";
import { useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BookOpen,
  Check,
  ChevronRight,
  Clock3,
  LockKeyhole,
  Volume2,
} from "lucide-react";

const lessons = [
  {
    number: "01",
    title: "Tafkhim & Tarqiq",
    subtitle: "Learn what makes a sound heavy or light",
    time: "4 min",
    icon: BookOpen,
    detail: "A clear introduction to the two qualities, with a 3D cutaway of the mouth and tongue.",
    tone: "cedar",
  },
  {
    number: "02",
    title: "Hear قَ / كَ",
    subtitle: "Listen closely, then practise slowly",
    time: "3 min",
    icon: AudioLines,
    detail: "Listen to each letter in isolation, then repeat at a gentle, unhurried pace.",
    tone: "clay",
  },
  {
    number: "03",
    title: "Switch between sounds",
    subtitle: "قَلْب · heart  /  كَلْب · dog",
    time: "4 min",
    icon: Volume2,
    detail: "Build confidence switching between the two sounds in familiar, meaningful words.",
    tone: "cedar",
  },
  {
    number: "04",
    title: "Read in context",
    subtitle: "Surah Al-Kafirun · 109:1",
    time: "3 min",
    icon: BookOpen,
    detail: "Bring the distinction into an ayah: قُلْ يَا أَيُّهَا الْكَافِرُونَ",
    tone: "clay",
  },
];

const futureModules = [
  "More letter contrasts",
  "More tajweed rules",
  "Personalized feedback",
  "Full 3D for all 28 letters",
  "Teacher review",
];

export function ModernMadrasa() {
  const [activeLesson, setActiveLesson] = useState<number | null>(null);
  const [started, setStarted] = useState(false);

  const beginPractice = () => {
    setStarted(true);
    setActiveLesson(0);
    window.setTimeout(() => {
      document.getElementById("lesson-01")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  return (
    <main className="font-jakarta min-h-[100dvh] bg-[#f4f1e9] text-[#253c34]">
      <div className="mx-auto min-h-[100dvh] w-full max-w-[430px] overflow-hidden bg-[#faf8f2] shadow-[0_0_60px_rgba(53,65,51,0.08)]">
        <header className="flex items-center justify-between border-b border-[#e6e1d6] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d7dfd3] bg-[#edf1e9] text-[#315544]">
              <span className="font-arabic text-[25px] leading-none" lang="ar" dir="rtl">ق</span>
            </div>
            <div>
              <div className="text-[15px] font-bold tracking-[-0.04em]">Qul <span className="font-arabic text-[15px] font-normal">قُلْ</span></div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#7c8377]">Quran pronunciation</div>
            </div>
          </div>
          <button
            type="button"
            aria-label="Back"
            onClick={() => {
              if (activeLesson !== null) setActiveLesson(null);
              else window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6e1d6] text-[#5d6c61] transition-colors hover:bg-[#f0eee6]"
          >
            <ArrowLeft size={16} strokeWidth={1.7} />
          </button>
        </header>

        <section className="px-5 pb-5 pt-6">
          <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#80877d]">
            <span className="h-px w-5 bg-[#b6a98e]" />
            Your first learning path
          </div>
          <h1 className="max-w-[340px] text-[29px] font-semibold leading-[1.13] tracking-[-0.055em] text-[#273c33]">
            Hear the difference.
            <br />
            <span className="font-arabic text-[35px] font-bold tracking-normal text-[#315944]" lang="ar" dir="rtl">قَلْبٌ · كَلْبٌ</span>
          </h1>
          <p className="mt-3 max-w-[330px] text-[13px] leading-[1.7] text-[#68746b]">
            A calm, guided introduction to heavy <span className="font-arabic text-[17px] text-[#315944]" lang="ar" dir="rtl">ق</span> and light <span className="font-arabic text-[17px] text-[#b3664f]" lang="ar" dir="rtl">ك</span> — so each letter has its rightful sound.
          </p>

          <div className="mt-5 flex items-center justify-between border-y border-[#e6e1d6] py-3">
            <div className="flex items-center gap-2 text-[10px] font-semibold text-[#66736a]">
              <Clock3 size={14} strokeWidth={1.7} />
              14 minutes · 4 guided steps
            </div>
            <span className="text-[10px] font-medium tracking-[0.04em] text-[#878a7f]">BEGINNER</span>
          </div>

          <button
            type="button"
            onClick={beginPractice}
            className="mt-4 flex w-full items-center justify-between rounded-[3px] bg-[#315744] px-4 py-[15px] text-left text-[13px] font-semibold text-[#fbfaf5] transition-colors hover:bg-[#274a39] active:bg-[#213f31]"
          >
            <span>{started ? "Continue your practice" : "Start Heavy & Light Practice"}</span>
            <ArrowRight size={17} strokeWidth={1.7} />
          </button>
        </section>

        <section className="px-5 pb-6" aria-label="Four-step learning path">
          <div className="mb-3 flex items-end justify-between">
            <h2 className="text-[13px] font-bold tracking-[-0.025em]">The learning path</h2>
            <span className="text-[10px] text-[#85877d]">01 — 04</span>
          </div>
          <div className="relative">
            <div className="absolute bottom-7 left-[17px] top-7 w-px bg-[#dedbd0]" />
            <div className="space-y-2">
              {lessons.map((lesson, index) => {
                const Icon = lesson.icon;
                const isOpen = activeLesson === index;
                return (
                  <article
                    id={`lesson-${lesson.number}`}
                    key={lesson.number}
                    className={`relative border ${isOpen ? "border-[#aebdaf] bg-[#f4f5ee]" : "border-[#e8e4db] bg-[#fffefb]"} transition-colors`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveLesson(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-3 px-3 py-3 text-left"
                    >
                      <span className={`relative z-10 flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-full border ${lesson.tone === "cedar" ? "border-[#cad7ca] bg-[#eef2ea] text-[#315944]" : "border-[#ead0c3] bg-[#f7ede7] text-[#ad634d]"}`}>
                        <Icon size={15} strokeWidth={1.65} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-2">
                          <span className="text-[9px] font-semibold tracking-[0.12em] text-[#9a9688]">{lesson.number}</span>
                          <span className="truncate text-[12px] font-bold tracking-[-0.02em] text-[#34463d]">{lesson.title}</span>
                        </span>
                        <span className="mt-1 block truncate text-[10px] leading-[1.45] text-[#7d8278]">{lesson.subtitle}</span>
                      </span>
                      <span className="flex shrink-0 flex-col items-end gap-1">
                        <span className="text-[9px] text-[#8c8b80]">{lesson.time}</span>
                        <ChevronRight size={14} className={`text-[#8b9187] transition-transform ${isOpen ? "rotate-90" : ""}`} />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#e0e4da] px-3 pb-3 pl-[59px] pt-2.5">
                        <p className="text-[11px] leading-[1.65] text-[#647268]">{lesson.detail}</p>
                        {index === 3 && (
                          <div className="mt-2 rounded-sm bg-[#f0eee5] px-2.5 py-2 text-right">
                            <span className="font-arabic text-[23px] leading-none text-[#315744]" lang="ar" dir="rtl">قُلْ يَا أَيُّهَا الْكَافِرُونَ</span>
                            <span className="mt-1 block text-left text-[9px] text-[#888779]">Say, “O disbelievers.” · 109:1</span>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveLesson(index === lessons.length - 1 ? 0 : index + 1)}
                          className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-[#315744]"
                        >
                          {index === lessons.length - 1 ? "Review first lesson" : "Continue to next step"}
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-5 mb-6 border-y border-[#e5e0d5] py-4">
          <div className="mb-3 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#85877b]">Grounded in trusted learning</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-2.5 border border-[#e8e4db] bg-[#fffefb] px-2.5 py-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e8eee6] text-[#49634e]"><Check size={14} /></div>
              <div><div className="text-[10px] font-bold text-[#3d5145]">Qaf</div><div className="text-[8px] text-[#87877b]">Verified learning</div></div>
            </div>
            <div className="flex items-center gap-2.5 border border-[#e8e4db] bg-[#fffefb] px-2.5 py-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f3e8dd] text-[#9f624d]"><BookOpen size={13} /></div>
              <div><div className="text-[10px] font-bold text-[#3d5145]">Quran Foundation</div><div className="text-[8px] text-[#87877b]">Expert-led content</div></div>
            </div>
          </div>
        </section>

        <section className="px-5 pb-6">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-[13px] font-bold tracking-[-0.025em]">A thoughtful path, ahead</h2>
            <span className="text-[9px] text-[#999588]">IN DEVELOPMENT</span>
          </div>
          <div className="border-t border-[#e6e1d6]">
            {futureModules.map((module, index) => (
              <div key={module} className="flex items-center gap-3 border-b border-[#e6e1d6] py-[11px]">
                <span className="w-5 text-[9px] text-[#a09b8d]">{String(index + 5).padStart(2, "0")}</span>
                <span className="flex-1 text-[11px] font-medium text-[#777d73]">{module}</span>
                <span className="flex items-center gap-1.5 text-[9px] text-[#969286]">
                  <LockKeyhole size={11} strokeWidth={1.7} />
                  Coming soon
                </span>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-[#e6e1d6] bg-[#f6f4ed] px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-arabic text-[21px] leading-none text-[#315744]" lang="ar" dir="rtl">قُلْ</span>
              <span className="text-[9px] text-[#818277]">Learn with care. Recite with confidence.</span>
            </div>
            <ArrowDown size={13} className="text-[#919184]" />
          </div>
        </footer>
      </div>
    </main>
  );
}
