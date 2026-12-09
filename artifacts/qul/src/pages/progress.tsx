import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check, RotateCcw, Circle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { useGetProgress, useResetProgress, getGetProgressQueryKey, type PracticedItemSummary } from "@workspace/api-client-react";
import { PageTitle } from "@/components/shell";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useSessionId } from "@/hooks/use-session";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const DRILLS: [string, string][] = [["letter_qaf", "Letter ق"], ["letter_kaf", "Letter ك"], ["slow_drill", "Slow drill"], ["alternation_drill", "Alternation"], ["word_drill", "Word pair"], ["quran_example", "Quranic example"]];

function ItemRow({ it }: { it: PracticedItemSummary }) {
  const ratio = it.attemptsCount ? it.closeCount / it.attemptsCount : 0;
  return (
    <div className="flex items-center gap-4 py-3" data-testid={`row-item-${it.itemKey}`}>
      <span dir="rtl" lang="ar" className="font-arabic text-3xl w-16 text-center text-primary">{it.arabicText}</span>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between text-sm"><span className="font-medium truncate">{it.label}</span><span className="text-muted-foreground shrink-0">{it.closeCount}/{it.attemptsCount} close</span></div>
        <div className="h-1.5 rounded-full bg-muted mt-2 overflow-hidden"><motion.div className="h-full bg-primary rounded-full" initial={{ scaleX: 0 }} animate={{ scaleX: ratio }} style={{ originX: 0 }} transition={{ duration: 0.8 }} /></div>
      </div>
    </div>
  );
}

