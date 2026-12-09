import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Mic, LineChart, Lock } from "lucide-react";
import { useGetProgress, getGetProgressQueryKey } from "@workspace/api-client-react";
import { useSessionId } from "@/hooks/use-session";

const SOON = [
  ["More letter contrasts", "ص / س, ط / ت, ظ / ذ"],
  ["More tajweed rules", "Ghunnah, madd, qalqalah"],
  ["Personalized pronunciation feedback", "Guidance shaped to your voice"],
  ["Recitation analysis", "Listen across a whole ayah"],
  ["Full 3D animation for all 28 letters", "Expand our 3D ق / ك cutaway to every makhraj"],
  ["Teacher review", "Share a recording with your teacher"],
];

export default function HomePage() {
  const sessionId = useSessionId();
  const { data } = useGetProgress({ sessionId }, { query: { enabled: !!sessionId, queryKey: getGetProgressQueryKey({ sessionId }) } });
  const pct = Math.round(data?.completionPercent ?? 0);
  return (
    <div className="space-y-10">
      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] bg-primary text-primary-foreground p-7 md:p-10">
        <div className="absolute inset-0 girih opacity-60" />
        <div className="absolute -left-10 -bottom-16 font-arabic text-[14rem] leading-none text-primary-foreground/[0.07] select-none" aria-hidden>ق</div>
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">Bismillah · begin gently</p>
          <h1 className="font-display text-4xl md:text-5xl leading-[1.05] mt-4 max-w-md">Keep the heavy heavy, and the light light.</h1>
          <p className="mt-4 text-primary-foreground/80 max-w-md leading-relaxed">
            A quiet place to train <span className="font-arabic text-xl">تَفْخِيم</span> and <span className="font-arabic text-xl">تَرْقِيق</span>, starting with the two sounds most often blurred: <span className="font-arabic text-xl">ق</span> and <span className="font-arabic text-xl">ك</span>.
          </p>
          <div dir="rtl" lang="ar" className="font-arabic text-5xl md:text-6xl mt-6 flex gap-6">
            <span>قَ</span><span className="text-accent">كَ</span>
          </div>
          <Link href="/lesson" data-testid="button-start-practice"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-accent text-accent-foreground pl-6 pr-2 min-h-14 font-semibold active:scale-[0.98] transition">
            Start Heavy & Light Practice
            <span className="grid place-items-center h-10 w-10 rounded-full bg-primary text-primary-foreground"><ArrowRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </motion.section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { href: "/lesson", icon: BookOpen, t: "Lesson", s: data?.lessonCompleted ? "Completed" : "Tafkhim & Tarqiq · 4 min", id: "lesson" },
          { href: "/practice", icon: Mic, t: "Practice", s: "Five guided stages", id: "practice" },
          { href: "/progress", icon: LineChart, t: "Progress", s: data ? `${pct}% of the path` : "Your quiet record", id: "progress" },
        ].map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.07 }}>
            <Link href={c.href} data-testid={`link-quick-${c.id}`} className="flex sm:flex-col items-center sm:items-start gap-4 rounded-2xl bg-card border border-border p-5 min-h-16 hover:border-primary/40 transition">
              <span className="grid place-items-center h-11 w-11 rounded-xl bg-secondary text-primary"><c.icon className="h-5 w-5" /></span>
              <span className="flex-1"><span className="block font-display text-lg">{c.t}</span><span className="block text-sm text-muted-foreground">{c.s}</span></span>
              <ArrowRight className="h-4 w-4 text-muted-foreground sm:hidden" />
            </Link>
          </motion.div>
        ))}
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-2xl">On the path ahead</h2>
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Coming soon</span>
        </div>
        <ul className="grid sm:grid-cols-2 gap-3">
          {SOON.map(([t, s], i) => (
            <li key={t} aria-disabled="true" data-testid={`card-locked-${i}`} className="flex items-center gap-4 rounded-2xl border border-dashed border-border bg-muted/40 p-4 select-none cursor-default">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-background text-muted-foreground shrink-0"><Lock className="h-4 w-4" /></span>
              <span className="flex-1 min-w-0">
                <span className="block font-medium text-foreground/70">{t}</span>
                <span className="block text-xs text-muted-foreground">{s}</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider rounded-full border border-border px-2 py-1 text-muted-foreground shrink-0">Soon</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
