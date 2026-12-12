import { useMemo } from "react";
import { Link } from "wouter";
import { formatDistanceToNow } from "date-fns";
import { ArrowRight, Check, CircleHelp, Target } from "lucide-react";
import { useGetProgress, getGetProgressQueryKey } from "@workspace/api-client-react";
import { Alert, AlertDescription, AlertTitle } from "@workspace/qul-design-system/components/ui/alert";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { Progress as ProgressBar } from "@workspace/qul-design-system/components/ui/progress";
import { Skeleton } from "@workspace/qul-design-system/components/ui/skeleton";
import { PageTitle } from "@/components/shell";
import { useOnboarding } from "@/hooks/use-onboarding";
import { useSessionId } from "@/hooks/use-session";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { getTodayTopicChecks, readLearningProgress } from "@/lib/learning-progress";
import { formatLocalizedNumber, useLang } from "@/lib/i18n";

const TEXT = {
  en: {
    eyebrow: "Your learning record",
    title: "Progress",
    intro: "See the topics you have explored, the quizzes you have taken, and the practice you have logged.",
    topics: "Topics reviewed",
    quizzes: "Quiz attempts",
    practice: "Practice attempts",
    daily: "Today’s topic-check goal",
    today: (done: number, goal: number) => `${done} of ${goal} topic checks`,
    targetDone: "Target reached. Continue at your own pace.",
    targetPending: "This is a flexible reminder, not a score or streak.",
    chapterStatus: (learned: number, total: number, attempts: number) => `${learned} of ${total} topics reviewed · ${attempts} practice attempts`,
    notStarted: "Not explored yet",
    open: "Open chapter",
    recent: "Recent quiz attempts",
    result: (score: number, total: number) => `${score} / ${total} correct`,
    topic: "Topic check",
    chapter: "Chapter quiz",
    mixed: "Mixed review",
    baseline: "Starter check",
    noQuizzes: "Quiz attempts will appear here after your first check.",
    retry: "Retry",
    loadError: "Progress could not load",
  },
  ar: {
    eyebrow: "سجلّ تعلّمك",
    title: "التقدّم",
    intro: "اطّلع على الموضوعات التي استكشفتها والاختبارات التي أجريتها ومحاولات التدريب المسجلة.",
    topics: "موضوعات تمت مراجعتها",
    quizzes: "محاولات الاختبار",
    practice: "محاولات التدريب",
    daily: "هدف اختبار الموضوع اليوم",
    today: (done: number, goal: number) =>
      `${formatLocalizedNumber(done, "ar")} من ${formatLocalizedNumber(goal, "ar")} ${goal === 1 ? "اختبار موضوع" : "اختبارات موضوع"}`,
    targetDone: "حققت الهدف. تابع بالوتيرة المناسبة لك.",
    targetPending: "هذا تذكير مرن، وليس درجة أو سلسلة أيام.",
    chapterStatus: (learned: number, total: number, attempts: number) =>
      `مراجعة ${formatLocalizedNumber(learned, "ar")} من ${formatLocalizedNumber(total, "ar")} موضوع · ${formatLocalizedNumber(attempts, "ar")} محاولة تدريب`,
    notStarted: "لم يُستكشف بعد",
    open: "افتح الباب",
    recent: "أحدث محاولات الاختبار",
    result: (score: number, total: number) => `${formatLocalizedNumber(score, "ar")} / ${formatLocalizedNumber(total, "ar")} صحيحة`,
    topic: "اختبار موضوع",
    chapter: "اختبار باب",
    mixed: "مراجعة متنوعة",
    baseline: "اختبار تمهيدي",
    noQuizzes: "ستظهر محاولات الاختبار هنا بعد أول اختبار.",
    retry: "إعادة المحاولة",
    loadError: "تعذّر تحميل التقدّم",
  },
} as const;

