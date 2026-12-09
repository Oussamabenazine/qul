import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Mic, LineChart, Lock } from "lucide-react";
import { useGetProgress, getGetProgressQueryKey } from "@workspace/api-client-react";
import { useSessionId } from "@/hooks/use-session";
import { useLang, ArabicTerm } from "@/lib/i18n";

const SOON_EN: [string, string][] = [
  ["More letter contrasts", "ص / س, ط / ت, ظ / ذ"],
  ["Core tajweed rules", "Ghunnah (الغُنَّة), Madd (المَدّ), Qalqalah (القَلْقَلَة)"],
  ["Guided recitation feedback", "Calm coaching shaped to your voice"],
  ["Full ayah recitation flow", "Practice rhythm and stops across whole verses"],
  ["2D articulation library", "Clear visual tongue & mouth guides for all 28 letters"],
  ["Teacher review", "Share a recording with your Quran teacher"],
];

const SOON_AR: [string, string][] = [
  ["المزيد من الحروف المتقاربة", "ص / س ، ط / ت ، ظ / ذ"],
  ["أحكام التجويد الأساسية", "الغُنَّة، المَدّ، القَلْقَلَة، أحكام النون الساكنة"],
  ["توجيه صوتي مخصّص", "إرشاد هادئ يتكيّف مع صوتك ومخارجك"],
  ["التدريب على الآيات الكاملة", "تطبيق الأحكام والوقف والابتداء في التلاوة"],
  ["مكتبة المخارج الثنائية الأبعاد", "رسوم توضيحية دقيقة وواضحة لجميع الحروف الثمانية والعشرين"],
  ["مراجعة مع المعلم", "مشاركة تسجيلك الصوتي مع معلم قرآن متقن"],
];

export default function HomePage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const sessionId = useSessionId();
  const { data } = useGetProgress(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetProgressQueryKey({ sessionId }) } },
  );
  const pct = Math.round(data?.completionPercent ?? 0);
  const soon = isAr ? SOON_AR : SOON_EN;

  return (
    <div className="space-y-10">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] bg-primary text-primary-foreground p-7 md:p-10"
      >
        <div className="absolute inset-0 girih opacity-60" />
        <div
          className="absolute -left-10 -bottom-16 font-arabic text-[14rem] leading-none text-primary-foreground/[0.07] select-none"
          aria-hidden
        >
          قُلْ
        </div>
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
            {isAr ? "بسم الله · رفيقك اليومي لإتقان التلاوة" : "Bismillah · Recite with confidence"}
          </p>
          <h1 className="font-display text-4xl md:text-5xl leading-[1.12] mt-4 max-w-lg">
            {isAr
              ? "اقرأ القرآن بثقةٍ وطمأنينة، حرفًا بعد حرف."
              : "Practice one sound today. Recite with more confidence tomorrow."}
          </h1>
          <p className="mt-4 text-primary-foreground/85 max-w-lg leading-relaxed">
            {isAr ? (
              <>
                قُلْ يحوّل قواعد <ArabicTerm ar="التَّجْوِيد" inverted /> إلى تدريبٍ صوتيٍّ هادئ ومتكرّر. ابدأ اليوم بأول وحدة تطبيقية: التمييز بين{" "}
                <ArabicTerm ar="التَّفْخِيم" inverted /> و<ArabicTerm ar="التَّرْقِيق" inverted /> في حرفي{" "}
                <span className="font-arabic text-xl font-bold">ق</span> و<span className="font-arabic text-xl font-bold">ك</span>.
              </>
            ) : (
              <>
                Qul turns <ArabicTerm ar="التَّجْوِيد" en="Tajweed" inverted /> rules into calm, repeatable pronunciation practice. Start with your first guided module:{" "}
                <ArabicTerm ar="التَّفْخِيم" en="Tafkhim" inverted /> &amp;{" "}
                <ArabicTerm ar="التَّرْقِيق" en="Tarqiq" inverted /> through{" "}
                <span className="font-arabic text-xl font-bold">ق</span> and <span className="font-arabic text-xl font-bold">ك</span>.
              </>
            )}
          </p>

          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/15 px-3.5 py-1.5 text-xs text-primary-foreground/90">
              {isAr ? "الوحدة الأولى · التَّفْخِيم والتَّرْقِيق (ق / ك)" : "Starter Module 01 · Heavy & Light (ق / ك)"}
            </span>
          </div>

          <Link
            href="/lesson"
            data-testid="button-start-practice"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-accent text-accent-foreground ps-6 pe-2 min-h-14 font-semibold active:scale-[0.98] transition"
          >
            {isAr ? "ابدأ التدريب الآن" : "Let’s practice"}
            <span className="grid place-items-center h-10 w-10 rounded-full bg-primary text-primary-foreground">
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </span>
          </Link>
        </div>
      </motion.section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            href: "/lesson",
            icon: BookOpen,
            t: isAr ? "الدرس" : "Lesson",
            s: data?.lessonCompleted
              ? isAr ? "مكتمل" : "Completed"
              : isAr ? "مخرج ق و ك · ٤ دقائق" : "Makhraj & 2D guide · 4 min",
            id: "lesson",
          },
          {
            href: "/practice",
            icon: Mic,
            t: isAr ? "التدريب" : "Practice",
            s: isAr ? "خمس مراحل صوتية متدرّجة" : "Five guided voice stages",
            id: "practice",
          },
          {
            href: "/progress",
            icon: LineChart,
            t: isAr ? "التقدّم" : "Progress",
            s: data
              ? isAr ? `${pct}٪ من المسار الحالي` : `${pct}% of starter path`
              : isAr ? "سجلّك الهادئ" : "Your quiet record",
            id: "progress",
          },
        ].map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.07 }}
          >
            <Link
              href={c.href}
              data-testid={`link-quick-${c.id}`}
              className="flex sm:flex-col items-center sm:items-start gap-4 rounded-2xl bg-card border border-border p-5 min-h-16 hover:border-primary/40 transition"
            >
              <span className="grid place-items-center h-11 w-11 rounded-xl bg-secondary text-primary">
                <c.icon className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-lg">{c.t}</span>
                <span className="block text-sm text-muted-foreground">{c.s}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-muted-foreground sm:hidden rtl:rotate-180" />
            </Link>
          </motion.div>
        ))}
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-display text-2xl">{isAr ? "في المسار القادم" : "On the path ahead"}</h2>
          <span className="text-xs text-muted-foreground uppercase tracking-widest">
            {isAr ? "قريبًا" : "Coming soon"}
          </span>
        </div>
        <ul className="grid sm:grid-cols-2 gap-3">
          {soon.map(([t, s], i) => (
            <li
              key={t}
              aria-disabled="true"
              data-testid={`card-locked-${i}`}
              className="flex items-center gap-4 rounded-2xl border border-dashed border-border bg-muted/40 p-4 select-none cursor-default"
            >
              <span className="grid place-items-center h-10 w-10 rounded-full bg-background text-muted-foreground shrink-0">
                <Lock className="h-4 w-4" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-medium text-foreground/75">{t}</span>
                <span className="block text-xs text-muted-foreground">{s}</span>
              </span>
              <span className="text-[10px] uppercase tracking-wider rounded-full border border-border px-2 py-1 text-muted-foreground shrink-0">
                {isAr ? "قريبًا" : "Soon"}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
