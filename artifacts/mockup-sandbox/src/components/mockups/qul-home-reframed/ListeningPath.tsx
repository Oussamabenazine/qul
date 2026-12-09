import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Headphones,
  Mic2,
  Pause,
  Play,
  Sparkles,
  Volume2,
} from "lucide-react";

const lessons = [
  { no: "01", en: "The letter exits", ar: "مَخَارِج الحُرُوف", time: "8 min", done: true },
  { no: "02", en: "Heavy & light", ar: "التَّفْخِيم والتَّرْقِيق", time: "6 min", done: false },
  { no: "03", en: "The still noon", ar: "النُّون السَّاكِنَة", time: "12 min", done: false },
  { no: "04", en: "Tanween", ar: "التَّنْوِين", time: "9 min", done: false },
  { no: "05", en: "Mim sakin", ar: "المِيم السَّاكِنَة", time: "8 min", done: false },
  { no: "06", en: "The lengthening", ar: "المُدُود", time: "11 min", done: false },
  { no: "07", en: "Qalqalah", ar: "القَلْقَلَة", time: "7 min", done: false },
  { no: "08", en: "The clear stop", ar: "الوَقْف والابْتِدَاء", time: "10 min", done: false },
  { no: "09", en: "A final recitation", ar: "التَّطْبِيق", time: "14 min", done: false },
];

const intentions = [
  { id: "learn", title: "Learn a rule", sub: "A short lesson, at your pace", icon: BookOpen },
  { id: "listen", title: "Hear the difference", sub: "Train your ear with ق / ك", icon: Headphones },
  { id: "recite", title: "Practice aloud", sub: "Record, listen back, reflect", icon: Mic2 },
];

