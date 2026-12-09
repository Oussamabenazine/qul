import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCompleteLesson, getGetProgressQueryKey } from "@workspace/api-client-react";
import { PageTitle } from "@/components/shell";
import { ArticulationGuide, type Letter } from "@/components/articulation";
import { AudioButton } from "@/components/audio-button";
import { useSessionId } from "@/hooks/use-session";
import { useToast } from "@/hooks/use-toast";
import { audioUrl } from "@/lib/session";
import { cn } from "@/lib/utils";

const INFO: Record<Letter, { ar: string; name: string; points: string[] }> = {
  qaf: { ar: "ق", name: "Qaf — heavy", points: ["The very back of the tongue rises to the uvula and soft palate.", "The throat stays open and deep; sound fills the mouth.", "Always pronounced with tafkhim."] },
  kaf: { ar: "ك", name: "Kaf — light", points: ["The tongue touches a little further forward on the soft palate.", "The tongue stays flatter; the back does not swell up.", "Always pronounced with tarqiq — with a light breath."] },
};

export default function LessonPage() {
  const [letter, setLetter] = useState<Letter>("qaf");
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
          { ar: "تَفْخِيم", t: "What is tafkhim?", d: "Heaviness. The back of the tongue lifts, the mouth fills with a full, deep, rounded resonance — like speaking into a dome.", tone: "bg-primary text-primary-foreground" },
          { ar: "تَرْقِيق", t: "What is tarqiq?", d: "Lightness. The tongue stays lower and flatter, the sound is thin, clear and forward — no hollow echo.", tone: "bg-secondary text-secondary-foreground border border-border" },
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
          <h2 className="font-display text-2xl">Where the sound is born</h2>
          <div role="tablist" className="relative flex rounded-full bg-muted p-1">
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
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-6 mt-5 items-center">
          <div className="rounded-2xl bg-background border border-border/60 p-2"><ArticulationGuide letter={letter} /></div>
          <AnimatePresence mode="wait">
            <motion.div key={letter} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }}>
              <div className="flex items-baseline gap-3">
                <span dir="rtl" lang="ar" className={cn("font-arabic text-7xl leading-none", letter === "qaf" ? "text-primary" : "text-accent")}>{info.ar}</span>
                <span className="font-display text-xl">{info.name}</span>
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
