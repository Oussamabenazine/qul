import { useEffect, useState } from "react";
import { useSearch, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Headphones, BookOpenCheck } from "lucide-react";
import { useGetQuranVerse, type DrillType } from "@workspace/api-client-react";
import { PageTitle } from "@/components/shell";
import { AudioButton } from "@/components/audio-button";
import { Recorder } from "@/components/recorder";
import { RatingBar } from "@/components/rating";
import { useSessionId } from "@/hooks/use-session";
import { audioUrl } from "@/lib/session";
import { cn } from "@/lib/utils";

type Item = { key: string; drillType: DrillType; arabic: string; label: string; audio: string; note: string; heavy?: boolean; display?: React.ReactNode };
type Stage = { id: string; n: string; title: string; ar: string; intro: string; items: Item[] };

const STAGES: Stage[] = [
  { id: "letter", n: "Letter Practice", title: "One sound at a time", ar: "حُرُوف", intro: "Listen to the model, record yourself, then compare.", items: [
    { key: "qaf", drillType: "letter_qaf", arabic: "قَ", label: "Qa — heavy", audio: "qaf.mp3", heavy: true, note: "Lift the back of the tongue to the uvula. Let the mouth fill." },
    { key: "kaf", drillType: "letter_kaf", arabic: "كَ", label: "Ka — light", audio: "kaf.mp3", note: "Touch slightly forward on the soft palate. Thin and clear, with a breath." },
  ]},
  { id: "slow", n: "Slow Drill", title: "Slowly, deliberately", ar: "بِتَأَنٍّ", intro: "Stretch each sound. Feel exactly where the tongue meets the palate.", items: [
    { key: "qaf_slow", drillType: "slow_drill", arabic: "قَ", label: "Qa — slow", audio: "qaf-slow.mp3", heavy: true, note: "Hold the deep position a moment before releasing." },
    { key: "kaf_slow", drillType: "slow_drill", arabic: "كَ", label: "Ka — slow", audio: "kaf-slow.mp3", note: "Keep the tongue flat; let the air escape softly." },
  ]},
  { id: "alternation", n: "Alternation Drill", title: "Heavy, light, heavy, light", ar: "تَنَاوُب", intro: "Switch smoothly between the two without letting them blur.", items: [
    { key: "alternation_qaf_kaf", drillType: "alternation_drill", arabic: "قَ — كَ — قَ — كَ", label: "Qa — Ka — Qa — Ka", audio: "alternation.mp3", note: "The jaw stays relaxed. Only the tongue travels back and forward.",
      display: <><span className="text-primary">قَ</span> — <span className="text-accent">كَ</span> — <span className="text-primary">قَ</span> — <span className="text-accent">كَ</span></> },
  ]},
  { id: "word", n: "Word Drill", title: "One sound changes the meaning", ar: "كَلِمَات", intro: "A heart and a dog differ by a single letter. Pronunciation carries meaning.", items: [
    { key: "qalb", drillType: "word_drill", arabic: "قَلْب", label: "Qalb — heart", audio: "qalb.mp3", heavy: true, note: "Heavy ق: deep and full. This is the heart." },
    { key: "kalb", drillType: "word_drill", arabic: "كَلْب", label: "Kalb — dog", audio: "kalb.mp3", note: "Light ك: thin and forward. Say it wrong, and the heart becomes a dog." },
  ]},
  { id: "quran", n: "Quranic Application", title: "In the words of the Quran", ar: "تَطْبِيق", intro: "Surah Al-Kafirun, 109:1 — heavy ق in قُلْ, light ك in الْكَافِرُونَ.", items: [
    { key: "surah_kafirun_1", drillType: "quran_example", arabic: "قُلْ يَا أَيُّهَا الْكَافِرُونَ", label: "Al-Kafirun · 109:1", audio: "quran-example.mp3", note: "Begin deep with قُلْ, then lighten for the ك of الْكَافِرُونَ.",
      display: <><span className="text-primary underline decoration-2 underline-offset-[14px]">قُ</span>لْ يَا أَيُّهَا الْ<span className="text-accent underline decoration-2 underline-offset-[14px]">كَ</span>افِرُونَ</> },
  ]},
];

function stageFromParam(d: string | null): number {
  if (!d) return 0;
  const s = d.toLowerCase();
  if (s.includes("quran") || s.includes("kafirun")) return 4;
  if (s.includes("word") || s.includes("qalb") || s.includes("kalb")) return 3;
  if (s.includes("altern")) return 2;
  if (s.includes("slow")) return 1;
  return 0;
}
function itemFromParam(d: string | null) { return d && /kaf(?!ir)|kalb/i.test(d) && !/altern/i.test(d) ? 1 : 0; }

