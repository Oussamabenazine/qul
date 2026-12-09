import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, BookMarked, ExternalLink, Box, Layers } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCompleteLesson, getGetProgressQueryKey } from "@workspace/api-client-react";
import { PageTitle } from "@/components/shell";
import { ArticulationGuide, type Letter } from "@/components/articulation";
import { Articulation3D } from "@/components/articulation-3d";
import { AudioButton } from "@/components/audio-button";
import { useSessionId } from "@/hooks/use-session";
import { useToast } from "@/hooks/use-toast";
import { audioUrl } from "@/lib/session";
import { cn } from "@/lib/utils";

const INFO: Record<Letter, { ar: string; name: string; makhrajAr: string; points: string[] }> = {
  qaf: {
    ar: "ق",
    name: "Qaf — heavy (Tafkhim)",
    makhrajAr: "أَقْصَى اللِّسَانِ مَعَ الحَنَكِ الأَعْلَى اللَّحْمِيّ",
    points: [
      "The deepest back of the tongue (aqsa al-lisan) rises to the soft palate and uvula.",
      "The throat stays open and deep; resonance fills the mouth cavity (saman).",
      "One of the seven always-heavy isti'la letters (خُصَّ ضَغْطٍ قِظْ).",
    ],
  },
  kaf: {
    ar: "ك",
    name: "Kaf — light (Tarqiq)",
    makhrajAr: "أَقْصَى اللِّسَانِ أَسْفَلَ مَخْرَجِ القَافِ قَلِيلًا",
    points: [
      "Articulated slightly forward and lower than ق, where the soft and hard palate meet.",
      "The tongue stays flatter (istifal); sound stays thin and clear without hollow echo.",
      "Always pronounced with tarqiq, finishing with a light, natural breath (hams).",
    ],
  },
};

const TAFKHIM_LEVELS = [
  { rank: "1st", label: "Fatha + Alif", ar: "قَالَ", note: "Strongest fullness" },
  { rank: "2nd", label: "Fatha alone", ar: "خَلَقَكُمْ", note: "Clear open heaviness" },
  { rank: "3rd", label: "Damma", ar: "يَقُولُ", note: "Rounded heaviness" },
  { rank: "4th", label: "Sukun", ar: "اقْرَأْ", note: "Heavy with qalqalah" },
  { rank: "5th", label: "Kasra", ar: "قِيلَ", note: "Lightest heavy degree" },
];

const QAF_CITATIONS = [
  {
    book: "Ghayat al-Murid fi Ilm al-Tajwid",
    bookAr: "غاية المريد في علم التجويد",
    author: "Atiyya Qabil Nasr",
    ref: "Vol. 1, pp. 157–158",
    summary: "Defines Tafkhim (saman filling the mouth with echo), Tarqiq (nuhul), the seven isti'la letters, and Ibn al-Jazari's five levels of Tafkhim.",
    url: "https://qaf.ai/passages/afab1195-7701-5ded-a4b3-2a9a20cd21b6",
  },
  {
    book: "Ghayat al-Murid fi Ilm al-Tajwid",
    bookAr: "غاية المريد في علم التجويد",
    author: "Atiyya Qabil Nasr",
    ref: "Vol. 1, pp. 128–129",
    summary: "Establishes ق and ك as two distinct articulation points along the back of the tongue (aqsa al-lisan), with ك slightly forward toward the middle.",
    url: "https://qaf.ai/passages/4627e81a-2c25-522b-b6da-94495cf5218c",
  },
  {
    book: "Sharh Tayyibat al-Nashr",
    bookAr: "شرح طيبة النشر",
    author: "Muhibb al-Din al-Nuwayri",
    ref: "Vol. 1, p. 231",
    summary: "Classifies ق and ك as the two lahawiyyah (uvular/velar) letters adjacent to the uvula (al-lahat) between the mouth and throat.",
    url: "https://qaf.ai/passages/668f3abb-5344-56d9-8e8d-542ce6cbcd8b",
  },
];

