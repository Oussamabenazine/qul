import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check, RotateCcw, Circle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { useGetProgress, useResetProgress, getGetProgressQueryKey, type PracticedItemSummary } from "@workspace/api-client-react";
import { Skeleton } from "@workspace/qul-design-system/components/ui/skeleton";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@workspace/qul-design-system/components/ui/alert-dialog";
import { useToast } from "@workspace/qul-design-system/hooks/use-toast";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { PageTitle } from "@/components/shell";
import { useSessionId } from "@/hooks/use-session";
import { useLang } from "@/lib/i18n";
import { HAFS_UNITS } from "@/data/hafs-curriculum";

const DRILLS: [string, string, string][] = [
  ["letter_qaf", "Letter ق", "نطق حرف القاف (ق)"],
  ["letter_kaf", "Letter ك", "نطق حرف الكاف (ك)"],
  ["slow_drill", "Slow drill", "التدريب البطيء"],
  ["alternation_drill", "Alternation", "التناوب (ق / ك)"],
  ["word_drill", "Word pair", "الكلمات المتقابلة (قَلْب / كَلْب)"],
  ["quran_example", "Quranic example", "التطبيق القرآني"],
];

function ItemRow({ it, isAr }: { it: PracticedItemSummary; isAr: boolean }) {
  const ratio = it.attemptsCount ? it.closeCount / it.attemptsCount : 0;
  const pct = Math.round(ratio * 100);
  return (
    <div className="flex items-center gap-4 py-3" data-testid={`row-item-${it.itemKey}`}>
      <span dir="rtl" lang="ar" className="font-arabic text-3xl w-16 text-center text-primary">{it.arabicText}</span>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between text-sm">
          <span className="font-medium truncate">{it.label}</span>
          <span className="text-muted-foreground shrink-0">
            {isAr ? `${it.closeCount}/${it.attemptsCount} قريب` : `${it.closeCount}/${it.attemptsCount} close`}
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={isAr ? `نسبة إتقان ${it.label}` : `${it.label} progress`}
          className="h-1.5 rounded-full bg-muted mt-2 overflow-hidden"
        >
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: ratio }}
            style={{ originX: isAr ? 1 : 0 }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ProgressPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const sessionId = useSessionId();
  const qc = useQueryClient();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const { data, isLoading, isError, refetch } = useGetProgress(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetProgressQueryKey({ sessionId }) } },
  );
  const reset = useResetProgress();

  const doReset = () =>
    reset.mutate(
      { params: { sessionId } },
      {
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: getGetProgressQueryKey({ sessionId }) });
          setOpen(false);
          toast({
            title: isAr ? "تم مسح التقدّم" : "Progress cleared",
            description: isAr ? "بداية جديدة وهادئة." : "A fresh start.",
          });
        },
        onError: () =>
          toast({
            title: isAr ? "تعذّر إعادة التعيين" : "Couldn't reset progress",
            description: isAr ? "يرجى المحاولة مجددًا." : "Please try again.",
          }),
      },
    );

  if (isLoading || !sessionId) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-40 rounded-[2rem]" />
        <Skeleton className="h-28 rounded-3xl" />
        <Skeleton className="h-28 rounded-3xl" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="rounded-3xl border border-border bg-card p-8 text-center">
        <p className="font-display text-xl">{isAr ? "تعذّر تحميل سجلّ التقدّم" : "Your progress couldn't load"}</p>
        <p className="text-sm text-muted-foreground mt-1">
          {isAr ? "لم يضع شيء. تحقق من الاتصال وحاول مجددًا." : "Nothing is lost. Check your connection and try again."}
        </p>
        <button
          onClick={() => refetch()}
          data-testid="button-retry-progress"
          className="mt-4 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold"
        >
          {isAr ? "إعادة المحاولة" : "Retry"}
        </button>
      </div>
    );
  }

  const pct = Math.max(0, Math.min(100, Math.round(data.completionPercent)));
  const rec = data.nextRecommendedDrill;
  const C = 2 * Math.PI * 52;
  const practicedChapters = data.chapterProgress.filter((chapter) => chapter.attemptsCount > 0).length;
  const chapterCoverage = Math.round((practicedChapters / HAFS_UNITS.length) * 100);
  const chapterProgressById = new Map<string, (typeof data.chapterProgress)[number]>(
    data.chapterProgress.map((chapter) => [chapter.unitId, chapter]),
  );

  return (
    <div className="space-y-6">
      <PageTitle
        eyebrow={isAr ? "سجلّك الشخصي" : "Your record"}
        title={isAr ? "التقدّم" : "Progress"}
        arabic="تَقَدُّم"
      />

      <section className="rounded-[2rem] bg-primary text-primary-foreground p-6 flex items-center gap-6 relative overflow-hidden">
        <div
          role="progressbar"
          aria-valuenow={chapterCoverage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={isAr ? "نسبة فصول التجويد التي تدربت عليها" : "Tajweed chapters practiced"}
          className="relative h-28 w-28 shrink-0"
        >
          <svg viewBox="0 0 120 120" className="h-28 w-28 -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="8" />
            <motion.circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="hsl(var(--accent))"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={C}
              initial={{ strokeDashoffset: C }}
              animate={{ strokeDashoffset: C * (1 - chapterCoverage / 100) }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            />
          </svg>
        </div>
        <div className="relative">
          <p className="font-display text-4xl" data-testid="text-chapter-coverage">{practicedChapters}/9</p>
          <p className="text-sm text-primary-foreground/75">
            {isAr ? "فصول تدربت عليها" : "chapters practiced"}
          </p>
          <p className="text-sm mt-2" data-testid="text-attempts">
            {isAr
              ? `${data.totalAttempts} محاولة · ${data.closeAttempts} قيّمتها بأنها واضحة`
              : `${data.totalAttempts} attempts · ${data.closeAttempts} rated clear`}
          </p>
        </div>
      </section>

      <section className="rounded-3xl bg-card border border-border p-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
          <div>
            <h2 className="font-display text-lg">{isAr ? "تقدّم فصول التجويد" : "Tajweed chapter progress"}</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {isAr ? "عدد المحاولات وآخر تقييم ذاتي لكل فصل." : "Attempt counts and your latest self-rating for each chapter."}
            </p>
          </div>
          <Link href="/lesson" className="text-sm font-medium text-primary shrink-0">
            {isAr ? "استكشاف الفصول" : "Explore chapters"}
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {HAFS_UNITS.map((unit) => {
            const chapter = chapterProgressById.get(unit.id);
            const count = chapter?.attemptsCount ?? 0;
            const rating = chapter?.lastRating;
            return (
              <li key={unit.id} className="flex items-center gap-3 py-3" data-testid={`progress-chapter-${unit.id}`}>
                <span className="grid place-items-center rounded-xl bg-secondary text-secondary-foreground font-mono text-xs w-10 h-10 shrink-0">
                  {unit.number}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm leading-snug">{isAr ? unit.titleAr : unit.titleEn}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {isAr
                      ? `${count} ${count === 1 ? "محاولة" : "محاولات"}`
                      : `${count} ${count === 1 ? "attempt" : "attempts"}`}
                  </p>
                </div>
                <span className={cn(
                  "text-xs rounded-full px-2.5 py-1 shrink-0",
                  rating === "close"
                    ? "bg-primary/10 text-primary"
                    : rating === "need_more_practice"
                      ? "bg-accent/20 text-foreground"
                      : "bg-muted text-muted-foreground",
                )}>
                  {rating === "close"
                    ? isAr ? "واضح" : "Clear"
                    : rating === "need_more_practice"
                      ? isAr ? "إعادة تدريب" : "Practice again"
                      : isAr ? "لم يبدأ" : "Not started"}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <details className="rounded-3xl border border-border bg-card">
        <summary className="cursor-pointer list-none p-5 flex items-center justify-between gap-4">
          <span>
            <span className="block font-display text-lg">{isAr ? "مثال اختياري: ق / ك" : "Optional example: ق / ك"}</span>
            <span className="block text-sm text-muted-foreground mt-1">
              {isAr ? "تفاصيل تقدم التدريب التمهيدي" : "Starter drill progress details"}
            </span>
          </span>
          <span className="text-sm text-primary font-medium">{isAr ? "عرض" : "View"}</span>
        </summary>
        <div className="space-y-6 px-5 pb-5">
      <section className="rounded-3xl border border-accent/50 bg-accent/10 p-5">
        <p className={cn("text-xs text-primary font-semibold", !isAr && "uppercase tracking-[0.18em]")}>
          {isAr ? "الخطوة التالية بإذن الله" : "Next, insha'Allah"}
        </p>
        <div className="flex items-center justify-between gap-4 mt-2">
          <div className="min-w-0">
            <p className="font-display text-xl" data-testid="text-next-drill">
              {isAr ? (data.lessonCompleted ? "واصل التدريب الصوتي" : "ابدأ بالدرس التمهيدي") : rec.title}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {isAr
                ? "استمع ببطء، سجّل صوتك، وابنِ ثقةً هادئة في كل مخرج."
                : rec.reason}
            </p>
          </div>
          <span dir="rtl" lang="ar" className="font-arabic text-3xl text-primary shrink-0">{rec.arabicPrompt}</span>
        </div>
        <Link
          href={rec.route || "/practice"}
          data-testid="button-next-drill"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold"
        >
          {isAr ? "متابعة" : "Continue"}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </section>

      <section className="rounded-3xl bg-card border border-border p-5">
        <h2 className="font-display text-lg mb-3">{isAr ? "خريطة الوحدة الأولى" : "Starter module path"}</h2>
        <ul className="space-y-2">
          <li className="flex items-center gap-3 text-sm" data-testid="status-lesson">
            {data.lessonCompleted ? <Check className="h-4 w-4 text-primary" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
            <span className={cn(!data.lessonCompleted && "text-muted-foreground")}>
              {isAr ? "الدرس: التَّفْخِيم والتَّرْقِيق" : "Lesson: Tafkhim & Tarqiq"}
            </span>
            {!data.lessonCompleted && (
              <Link href="/lesson" data-testid="link-open-lesson" className="ms-auto text-primary font-medium">
                {isAr ? "افتح" : "Open"}
              </Link>
            )}
          </li>
          {DRILLS.map(([k, en, ar]) => {
            const done = data.drillsCompleted.includes(k);
            return (
              <li key={k} className="flex items-center gap-3 text-sm" data-testid={`status-drill-${k}`}>
                {done ? <Check className="h-4 w-4 text-primary" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
                <span className={cn(!done && "text-muted-foreground")}>{isAr ? ar : en}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        {[
          { t: isAr ? "الأصوات المتدرَّب عليها" : "Sounds practiced", items: data.soundsPracticed, empty: "قَ  كَ" },
          { t: isAr ? "الكلمات المتدرَّب عليها" : "Words practiced", items: data.wordsPracticed, empty: "قَلْب  كَلْب" },
        ].map((g) => (
          <section key={g.t} className="rounded-3xl bg-card border border-border p-5">
            <h2 className="font-display text-lg">{g.t}</h2>
            {g.items.length ? (
              <div className="divide-y divide-border">
                {g.items.map((it) => <ItemRow key={it.itemKey} it={it} isAr={isAr} />)}
              </div>
            ) : (
              <div className="py-6 text-center">
                <p dir="rtl" className="font-arabic text-3xl text-muted-foreground/50">{g.empty}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  {isAr ? "لم تتدرّب عليها بعد." : "Not yet practiced."}
                </p>
              </div>
            )}
          </section>
        ))}
      </div>
        </div>
      </details>

      <section className="rounded-3xl bg-card border border-border p-5">
        <h2 className="font-display text-lg mb-2">{isAr ? "أحدث المحاولات" : "Recent attempts"}</h2>
        {data.recentAttempts.length ? (
          <ul className="divide-y divide-border">
            {data.recentAttempts.slice(0, 8).map((a) => (
              <li key={a.id} className="flex items-center gap-3 py-3" data-testid={`row-attempt-${a.id}`}>
                <span dir="rtl" lang="ar" className="font-arabic text-xl flex-1 truncate">{a.arabicText}</span>
                <span className={cn("text-xs rounded-full px-2.5 py-1", a.rating === "close" ? "bg-primary/10 text-primary" : "bg-accent/15 text-foreground")}>
                  {a.rating === "close"
                    ? isAr ? "قريب" : "Close"
                    : isAr ? "يحتاج تدريبًا" : "More practice"}
                </span>
                {!isAr && (
                  <span className="text-xs text-muted-foreground w-24 text-end">
                    {formatDistanceToNow(new Date(a.createdAt), { addSuffix: true })}
                  </span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-6 text-center text-sm text-muted-foreground">
            {isAr ? "ستظهر محاولاتك هنا بهدوء." : "Your attempts will appear here, quietly."}
            <div>
              <Link href="/practice" data-testid="link-begin-practice" className="inline-block mt-3 text-primary font-medium">
                {isAr ? "ابدأ التدريب" : "Begin practice"}
              </Link>
            </div>
          </div>
        )}
      </section>

      <div className="text-center pt-2">
        <button
          onClick={() => setOpen(true)}
          data-testid="button-reset-progress"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive min-h-11 px-4"
        >
          <RotateCcw className="h-4 w-4" />
          {isAr ? "إعادة تعيين التقدّم" : "Reset progress"}
        </button>
      </div>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent className="rounded-3xl" dir={isAr ? "rtl" : "ltr"}>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              {isAr ? "هل تريد البدء من جديد؟" : "Start again from the beginning?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {isAr
                ? "سيؤدي هذا إلى مسح حالة الدرس وتقييماتك ومحاولاتك على هذا الجهاز ولا يمكن التراجع عنه."
                : "This clears your lesson status, ratings and attempts on this device. It cannot be undone."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-reset" className="rounded-full">
              {isAr ? "الاحتفاظ بالتقدّم" : "Keep progress"}
            </AlertDialogCancel>
            <AlertDialogAction
              data-testid="button-confirm-reset"
              onClick={(e) => { e.preventDefault(); doReset(); }}
              disabled={reset.isPending}
              className="rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {reset.isPending ? (isAr ? "جارٍ المسح…" : "Resetting…") : (isAr ? "إعادة التعيين" : "Reset")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
