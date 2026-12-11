import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, BookOpen, Check, CircleHelp, Compass, History, Mic, Sparkles } from "lucide-react";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@workspace/qul-design-system/components/ui/dialog";
import { Progress } from "@workspace/qul-design-system/components/ui/progress";
import { useOnboarding } from "@/hooks/use-onboarding";
import { useSessionId } from "@/hooks/use-session";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { getTopicId, getTodayTopicChecks, readLearningProgress } from "@/lib/learning-progress";
import { useLang } from "@/lib/i18n";
import { PageTitle } from "@/components/shell";

const TOUR = {
  en: [
    {
      title: "Start with one chapter",
      body: "Browse the nine-chapter curriculum and choose the rule you want to understand. Your progress begins with topics, not a long checklist.",
    },
    {
      title: "Learn, then practise",
      body: "Each topic has a short explanation, examples, source references, and a path into chapter-linked Guided Practice.",
    },
    {
      title: "Check and return",
      body: "Use the topic quiz to check theory, and Progress to see what you have explored. A teacher validates recitation and level.",
    },
  ],
  ar: [
    {
      title: "ابدأ بباب واحد",
      body: "تصفّح أبواب المنهج التسعة واختر القاعدة التي تريد فهمها. يبدأ تقدّمك بالموضوعات، لا بقائمة طويلة من المهام.",
    },
    {
      title: "تعلّم ثم تدرّب",
      body: "يضم كل موضوع شرحًا مختصرًا وأمثلة ومراجع، ومسارًا إلى التدريب الموجّه المرتبط بالباب.",
    },
    {
      title: "اختبر فهمك ثم عُد",
      body: "استخدم اختبار الموضوع للتحقق من الفهم النظري، وصفحة التقدّم لمعرفة ما استكشفته. ويظل التحقق من التلاوة والمستوى عند المعلم.",
    },
  ],
} as const;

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
    quickHelp: "Need help finding your way?",
    openHelp: "Help and tour",
    tourTitle: "Your first tour",
    tourStep: (step: number, total: number) => `Part ${step} of ${total}`,
    next: "Next",
    back: "Back",
    skipTour: "Skip tour",
    finishTour: "Start learning",
    notTeacher: "QUL helps you learn and practise theory; it does not replace a qualified Quran teacher.",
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
    quickHelp: "هل تحتاج إلى مساعدة؟",
    openHelp: "المساعدة والجولة",
    tourTitle: "جولتك الأولى",
    tourStep: (step: number, total: number) => `الجزء ${step} من ${total}`,
    next: "التالي",
    back: "السابق",
    skipTour: "تخطي الجولة",
    finishTour: "ابدأ التعلّم",
    notTeacher: "يساعدك قُلْ على تعلّم القواعد النظرية والتدرّب عليها، ولا يغني عن معلم قرآن مؤهل.",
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
  const tourSlides = isAr ? TOUR.ar : TOUR.en;
  const sessionId = useSessionId();
  const { preferences, updatePreferences } = useOnboarding();
  const [location, setLocation] = useLocation();
  const [tourOpen, setTourOpen] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const learningProgress = useMemo(() => readLearningProgress(sessionId), [sessionId, location]);
  const todayChecks = getTodayTopicChecks(learningProgress);
  const goalReached = todayChecks >= preferences.dailyGoalTopics;
  const suggestedUnit = HAFS_UNITS.find((unit) => unit.id === preferences.suggestedChapter);
  const resume = getResumeDetails(learningProgress.lastLearningPath, isAr);

  useEffect(() => {
    const shouldReplay = new URLSearchParams(location.split("?")[1] ?? "").get("tour") === "1";
    if (preferences.tourPending || shouldReplay) setTourOpen(true);
  }, [location, preferences.tourPending]);

  const closeTour = () => {
    setTourOpen(false);
    updatePreferences({ tourPending: false });
    if (location.includes("?tour=1")) setLocation("/");
  };

  const continueTour = () => {
    if (tourIndex < tourSlides.length - 1) {
      setTourIndex((current) => current + 1);
      return;
    }
    closeTour();
  };

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="space-y-6">
      <PageTitle eyebrow={text.eyebrow} title={text.title}>{text.intro}</PageTitle>

      <Card className="overflow-hidden border-primary/20">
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

      <p className="rounded-lg border border-border/70 bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
        {text.notTeacher}
      </p>

      <Dialog open={tourOpen} onOpenChange={(open) => { if (!open) closeTour(); }}>
        <DialogContent dir={isAr ? "rtl" : "ltr"} lang={lang} data-testid="dialog-guided-tour" className="sm:max-w-lg">
          <DialogHeader>
            <div className="mb-2 grid h-10 w-10 place-items-center rounded-xl bg-secondary text-primary">
              <Sparkles aria-hidden="true" className="h-5 w-5" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">{text.tourStep(tourIndex + 1, tourSlides.length)}</p>
            <DialogTitle className="font-display text-2xl">{tourSlides[tourIndex].title}</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed">{tourSlides[tourIndex].body}</DialogDescription>
          </DialogHeader>
          <Progress value={((tourIndex + 1) / tourSlides.length) * 100} aria-label={text.tourStep(tourIndex + 1, tourSlides.length)} />
          <DialogFooter className="flex-row items-center justify-between gap-2 sm:justify-between">
            <div>
              {tourIndex > 0 && (
                <Button type="button" variant="ghost" onClick={() => setTourIndex((current) => Math.max(0, current - 1))} data-testid="button-tour-back">
                  {text.back}
                </Button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" onClick={closeTour} data-testid="button-tour-skip">{text.skipTour}</Button>
              <Button type="button" onClick={continueTour} data-testid="button-tour-next">
                {tourIndex === tourSlides.length - 1 ? text.finishTour : text.next}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