export default function ProgressPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const text = isAr ? TEXT.ar : TEXT.en;
  const sessionId = useSessionId();
  const { preferences } = useOnboarding();
  const { data, isLoading, isError, refetch } = useGetProgress(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetProgressQueryKey({ sessionId }) } },
  );
  const localProgress = useMemo(() => readLearningProgress(sessionId), [sessionId]);

  const learnedCount = Object.values(localProgress.topics).filter((topic) => topic.learnedAt).length;
  const quizCount = localProgress.quizAttempts.length;
  const todayChecks = getTodayTopicChecks(localProgress);
  const chapterAttempts = new Map<string, number>(data?.chapterProgress.map((chapter) => [chapter.unitId, chapter.attemptsCount]) ?? []);
  const chapterQuizCounts = new Map<string, number>();
  localProgress.quizAttempts.forEach((attempt) => {
    attempt.unitIds.forEach((unitId) => chapterQuizCounts.set(unitId, (chapterQuizCounts.get(unitId) ?? 0) + 1));
  });

  if (isLoading || !sessionId) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-24 rounded-2xl" />
      </div>
    );
  }

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="space-y-6">
      <PageTitle eyebrow={text.eyebrow} title={text.title}>{text.intro}</PageTitle>

      {(isError || !data) && (
        <Alert variant="destructive">
          <CircleHelp aria-hidden="true" className="h-4 w-4" />
          <AlertTitle>{text.loadError}</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
            <span>{isAr ? "سيظل سجل الموضوعات والاختبارات المحلي ظاهرًا. تعذّر تحميل محاولات التدريب." : "Your local topic and quiz history remains visible, but practice attempts could not load."}</span>
            <Button type="button" variant="outline" onClick={() => refetch()} data-testid="button-retry-progress">{text.retry}</Button>
          </AlertDescription>
        </Alert>
      )}

      <section className="grid gap-3 sm:grid-cols-3" aria-label={isAr ? "ملخص التقدّم" : "Progress summary"}>
        {[
          [text.topics, learnedCount],
          [text.quizzes, quizCount],
          [text.practice, data?.totalAttempts ?? 0],
        ].map(([label, value]) => (
          <Card key={label} data-testid={`card-progress-summary-${String(label)}`}>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">{label}</CardTitle></CardHeader>
            <CardContent><p className="font-display text-3xl">{value}</p></CardContent>
          </Card>
        ))}
      </section>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Target aria-hidden="true" className="h-5 w-5 text-primary" />
            {text.daily}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between gap-3 text-sm">
            <span className="font-medium">{text.today(todayChecks, preferences.dailyGoalTopics)}</span>
            {todayChecks >= preferences.dailyGoalTopics && <Check aria-label={isAr ? "تم" : "Reached"} className="h-4 w-4 text-primary" />}
          </div>
          <ProgressBar value={Math.min(100, (todayChecks / preferences.dailyGoalTopics) * 100)} aria-label={text.daily} />
          <p className="text-sm text-muted-foreground">
            {todayChecks >= preferences.dailyGoalTopics ? text.targetDone : text.targetPending}
          </p>
        </CardContent>
      </Card>

      <section aria-labelledby="chapter-progress-heading">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 id="chapter-progress-heading" className="font-display text-xl">{isAr ? "تقدّم أبواب التجويد" : "Tajweed chapter progress"}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{isAr ? "كل رقم يصف ما استكشفته، وليس حكمًا على إتقانك." : "Counts show what you explored; they do not certify mastery."}</p>
          </div>
          <Button asChild variant="link" data-testid="link-progress-curriculum"><Link href="/lesson">{isAr ? "المنهج" : "Curriculum"}</Link></Button>
        </div>
        <div className="space-y-2">
          {HAFS_UNITS.map((unit) => {
            const learned = Object.values(localProgress.topics).filter((topic) => topic.unitId === unit.id && topic.learnedAt).length;
            const practiceAttempts = chapterAttempts.get(unit.id) ?? 0;
            const quizzes = chapterQuizCounts.get(unit.id) ?? 0;
            const summary = text.chapterStatus(learned, unit.subRules.length, practiceAttempts);
            return (
              <Card key={unit.id} data-testid={`progress-chapter-${unit.id}`}>
                <CardContent className="flex items-center gap-3 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary font-mono text-xs text-primary">{formatLocalizedNumber(Number(unit.number), lang, 2)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium leading-snug">{isAr ? unit.titleAr : unit.titleEn}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{learned === 0 && practiceAttempts === 0 && quizzes === 0 ? text.notStarted : summary}</p>
                    {quizzes > 0 && <p className="mt-1 text-xs text-muted-foreground">{isAr ? `${formatLocalizedNumber(quizzes, "ar")} اختبار` : `${quizzes} quiz ${quizzes === 1 ? "attempt" : "attempts"}`}</p>}
                  </div>
                  <Button asChild variant="ghost" size="sm" data-testid={`link-progress-chapter-${unit.id}`} aria-label={`${text.open}: ${isAr ? unit.titleAr : unit.titleEn}`}>
                    <Link href={`/lesson?unit=${unit.id}`}>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Card>
        <CardHeader><CardTitle className="font-display text-lg">{text.recent}</CardTitle></CardHeader>
        <CardContent>
          {localProgress.quizAttempts.length === 0 ? (
            <p className="py-2 text-sm text-muted-foreground">{text.noQuizzes}</p>
          ) : (
            <ul className="divide-y divide-border">
              {localProgress.quizAttempts.slice(0, 8).map((attempt) => {
                const attemptUnit = HAFS_UNITS.find((unit) => unit.id === attempt.unitIds[0]);
                const modeLabel = attempt.mode === "topic" ? text.topic : attempt.mode === "chapter" ? text.chapter : attempt.mode === "mixed" ? text.mixed : text.baseline;
                return (
                  <li key={attempt.id} data-testid={`row-quiz-attempt-${attempt.id}`} className="flex flex-wrap items-center justify-between gap-2 py-3">
                    <div>
                      <p className="text-sm font-medium">{attemptUnit ? `${modeLabel} · ${isAr ? attemptUnit.titleAr : attemptUnit.titleEn}` : modeLabel}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {!isAr && formatDistanceToNow(new Date(attempt.completedAt), { addSuffix: true })}
                        {isAr ? new Date(attempt.completedAt).toLocaleDateString("ar") : ""}
                      </p>
                    </div>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{text.result(attempt.score, attempt.total)}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>

    </div>
  );
}