export function ListeningPath() {
  const [intent, setIntent] = useState("listen");
  const [activeLesson, setActiveLesson] = useState(1);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState<"path" | "progress">("path");
  const [language, setLanguage] = useState<"EN" | "ع">("EN");
  const current = lessons[activeLesson];
  const focus = intentions.find((item) => item.id === intent)!;

  return (
    <main className="min-h-[100dvh] bg-[#f3f1e9] text-[#1d3437] selection:bg-[#e3b24f]/30">
      <div className="mx-auto min-h-[100dvh] max-w-[1560px] lg:grid lg:grid-cols-[244px_minmax(0,1fr)]">
        <aside className="hidden border-r border-[#d9ddd3] bg-[#eeefe8] px-6 py-7 lg:flex lg:flex-col">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#173f42] text-[#f6f1df]">
              <span dir="rtl" className="font-arabic text-[25px] leading-none">ق</span>
            </span>
            <div>
              <p className="font-editorial text-[22px] leading-none tracking-[-0.04em]">Qul</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-[#7e8981]">Recitation, understood</p>
            </div>
          </div>

          <div className="mt-14">
            <p className="mb-3 px-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#89918a]">Your space</p>
            <button onClick={() => setView("path")} className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[12px] font-medium transition ${view === "path" ? "bg-[#dfe8df] text-[#1e4d4e]" : "text-[#75807a] hover:bg-[#e6e8e0]"}`}>
              <AudioLines size={16} /> Listening path <span className="ml-auto text-[10px] text-[#82918a]">01</span>
            </button>
            <button onClick={() => setView("progress")} className={`mt-1 flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[12px] font-medium transition ${view === "progress" ? "bg-[#dfe8df] text-[#1e4d4e]" : "text-[#75807a] hover:bg-[#e6e8e0]"}`}>
              <Sparkles size={16} /> Quiet progress
            </button>
          </div>

          <div className="mt-11">
            <div className="mb-4 flex items-center justify-between px-3">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#89918a]">Hafs curriculum</p>
              <span className="font-mono text-[9px] text-[#a2aaa2]">01—09</span>
            </div>
            <div className="relative space-y-1 before:absolute before:bottom-4 before:left-[22px] before:top-4 before:w-px before:bg-[#d4d9cf]">
              {lessons.map((lesson, index) => (
                <button key={lesson.no} onClick={() => { setActiveLesson(index); setView("path"); setSessionStarted(false); }} className={`relative flex min-h-[38px] w-full items-center gap-3 rounded-lg px-2 text-left transition ${index === activeLesson ? "bg-[#e1e9e1] text-[#1b494a]" : "text-[#77817a] hover:bg-[#e8e9e2]"}`}>
                  <span className={`relative z-10 grid h-[23px] w-[23px] shrink-0 place-items-center rounded-full border text-[9px] ${lesson.done ? "border-[#457876] bg-[#457876] text-white" : index === activeLesson ? "border-[#d09b3c] bg-[#f4e7c8] text-[#8d6926]" : "border-[#ced4ca] bg-[#eeefe8] text-[#929b92]"}`}>
                    {lesson.done ? <Check size={11} /> : lesson.no}
                  </span>
                  <span className={`truncate text-[11px] ${index === activeLesson ? "font-semibold" : "font-medium"}`}>{lesson.en}</span>
                  {index === activeLesson && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#d09b3c]" />}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto rounded-2xl border border-[#d9ddd3] bg-[#f4f3ed] p-4">
            <div className="flex items-center gap-2 text-[#9b762f]">
              <CircleHelp size={14} />
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">A note on learning</span>
            </div>
            <p className="mt-2 text-[11px] leading-[1.65] text-[#75817a]">Small, attentive repetitions make room for a lasting sound.</p>
          </div>
        </aside>

        <div className="min-w-0">
          <header className="flex h-[70px] items-center justify-between border-b border-[#d9ddd3] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 lg:hidden">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#173f42] text-[#f6f1df]">
                <span dir="rtl" className="font-arabic text-[22px] leading-none">ق</span>
              </span>
              <span className="font-editorial text-[22px] tracking-[-0.04em]">Qul</span>
            </div>
            <div className="hidden items-center gap-2 text-[11px] text-[#79847d] lg:flex">
              <span>Hafs ‘an ‘Asim</span><span className="text-[#c2c8be]">/</span><span>{view === "path" ? "Listening path" : "Quiet progress"}</span>
            </div>
            <button onClick={() => setLanguage(language === "EN" ? "ع" : "EN")} className="flex h-9 items-center gap-2 rounded-full border border-[#d7dcd2] px-3 text-[10px] font-semibold text-[#66756e] transition hover:bg-[#e9ebe4]" aria-label="Change language">
              {language === "EN" ? "EN" : "العربية"} <ChevronDown size={12} />
            </button>
          </header>

          {view === "path" ? (
            <div className="mx-auto max-w-[1220px] px-5 pb-16 pt-8 sm:px-8 sm:pt-11 lg:px-12 lg:pt-12">
              <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-14">
                <section>
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9b762f]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c99a42]" /> Your next listening
                    </p>
                    <span className="font-mono text-[10px] text-[#98a098]">PATH / 01</span>
                  </div>
                  <h1 className="mt-5 max-w-[670px] font-editorial text-[43px] leading-[1.03] tracking-[-0.045em] text-[#18393c] sm:text-[58px] lg:text-[70px]">
                    Listen for the <em className="font-normal text-[#b38537]">shape</em><br className="hidden sm:block" /> of every sound.
                  </h1>
                  <p className="mt-5 max-w-[540px] text-[13px] leading-[1.8] text-[#74817a] sm:text-[14px]">
                    A little guidance, then a moment to hear yourself. Start with one distinction and let the rest of the recitation follow.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8b958d]">Today, I’d like to</span>
                    {intentions.map((option) => {
                      const Icon = option.icon;
                      const chosen = option.id === intent;
                      return (
                        <button key={option.id} onClick={() => { setIntent(option.id); setSessionStarted(false); }} aria-pressed={chosen} className={`flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-[10px] font-medium transition sm:px-4 sm:text-[11px] ${chosen ? "border-[#1e5252] bg-[#1e5252] text-[#f7f3e5]" : "border-[#d5dbd1] bg-[#f6f5ef] text-[#718078] hover:border-[#9eafa3]"}`}>
                          <Icon size={13} /> {option.title}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative mt-8 overflow-hidden rounded-[25px] bg-[#183f42] text-[#f4f0e3] sm:rounded-[30px]">
                    <div aria-hidden className="absolute -right-10 -top-24 h-[300px] w-[300px] rounded-full border border-[#e1bb6d]/20" />
                    <div aria-hidden className="absolute -right-1 -top-16 h-[220px] w-[220px] rounded-full border border-[#e1bb6d]/15" />
                    <div aria-hidden className="absolute -right-14 top-10 h-[190px] w-[190px] rounded-full border border-[#e1bb6d]/10" />
                    <div className="relative grid gap-8 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-9 lg:p-10">
                      <div className="max-w-[540px]">
                        <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#d9b96f]">
                          <span className="h-px w-5 bg-[#d9b96f]" /> {focus.title} · 6 min
                        </p>
                        <h2 className="mt-4 font-editorial text-[31px] leading-tight tracking-[-0.025em] sm:text-[38px]">
                          {sessionStarted ? "Begin with the sound." : current.en}
                        </h2>
                        <p className="mt-2 text-[12px] leading-relaxed text-[#c0d0c8] sm:text-[13px]">
                          {sessionStarted
                            ? "First, notice where ق settles. Then let ك arrive just a little farther forward."
                            : "One small shift at the back of the tongue changes the whole word."}
                        </p>
                        <div className="mt-5 flex items-center gap-2 text-[10px] text-[#c4d2ca]">
                          <span dir="rtl" className="font-arabic text-[21px] text-[#e2bc69]">{sessionStarted ? "قَ" : "قَلْب / كَلْب"}</span>
                          <span className="text-[#819b91]">·</span>
                          <span>{sessionStarted ? "Back of tongue, then a little forward" : "Two words. One point of difference."}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 sm:flex-col sm:items-center sm:gap-3">
                        <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause model audio" : "Play model audio"} className="grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full border border-[#d8bc78]/50 bg-[#d8bc78] text-[#1b4445] transition hover:scale-[1.04]">
                          {playing ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" className="ml-0.5" />}
                        </button>
                        <span className="text-[9px] uppercase tracking-[0.15em] text-[#b9cbc2]">{playing ? "Playing model" : "Hear the model"}</span>
                      </div>
                    </div>
                    <div className="relative flex items-center justify-between border-t border-white/10 px-6 py-3.5 sm:px-10">
                      <span className="flex items-center gap-2 text-[9px] text-[#b7c8c0]"><Volume2 size={12} /> Listen first · Repeat slowly</span>
                      <span className="font-mono text-[9px] tracking-[0.12em] text-[#9eb4a9]">01 — 03</span>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-4 border-b border-[#d9ddd3] pb-7 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-[#365452]">{sessionStarted ? "A calm first step." : "Ready when you are."}</p>
                      <p className="mt-1 text-[10px] text-[#88928a]">{sessionStarted ? "The next step is to repeat the sound aloud." : "No streaks to keep. Pick up right where you left off."}</p>
                    </div>
                    <button onClick={() => setSessionStarted(!sessionStarted)} className="flex min-h-[46px] items-center justify-center gap-3 rounded-full bg-[#c99b45] px-5 text-[11px] font-semibold text-[#273a36] transition hover:bg-[#d5aa56]">
                      {sessionStarted ? "Return to path" : `Begin ${intent === "learn" ? "the lesson" : intent === "recite" ? "a voice practice" : "listening"}`}
                      {sessionStarted ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
                    </button>
                  </div>

                  <div className="mt-7 grid grid-cols-[1fr_auto] items-end gap-4">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9b762f]">The full course</p>
                      <h2 className="mt-1 font-editorial text-[24px] tracking-[-0.02em] text-[#203e3e]">Nine steps, one clear path.</h2>
                    </div>
                    <span className="pb-1 font-mono text-[9px] text-[#909a91]">01 / 09 COMPLETE</span>
                  </div>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {lessons.map((lesson, index) => (
                      <button key={lesson.no} onClick={() => { setActiveLesson(index); setSessionStarted(false); }} className={`group flex min-h-[70px] items-center gap-3 rounded-[16px] border px-3.5 py-3 text-left transition sm:px-4 ${index === activeLesson ? "border-[#9bb2a5] bg-[#e6ece3]" : "border-[#dce0d7] bg-[#f7f6f0] hover:border-[#afc0b4]"}`}>
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[9px] font-semibold ${lesson.done ? "bg-[#d8e4d9] text-[#3f6b60]" : index === activeLesson ? "bg-[#d6e0d7] text-[#315653]" : "bg-[#edece4] text-[#949c92]"}`}>
                          {lesson.done ? <Check size={13} /> : lesson.no}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[11px] font-semibold text-[#35514d]">{lesson.en}</span>
                          <span className="mt-1 block truncate text-[9px] text-[#8a948b]">{lesson.time} <span className="px-1">·</span> {index === 1 ? "Recommended next" : "Hafs ‘an ‘Asim"}</span>
                        </span>
                        <span dir="rtl" className="font-arabic text-[17px] text-[#88968c]">{lesson.ar}</span>
                      </button>
                    ))}
                  </div>
                </section>

                <aside className="space-y-5 xl:pt-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9b762f]">Your own rhythm</p>
                    <button className="text-[10px] text-[#839087] hover:text-[#315654]" onClick={() => setView("progress")}>View record <ArrowRight size={11} className="ml-1 inline" /></button>
                  </div>
                  <div className="border-y border-[#d9ddd3] py-5">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="font-editorial text-[46px] leading-none tracking-[-0.05em] text-[#24474a]">01<span className="text-[23px] text-[#9da79d]">/09</span></p>
                        <p className="mt-2 text-[10px] text-[#828e85]">Lessons explored</p>
                      </div>
                      <div className="text-right">
                        <p className="font-editorial text-[27px] leading-none text-[#a77e34]">02</p>
                        <p className="mt-2 text-[10px] text-[#828e85]">Sounds heard</p>
                      </div>
                    </div>
                    <div className="mt-5 flex gap-1">
                      {lessons.map((lesson, index) => <span key={lesson.no} className={`h-[3px] flex-1 rounded-full ${index === 0 ? "bg-[#688c7d]" : index === activeLesson ? "bg-[#d1a54d]" : "bg-[#dce0d7]"}`} />)}
                    </div>
                    <p className="mt-3 text-[10px] leading-relaxed text-[#89938b]">A steady rhythm matters more than a fast one. Your practice is private to this device.</p>
                  </div>

                  <div className="rounded-[19px] border border-[#d9ddd3] bg-[#eceee7] p-5">
                    <div className="flex items-center gap-2 text-[#a57d35]"><Clock3 size={13} /><span className="text-[9px] font-semibold uppercase tracking-[0.16em]">A two-minute detour</span></div>
                    <p className="mt-3 font-editorial text-[21px] leading-tight text-[#294647]">قَلْب is not كَلْب.</p>
                    <p className="mt-2 text-[10px] leading-[1.7] text-[#7d8981]">Hear how a single point of articulation protects the meaning: heart, not dog.</p>
                    <div className="mt-4 flex items-center gap-3 border-t border-[#d7ddd3] pt-3">
                      <span dir="rtl" className="font-arabic text-[19px] text-[#2d605d]">قَلْب</span>
                      <span className="text-[9px] uppercase tracking-[0.1em] text-[#a0a89f]">or</span>
                      <span dir="rtl" className="font-arabic text-[19px] text-[#ad833b]">كَلْب</span>
                      <button onClick={() => { setIntent("listen"); setSessionStarted(true); }} aria-label="Explore the word contrast" className="ml-auto grid h-8 w-8 place-items-center rounded-full bg-[#d9e3d8] text-[#366360] transition hover:bg-[#ccdbd0]"><ArrowDownLeft size={15} /></button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 px-1 pt-1">
                    <span className="mt-0.5 text-[#b28b42]"><Sparkles size={14} /></span>
                    <p className="text-[10px] leading-[1.7] text-[#8a948b]">Rooted in classical tajweed sources, with room to listen, try, and return.</p>
                  </div>
                </aside>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-[900px] px-5 py-12 sm:px-8 lg:px-12">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9b762f]">Your own rhythm</p>
              <h1 className="mt-4 font-editorial text-[48px] leading-none tracking-[-0.04em] text-[#18393c] sm:text-[64px]">Progress, without pressure.</h1>
              <p className="mt-4 max-w-[520px] text-[13px] leading-[1.8] text-[#74817a]">A private record of what you have listened to and practiced. There is no score to chase.</p>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[["01", "Lesson explored"], ["02", "Sounds practiced"], ["00", "Days in a row"]].map(([value, label]) => <div key={label} className="border-y border-[#d9ddd3] py-5"><p className="font-editorial text-[50px] leading-none text-[#24474a]">{value}</p><p className="mt-2 text-[10px] text-[#828e85]">{label}</p></div>)}
              </div>
              <div className="mt-10 border-t border-[#d9ddd3] pt-7">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9b762f]">Recent listening</p>
                <div className="mt-4 space-y-2">
                  {[["قَ", "Qaf · heavy / Tafkhim", "A sound from the back of the tongue", "Close"], ["كَ", "Kaf · light / Tarqiq", "A small step forward", "Try again"]].map(([letter, label, hint, result]) => <div key={letter} className="flex items-center gap-4 border-b border-[#dfe2da] py-4"><span dir="rtl" className="font-arabic text-[29px] text-[#39645e]">{letter}</span><div className="min-w-0 flex-1"><p className="text-[11px] font-semibold text-[#405b55]">{label}</p><p className="mt-1 text-[10px] text-[#89938b]">{hint}</p></div><span className="rounded-full bg-[#e5e9df] px-3 py-1.5 text-[9px] text-[#657b6e]">{result}</span></div>)}
                </div>
              </div>
              <button onClick={() => setView("path")} className="mt-9 flex min-h-11 items-center gap-2 rounded-full bg-[#1e5252] px-5 text-[11px] font-semibold text-[#f7f3e5]"><ArrowLeft size={14} /> Back to your path</button>
            </div>
          )}

          <footer className="flex items-center justify-between border-t border-[#d9ddd3] px-5 py-5 text-[9px] text-[#9aa39a] sm:px-8 lg:px-12">
            <span>Qul · Listen with care.</span>
            <span className="flex items-center gap-2"><span dir="rtl" className="font-arabic text-[16px] text-[#8c9a8e]">قُلْ</span><span>Hafs ‘an ‘Asim</span></span>
          </footer>
        </div>
      </div>
    </main>
  );
}