export default function PracticePage() {
  const search = useSearch();
  const [, nav] = useLocation();
  const drillParam = new URLSearchParams(search).get("drill");
  const sessionId = useSessionId();
  const [stage, setStage] = useState(() => stageFromParam(drillParam));
  const [itemIdx, setItemIdx] = useState(() => itemFromParam(drillParam));
  const [dir, setDir] = useState(1);
  const { data: quranVerse } = useGetQuranVerse({ verseKey: "109:1" });

  useEffect(() => { setStage(stageFromParam(drillParam)); setItemIdx(itemFromParam(drillParam)); }, [drillParam]);

  const s = STAGES[stage];
  const item = s.items[Math.min(itemIdx, s.items.length - 1)];

  const go = (i: number) => {
    if (i < 0 || i >= STAGES.length) return;
    setDir(i > stage ? 1 : -1); setStage(i); setItemIdx(0);
    nav(`/practice?drill=${STAGES[i].id}`, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <PageTitle eyebrow={`Stage ${stage + 1} of ${STAGES.length}`} title="Practice: ق / ك" arabic="تَدْرِيب" />

      <div className="flex gap-1.5 mb-6" role="tablist">
        {STAGES.map((st, i) => (
          <button key={st.id} onClick={() => go(i)} data-testid={`button-stage-${st.id}`} aria-label={st.n} aria-selected={i === stage}
            className="flex-1 min-h-11 flex flex-col justify-end gap-1.5 group">
            <span className={cn("text-[10px] font-medium text-left truncate hidden sm:block", i === stage ? "text-primary" : "text-muted-foreground")}>{st.n}</span>
            <span className="h-1.5 rounded-full bg-muted overflow-hidden">
              <motion.span className="block h-full bg-primary rounded-full" initial={false} animate={{ scaleX: i <= stage ? 1 : 0 }} style={{ originX: 0 }} transition={{ duration: 0.5 }} />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" custom={dir}>
        <motion.div key={s.id} custom={dir} initial={{ opacity: 0, x: 30 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 * dir }} transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}>
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">{s.n}</p>
              <h2 className="font-display text-2xl mt-1">{s.title}</h2>
              <p className="text-sm text-muted-foreground mt-1">{s.intro}</p>
            </div>
            <span dir="rtl" lang="ar" className="font-arabic text-2xl text-muted-foreground hidden sm:block">{s.ar}</span>
          </div>

          {s.items.length > 1 && (
            <div className="grid grid-cols-2 gap-2 mb-4">
              {s.items.map((it, i) => (
                <button key={it.key} onClick={() => setItemIdx(i)} data-testid={`button-item-${it.key}`}
                  className={cn("rounded-2xl border min-h-14 px-4 flex items-center justify-between transition",
                    i === itemIdx ? (it.heavy ? "bg-primary text-primary-foreground border-primary" : "bg-accent text-accent-foreground border-accent") : "bg-card border-border")}>
                  <span className="text-sm font-medium">{it.heavy ? "Heavy" : "Light"}</span>
                  <span dir="rtl" lang="ar" className="font-arabic text-2xl">{it.arabic}</span>
                </button>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div key={item.key} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.25 }}
              className="rounded-[2rem] bg-card border border-border overflow-hidden">
              <div className={cn("relative px-6 py-10 text-center", item.drillType === "alternation_drill" || item.drillType === "quran_example" ? "bg-secondary/60" : item.heavy ? "bg-primary/[0.06]" : "bg-accent/10")}>
                <div className="absolute inset-0 girih opacity-30" />
                <p dir="rtl" lang="ar" data-testid={`text-arabic-${item.key}`}
                  className={cn("relative font-arabic leading-[1.6]", item.arabic.length > 12 ? "text-4xl md:text-5xl" : "text-7xl md:text-8xl", !item.display && (item.heavy ? "text-primary" : "text-accent"))}>
                  {item.display ?? item.arabic}
                </p>
                <p className="relative mt-2 text-sm font-medium text-muted-foreground">{item.label}</p>
                {item.drillType === "quran_example" && quranVerse && (
                  <div className="relative mt-3 inline-flex flex-col items-center gap-1">
                    <p className="text-xs italic text-muted-foreground">“{quranVerse.translation}”</p>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-background/80 border border-border/70 px-3 py-1 text-[11px] text-muted-foreground">
                      <BookOpenCheck className="h-3 w-3 text-primary" />
                      {quranVerse.surahName} {quranVerse.verseKey} · Juz {quranVerse.juzNumber} · Page {quranVerse.pageNumber} · {quranVerse.source}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5 space-y-5">
                <p className="text-sm leading-relaxed flex gap-2"><Headphones className="h-4 w-4 mt-0.5 text-accent shrink-0" />{item.note}</p>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">1 · Listen</p>
                  <AudioButton src={audioUrl(item.audio)} label="Play model recitation" testId={`button-play-model-${item.key}`} className="w-full" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">2 · Record & compare</p>
                  <Recorder resetKey={item.key} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">3 · Rate yourself</p>
                  <RatingBar sessionId={sessionId} drillType={item.drillType} itemKey={item.key} arabicText={item.arabic} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between gap-3 mt-6">
        <button onClick={() => go(stage - 1)} disabled={stage === 0} data-testid="button-prev-stage"
          className="flex items-center gap-2 rounded-full border border-border bg-card px-5 min-h-12 text-sm font-medium disabled:opacity-40">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        {stage < STAGES.length - 1 ? (
          <button onClick={() => go(stage + 1)} data-testid="button-next-stage" className="flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold">
            {STAGES[stage + 1].n} <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button onClick={() => nav("/progress")} data-testid="button-see-progress" className="flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold">
            See progress <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
