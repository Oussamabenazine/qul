import { useMemo } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, BookOpen, Check, CircleHelp, History, Mic } from "lucide-react";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { Progress } from "@workspace/qul-design-system/components/ui/progress";
import { useOnboarding } from "@/hooks/use-onboarding";
import { useSessionId } from "@/hooks/use-session";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { getTopicId, getTodayTopicChecks, readLearningProgress } from "@/lib/learning-progress";
import { useLang } from "@/lib/i18n";
import { PageTitle } from "@/components/shell";

const TEXT = {
  en: {
    eyebrow: "Your learning space",
    title: "One clear next step",
    intro: "Continue where you left off, or choose a chapter to begin. QUL keeps the learning path focused on Tajweed.",
    resume: "Continue learning",
    begin: "Start with the curriculum",
    browse: "Browse all nine chapters",
    practice: "Open Guided Practice",
    progress: "View progress",
    daily: "Today’s topic-check goal",
    goal: (done: number, target: number) => `${done} of ${target} topic ${target === 1 ? "check" : "checks"}`,
    goalDone: "Your target is reached. Continue at your own pace.",
    goalPending: "A topic check is one focused step; you can change the target in Settings.",
    suggested: "Suggested starting chapter",
    openHelp: "Help and tour",
  },
  ar: {
    eyebrow: "مساحة تعلّمك",
    title: "خطوة تالية واضحة",
    intro: "تابع من حيث توقفت، أو اختر بابًا لتبدأ. يركّز قُلْ مسار التعلّم على التجويد.",
    resume: "تابع التعلّم",
    begin: "ابدأ بالمنهج",
    browse: "تصفّح الأبواب التسعة",
    practice: "افتح التدريب الموجّه",
    progress: "عرض التقدّم",
    daily: "هدف اختبار الموضوع اليوم",
    goal: (done: number, target: number) => `${done} من ${target} اختبار موضوع`,
    goalDone: "حققت هدفك. تابع بالوتيرة المناسبة لك.",
    goalPending: "اختبار الموضوع خطوة مركّزة، ويمكنك تغيير الهدف من الإعدادات.",
    suggested: "باب مقترح للبداية",
    openHelp: "المساعدة والجولة",
  },
} as const;

function getResumeDetails(path: string | null, isAr: boolean) {
  if (!path) return null;
  const params = new URLSearchParams(path.split("?")[1] ?? "");
  if (path.startsWith("/quiz") && params.get("mode") === "mixed") {
    return { title: isAr ? "مراجعة متنوعة" : "Mixed review", path };
  }
  const unitId = params.get("unit");
  const topicId = params.get("topic");
  const unit = HAFS_UNITS.find((item) => item.id === unitId);
  if (!unit) return null;
  const topicIndex = topicId
    ? unit.subRules.findIndex((_, index) => getTopicId(unit.id, index) === topicId)
    : -1;
  const topic = topicIndex >= 0 ? unit.subRules[topicIndex] : undefined;
  const title = topic
    ? isAr ? topic.titleAr : topic.titleEn
    : isAr ? unit.titleAr : unit.titleEn;
  return { title, path };
}

export default function HomePage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const text = isAr ? TEXT.ar : TEXT.en;
  const sessionId = useSessionId();
  const { preferences } = useOnboarding();
  const [location] = useLocation();
  const learningProgress = useMemo(() => readLearningProgress(sessionId), [sessionId, location]);
  const todayChecks = getTodayTopicChecks(learningProgress);
  const goalReached = todayChecks >= preferences.dailyGoalTopics;
  const suggestedUnit = HAFS_UNITS.find((unit) => unit.id === preferences.suggestedChapter);
  const resume = getResumeDetails(learningProgress.lastLearningPath, isAr);

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="space-y-6">
      <PageTitle eyebrow={text.eyebrow} title={text.title}>{text.intro}</PageTitle>

      <Card id="home-next-step" data-tour="home-next-step" className="overflow-hidden border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              {resume ? <History aria-hidden="true" /> : <BookOpen aria-hidden="true" />}
            </div>
            {suggestedUnit && (
              <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-foreground">
                {text.suggested}
              </span>
            )}
          </div>
          <CardTitle className="font-display text-xl">
            {resume ? text.resume : text.begin}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-lg font-medium">
            {resume?.title ?? (suggestedUnit ? (isAr ? suggestedUnit.titleAr : suggestedUnit.titleEn) : (isAr ? "منهج التجويد برواية حفص" : "The Hafs Tajweed curriculum"))}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild data-testid="button-home-resume" className="gap-2">
              <Link href={resume?.path ?? `/lesson?unit=${suggestedUnit?.id ?? "makharij"}`}>
                {resume ? text.resume : text.browse}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" data-testid="button-home-practice">
              <Link href={suggestedUnit ? `/practice?unit=${suggestedUnit.id}` : "/practice"}>
                <Mic aria-hidden="true" className="me-2 h-4 w-4" />
                {text.practice}
              </Link>
            </Button>
          </div>
          {suggestedUnit && !resume && (
            <p className="text-sm text-muted-foreground">
              {isAr ? suggestedUnit.shortAr : suggestedUnit.shortEn}
            </p>
          )}
        </CardContent>
      </Card>

      <Card data-testid="card-daily-goal">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-3">
            <CardTitle className="text-base">{text.daily}</CardTitle>
            {goalReached && <Check aria-label={isAr ? "تم" : "Reached"} className="h-5 w-5 text-primary" />}
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-medium">{text.goal(todayChecks, preferences.dailyGoalTopics)}</span>
            <Button asChild variant="ghost" size="sm" data-testid="link-home-settings">
              <Link href="/settings">{isAr ? "تغيير الهدف" : "Change goal"}</Link>
            </Button>
          </div>
          <Progress value={Math.min(100, (todayChecks / preferences.dailyGoalTopics) * 100)} aria-label={text.daily} />
          <p className="text-sm leading-relaxed text-muted-foreground">
            {goalReached ? text.goalDone : text.goalPending}
          </p>
        </CardContent>
      </Card>

      <section className="grid gap-3 sm:grid-cols-2">
        <Button asChild variant="outline" className="min-h-14 justify-start gap-3" data-testid="link-home-progress">
          <Link href="/progress">
            <History className="h-5 w-5 text-primary" aria-hidden="true" />
            {text.progress}
          </Link>
        </Button>
        <Button asChild variant="outline" className="min-h-14 justify-start gap-3" data-testid="link-home-help">
          <Link href="/help">
            <CircleHelp className="h-5 w-5 text-primary" aria-hidden="true" />
            {text.openHelp}
          </Link>
        </Button>
      </section>

    </div>
  );
}
