import { useMemo } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Check, Settings2 } from "lucide-react";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Progress } from "@workspace/qul-design-system/components/ui/progress";
import { useOnboarding } from "@/hooks/use-onboarding";
import { useSessionId } from "@/hooks/use-session";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { getTopicId, getTodayTopicChecks, readLearningProgress } from "@/lib/learning-progress";
import { formatLocalizedNumber, useLang } from "@/lib/i18n";
import { rememberSettingsReturnPath } from "@/lib/settings-navigation";

const TEXT = {
  en: {
    resume: "Continue learning",
    daily: "Today’s topic-check goal",
    goal: (done: number, target: number) => `${done} of ${target} topic ${target === 1 ? "check" : "checks"}`,
    start: "Start learning",
    changeGoal: "Change daily goal",
  },
  ar: {
    resume: "تابع التعلّم",
    daily: "هدف اختبار الموضوع اليوم",
    goal: (done: number, target: number) =>
      `${formatLocalizedNumber(done, "ar")} من ${formatLocalizedNumber(target, "ar")} ${target === 1 ? "اختبار موضوع" : "اختبارات موضوع"}`,
    start: "ابدأ التعلّم",
    changeGoal: "غيّر الهدف اليومي",
  },
} as const;

function getResumeDetails(path: string | null, isAr: boolean) {
  if (!path) return null;
  const params = new URLSearchParams(path.split("?")[1] ?? "");
  if (path.startsWith("/quiz") && params.get("mode") === "mixed") {
    return { title: isAr ? "مراجعة متنوعة" : "Mixed review", path: "/quiz" };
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
  const startPath = `/lesson?unit=${suggestedUnit?.id ?? "makharij"}`;

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="mx-auto max-w-3xl space-y-4">
      <h1 className="sr-only">{isAr ? "خطوتك التالية" : "Your next step"}</h1>
      <Button
        asChild
        id="home-next-step"
        data-tour="home-next-step"
        data-testid="button-home-resume"
        className="h-auto min-h-16 w-full justify-between gap-3 whitespace-normal py-4 text-start"
      >
        <Link href={resume?.path ?? startPath}>
          <span>{`${resume ? text.resume : text.start} · ${resume?.title ?? (suggestedUnit ? (isAr ? suggestedUnit.titleAr : suggestedUnit.titleEn) : (isAr ? "مخارج الحروف" : "Articulation Points"))}`}</span>
          <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </Button>

      <section data-testid="card-daily-goal" aria-label={text.daily} className="rounded-xl border border-border bg-card px-4 py-3">
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          <span className="font-medium">{text.daily}</span>
          <span className="flex items-center gap-2 text-muted-foreground">
            {text.goal(todayChecks, preferences.dailyGoalTopics)}
            {goalReached && <Check aria-label={isAr ? "تم" : "Reached"} className="h-4 w-4 text-primary" />}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Progress value={Math.min(100, (todayChecks / preferences.dailyGoalTopics) * 100)} aria-label={text.daily} className="flex-1" />
          <Button asChild variant="ghost" size="icon" aria-label={text.changeGoal} data-testid="link-home-settings">
            <Link href="/settings" onClick={() => rememberSettingsReturnPath(location)}>
              <Settings2 aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