export default function ProgressPage() {
  const sessionId = useSessionId();
  const qc = useQueryClient();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const { data, isLoading, isError, refetch } = useGetProgress({ sessionId }, { query: { enabled: !!sessionId, queryKey: getGetProgressQueryKey({ sessionId }) } });
  const reset = useResetProgress();

  const doReset = () => reset.mutate({ params: { sessionId } }, {
    onSuccess: () => { qc.invalidateQueries({ queryKey: getGetProgressQueryKey({ sessionId }) }); setOpen(false); toast({ title: "Progress cleared", description: "A fresh start." }); },
    onError: () => toast({ title: "Couldn't reset progress", description: "Please try again." }),
  });

  if (isLoading || !sessionId) return (
    <div className="space-y-4"><Skeleton className="h-10 w-48" /><Skeleton className="h-40 rounded-[2rem]" /><Skeleton className="h-28 rounded-3xl" /><Skeleton className="h-28 rounded-3xl" /></div>
  );
  if (isError || !data) return (
    <div className="rounded-3xl border border-border bg-card p-8 text-center">
      <p className="font-display text-xl">Your progress couldn't load</p>
      <p className="text-sm text-muted-foreground mt-1">Nothing is lost. Check your connection and try again.</p>
      <button onClick={() => refetch()} data-testid="button-retry-progress" className="mt-4 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold">Retry</button>
    </div>
  );

  const pct = Math.max(0, Math.min(100, Math.round(data.completionPercent)));
  const rec = data.nextRecommendedDrill;
  const C = 2 * Math.PI * 52;

  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Your record" title="Progress" arabic="تَقَدُّم" />

      <section className="rounded-[2rem] bg-primary text-primary-foreground p-6 flex items-center gap-6 relative overflow-hidden">
        <div className="absolute inset-0 girih opacity-40" />
        <svg viewBox="0 0 120 120" className="relative h-28 w-28 shrink-0 -rotate-90">
          <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="8" />
          <motion.circle cx="60" cy="60" r="52" fill="none" stroke="hsl(var(--accent))" strokeWidth="8" strokeLinecap="round" strokeDasharray={C}
            initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - pct / 100) }} transition={{ duration: 1.1, ease: "easeOut" }} />
        </svg>
        <div className="relative">
          <p className="font-display text-4xl" data-testid="text-completion">{pct}%</p>
          <p className="text-sm text-primary-foreground/75">of the ق / ك path</p>
          <p className="text-sm mt-2" data-testid="text-attempts">{data.totalAttempts} attempts · {data.closeAttempts} rated close</p>
        </div>
      </section>

      <section className="rounded-3xl border border-accent/50 bg-accent/10 p-5">
        <p className="text-xs uppercase tracking-[0.18em] text-accent font-semibold">Next, insha'Allah</p>
        <div className="flex items-center justify-between gap-4 mt-2">
          <div className="min-w-0">
            <p className="font-display text-xl" data-testid="text-next-drill">{rec.title}</p>
            <p className="text-sm text-muted-foreground mt-1">{rec.reason}</p>
          </div>
          <span dir="rtl" lang="ar" className="font-arabic text-3xl text-primary shrink-0">{rec.arabicPrompt}</span>
        </div>
        <Link href={rec.route || "/practice"} data-testid="button-next-drill" className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold">
          Continue <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <section className="rounded-3xl bg-card border border-border p-5">
        <h2 className="font-display text-lg mb-3">The path</h2>
        <ul className="space-y-2">
          <li className="flex items-center gap-3 text-sm" data-testid="status-lesson">
            {data.lessonCompleted ? <Check className="h-4 w-4 text-primary" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
            <span className={cn(!data.lessonCompleted && "text-muted-foreground")}>Lesson: Tafkhim & Tarqiq</span>
            {!data.lessonCompleted && <Link href="/lesson" data-testid="link-open-lesson" className="ml-auto text-primary font-medium">Open</Link>}
          </li>
          {DRILLS.map(([k, l]) => {
            const done = data.drillsCompleted.includes(k);
            return (
              <li key={k} className="flex items-center gap-3 text-sm" data-testid={`status-drill-${k}`}>
                {done ? <Check className="h-4 w-4 text-primary" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
                <span className={cn(!done && "text-muted-foreground")}>{l}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        {[{ t: "Sounds practiced", items: data.soundsPracticed, empty: "قَ  كَ" }, { t: "Words practiced", items: data.wordsPracticed, empty: "قَلْب  كَلْب" }].map((g) => (
          <section key={g.t} className="rounded-3xl bg-card border border-border p-5">
            <h2 className="font-display text-lg">{g.t}</h2>
            {g.items.length ? <div className="divide-y divide-border">{g.items.map((it) => <ItemRow key={it.itemKey} it={it} />)}</div> : (
              <div className="py-6 text-center"><p dir="rtl" className="font-arabic text-3xl text-muted-foreground/50">{g.empty}</p><p className="text-sm text-muted-foreground mt-2">Not yet practiced.</p></div>
            )}
          </section>
        ))}
      </div>

      <section className="rounded-3xl bg-card border border-border p-5">
        <h2 className="font-display text-lg mb-2">Recent attempts</h2>
        {data.recentAttempts.length ? (
          <ul className="divide-y divide-border">
            {data.recentAttempts.slice(0, 8).map((a) => (
              <li key={a.id} className="flex items-center gap-3 py-3" data-testid={`row-attempt-${a.id}`}>
                <span dir="rtl" lang="ar" className="font-arabic text-xl flex-1 truncate">{a.arabicText}</span>
                <span className={cn("text-xs rounded-full px-2.5 py-1", a.rating === "close" ? "bg-primary/10 text-primary" : "bg-accent/15 text-foreground")}>{a.rating === "close" ? "Close" : "More practice"}</span>
                <span className="text-xs text-muted-foreground w-24 text-right">{formatDistanceToNow(new Date(a.createdAt), { addSuffix: true })}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-6 text-center text-sm text-muted-foreground">
            Your attempts will appear here, quietly.
            <div><Link href="/practice" data-testid="link-begin-practice" className="inline-block mt-3 text-primary font-medium">Begin practice</Link></div>
          </div>
        )}
      </section>

      <div className="text-center pt-2">
        <button onClick={() => setOpen(true)} data-testid="button-reset-progress" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive min-h-11 px-4">
          <RotateCcw className="h-4 w-4" /> Reset progress
        </button>
      </div>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">Start again from the beginning?</AlertDialogTitle>
            <AlertDialogDescription>This clears your lesson status, ratings and attempts on this device. It cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-reset" className="rounded-full">Keep progress</AlertDialogCancel>
            <AlertDialogAction data-testid="button-confirm-reset" onClick={(e) => { e.preventDefault(); doReset(); }} disabled={reset.isPending} className="rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {reset.isPending ? "Resetting…" : "Reset"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