export default function LessonPage() {
  const [letter, setLetter] = useState<Letter>("qaf");
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");
  const sessionId = useSessionId();
  const qc = useQueryClient();
  const [, nav] = useLocation();
  const { toast } = useToast();
  const complete = useCompleteLesson();
  const info = INFO[letter];

  const finish = () => complete.mutate({ data: { sessionId } }, {
    onSuccess: () => { qc.invalidateQueries({ queryKey: getGetProgressQueryKey({ sessionId }) }); nav("/practice"); },
    onError: () => toast({ title: "Couldn't mark the lesson complete", description: "Please try again in a moment." }),
  });

  return (
    <div>
      <PageTitle eyebrow="Lesson one" title="Tafkhim & Tarqiq" arabic="تَفْخِيم">
        Some letters are spoken full and heavy; others thin and light. Keeping them apart protects the meaning of the words.
      </PageTitle>

      <div className="grid md:grid-cols-2 gap-4 mb-10">
        {[
          { ar: "تَفْخِيم", t: "What is tafkhim?", d: "Heaviness (تَسْمِين). The back of the tongue lifts, and fullness enters the body of the letter so the mouth fills with its resonance.", tone: "bg-primary text-primary-foreground" },
          { ar: "تَرْقِيق", t: "What is tarqiq?", d: "Lightness (تَنْحِيف). The tongue stays lower and flatter so the sound remains thin, clear, and forward without filling the mouth with echo.", tone: "bg-secondary text-secondary-foreground border border-border" },
        ].map((c, i) => (
          <motion.div key={c.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }} className={cn("rounded-3xl p-6", c.tone)}>
            <p dir="rtl" lang="ar" className="font-arabic text-4xl">{c.ar}</p>
            <h2 className="font-display text-xl mt-3">{c.t}</h2>
            <p className="mt-2 text-sm leading-relaxed opacity-85">{c.d}</p>
          </motion.div>
        ))}
      </div>

      <section className="rounded-[2rem] bg-card border border-border p-5 md:p-7">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="font-display text-2xl">Where the sound is born</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Toggle between heavy ق and light ك, or switch between 3D cutaway and 2D diagram.</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div role="tablist" aria-label="View mode" className="flex rounded-full bg-muted p-1">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "3d"}
                onClick={() => setViewMode("3d")}
                data-testid="button-view-3d"
                className={cn(
                  "px-3.5 min-h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition",
                  viewMode === "3d" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground",
                )}
              >
                <Box className="h-3.5 w-3.5" /> 3D Model
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "2d"}
                onClick={() => setViewMode("2d")}
                data-testid="button-view-2d"
                className={cn(
                  "px-3.5 min-h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition",
                  viewMode === "2d" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground",
                )}
              >
                <Layers className="h-3.5 w-3.5" /> 2D Guide
              </button>
            </div>

            <div role="tablist" aria-label="Select letter" className="relative flex rounded-full bg-muted p-1">
              {(["qaf", "kaf"] as Letter[]).map((l) => (
                <button key={l} role="tab" aria-selected={letter === l} onClick={() => setLetter(l)} data-testid={`button-toggle-${l}`}
                  className={cn("relative px-5 min-h-11 rounded-full text-sm font-medium flex items-center gap-2", letter === l ? "text-primary-foreground" : "text-muted-foreground")}>
                  {letter === l && <motion.span layoutId="lettertab" className={cn("absolute inset-0 rounded-full", l === "qaf" ? "bg-primary" : "bg-accent")} transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                  <span className={cn("relative font-arabic text-2xl leading-none", letter === l && l === "kaf" && "text-accent-foreground")}>{INFO[l].ar}</span>
                  <span className={cn("relative", letter === l && l === "kaf" && "text-accent-foreground")}>{l === "qaf" ? "Heavy" : "Light"}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-[1.2fr_1fr] gap-6 mt-5 items-center">
          <div className="rounded-2xl bg-background border border-border/60 p-3">
            {viewMode === "3d" ? <Articulation3D letter={letter} /> : <ArticulationGuide letter={letter} />}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={letter} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }}>
              <div className="flex items-baseline gap-3">
                <span dir="rtl" lang="ar" className={cn("font-arabic text-7xl leading-none", letter === "qaf" ? "text-primary" : "text-accent")}>{info.ar}</span>
                <div>
                  <span className="font-display text-xl block">{info.name}</span>
                  <span dir="rtl" lang="ar" className="font-arabic text-sm text-muted-foreground block mt-0.5">{info.makhrajAr}</span>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {info.points.map((p) => <li key={p} className="flex gap-2 text-sm leading-relaxed"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />{p}</li>)}
              </ul>
              <div className="grid grid-cols-2 gap-2 mt-5">
                <AudioButton src={audioUrl("qaf.mp3")} label="Hear قَ" testId="button-play-lesson-qaf" variant={letter === "qaf" ? "primary" : "soft"} />
                <AudioButton src={audioUrl("kaf.mp3")} label="Hear كَ" testId="button-play-lesson-kaf" variant={letter === "kaf" ? "primary" : "soft"} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="mt-8 rounded-[2rem] bg-card border border-border p-5 md:p-7 space-y-6">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold inline-flex items-center gap-1.5">
              <BookMarked className="h-3.5 w-3.5" /> Classical Tajweed Grounding
            </p>
            <h2 className="font-display text-2xl mt-1">Five Levels of Tafkhim for ق</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Per Imam Ibn al-Jazari, heavy letters remain heavy on every vowel, strongest before an alif and gentlest on a kasra.
            </p>
          </div>
          <span dir="rtl" lang="ar" className="font-arabic text-xl text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
            خُصَّ ضَغْطٍ قِظْ
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {TAFKHIM_LEVELS.map((lvl) => (
            <div key={lvl.rank} className="rounded-2xl bg-background border border-border/70 p-3.5 text-center">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">{lvl.rank}</span>
              <p dir="rtl" lang="ar" className="font-arabic text-2xl text-primary mt-1">{lvl.ar}</p>
              <p className="text-xs font-medium mt-1">{lvl.label}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{lvl.note}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-border/70">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Verified Scholarly Sources via Qaf</p>
          <div className="grid md:grid-cols-3 gap-3">
            {QAF_CITATIONS.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-background border border-border/70 p-4 hover:border-primary/40 transition flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p dir="rtl" lang="ar" className="font-arabic text-base text-primary">{src.bookAr}</p>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary shrink-0 mt-1" />
                  </div>
                  <p className="text-xs font-medium text-foreground mt-0.5">{src.book}</p>
                  <p className="text-[11px] text-muted-foreground">{src.author} · {src.ref}</p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{src.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-10 flex flex-col items-center text-center">
        <p className="text-muted-foreground text-sm max-w-sm">Toggle a few times and feel it in your own mouth: back and deep for <span className="font-arabic text-lg">ق</span>, a touch forward and light for <span className="font-arabic text-lg">ك</span>.</p>
        <button onClick={finish} disabled={complete.isPending || !sessionId} data-testid="button-complete-lesson"
          className="mt-5 inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 min-h-14 font-semibold disabled:opacity-60 active:scale-[0.98] transition">
          <Check className="h-4 w-4" /> {complete.isPending ? "Saving…" : "Complete lesson & practice"} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
