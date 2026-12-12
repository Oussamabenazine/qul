import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Label } from "@workspace/qul-design-system/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@workspace/qul-design-system/components/ui/radio-group";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { useOnboarding, type LearningGoal, type ScriptReadiness } from "@/hooks/use-onboarding";
import { formatLocalizedNumber, useLang } from "@/lib/i18n";

type Step = 0 | 1 | 2 | 3;

const ILLUSTRATIONS = ["welcome", "goal", "script", "daily"] as const;

const COPY = {
  en: {
    step: (number: number) => `Step ${number} of 4`,
    welcomeTitle: "Start with a clear path",
    welcomeBody: "Learn a topic, practise it, then check your understanding. The optional starter check only suggests where to begin.",
    welcomeAlt: "A learner opens a workbook beside a tablet to begin a study session.",
    goalTitle: "What would you like to focus on?",
    goalAlt: "A learner considers three different study paths.",
    goalOptions: [
      ["foundations", "Build foundations", "Start with core rules and move through the curriculum."],
      ["strengthen", "Strengthen what I know", "Review important rules and focus on topics that feel difficult."],
      ["chapter", "Explore a specific chapter", "Choose your own starting point in the curriculum."],
    ] as const,
    scriptTitle: "How comfortable are you reading Arabic script?",
    scriptIntro: "This helps us present examples clearly. It does not limit what you can learn.",
    scriptAlt: "A learner studies an open workbook and listens at their own pace.",
    scriptOptions: [
      ["comfortable", "Comfortable", "I can read Arabic text."],
      ["some", "Somewhat", "I can read some Arabic, with support."],
      ["learning", "I am learning", "Please make examples easy to follow."],
    ] as const,
    goalDailyTitle: "Choose a gentle daily target",
    goalDailyIntro: "Count a topic check as one focused learning step. Change this whenever you like.",
    dailyAlt: "A learner marks one flexible study session on a paper planner.",
    topics: (count: number) => `${count} topic ${count === 1 ? "check" : "checks"} a day`,
    goalNote: "This is a flexible reminder, not a streak or a pass/fail target.",
    back: "Back",
    skip: "Skip setup",
    continue: "Continue",
    startCheck: "Continue",
  },
  ar: {
    step: (number: number) => `الخطوة ${formatLocalizedNumber(number, "ar")} من ٤`,
    welcomeTitle: "ابدأ بمسار واضح",
    welcomeBody: "تعلّم موضوعًا، وتدرّب عليه، ثم تحقّق من فهمك. الاختبار التمهيدي اختياري ويقترح نقطة بداية فقط.",
    welcomeAlt: "متعلّم يفتح كراسة بجانب جهاز لوحي ليبدأ جلسة تعلّم.",
    goalTitle: "ما الذي ترغب في التركيز عليه؟",
    goalAlt: "متعلّم يتأمل ثلاثة مسارات مختلفة للدراسة.",
    goalOptions: [
      ["foundations", "بناء الأساس", "ابدأ بالقواعد الأساسية ثم تقدّم في المنهج."],
      ["strengthen", "تعزيز ما أعرفه", "راجع القواعد المهمة وركّز على ما يبدو صعبًا."],
      ["chapter", "استكشاف باب محدد", "اختر نقطة البداية بنفسك من المنهج."],
    ] as const,
    scriptTitle: "ما مدى ارتياحك لقراءة النص العربي؟",
    scriptIntro: "يساعدنا ذلك على عرض الأمثلة بوضوح ولا يحدّ مما يمكنك تعلّمه.",
    scriptAlt: "متعلّم يراجع كراسة ويستمع وفق وتيرته.",
    scriptOptions: [
      ["comfortable", "مرتاح", "أستطيع قراءة النص العربي."],
      ["some", "إلى حد ما", "أقرأ بعض العربية مع الاستعانة بالمساعدة."],
      ["learning", "ما زلت أتعلم", "أفضّل أن تكون الأمثلة سهلة المتابعة."],
    ] as const,
    goalDailyTitle: "اختر هدفًا يوميًا بسيطًا",
    goalDailyIntro: "يُحتسب اختبار موضوع واحد كخطوة تعلّم مركّزة. يمكنك تغيير الهدف متى شئت.",
    dailyAlt: "متعلّم يضع علامة على جلسة تعلّم مرنة في مخطط ورقي.",
    topics: (count: number) => `${formatLocalizedNumber(count, "ar")} ${count === 1 ? "اختبار موضوع" : "اختبارات موضوع"} يوميًا`,
    goalNote: "هذا تذكير مرن، وليس سلسلة أيام أو هدف نجاح وإخفاق.",
    back: "رجوع",
    skip: "تخطي الإعداد",
    continue: "متابعة",
    startCheck: "متابعة",
  },
} as const;

export default function OnboardingPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const copy = isAr ? COPY.ar : COPY.en;
  const { preferences, updatePreferences } = useOnboarding();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<Step>(0);
  const direction = isAr ? "rtl" : "ltr";
  const title =
    step === 0 ? copy.welcomeTitle
      : step === 1 ? copy.goalTitle
        : step === 2 ? copy.scriptTitle
          : copy.goalDailyTitle;
  const illustrationAlt =
    step === 0 ? copy.welcomeAlt
      : step === 1 ? copy.goalAlt
        : step === 2 ? copy.scriptAlt
          : copy.dailyAlt;
  const illustrationPath = `${import.meta.env.BASE_URL}illustrations/onboarding-${ILLUSTRATIONS[step]}.webp`;

  const continueSetup = () => {
    if (step < 3) {
      setStep((current) => Math.min(3, current + 1) as Step);
      return;
    }
    setLocation("/assessment");
  };

  const skipSetup = () => setLocation("/assessment?skipped=1");

  return (
    <div dir={direction} lang={lang} className="mx-auto max-w-5xl space-y-5">
      <div className="mx-auto max-w-3xl space-y-2" data-testid="onboarding-progress">
        <div className="flex items-center justify-between gap-3 text-xs font-medium text-muted-foreground">
          <span>{copy.step(step + 1)}</span>
        </div>
        <div
          role="progressbar"
          aria-label={copy.step(step + 1)}
          aria-valuemin={1}
          aria-valuemax={4}
          aria-valuenow={step + 1}
          className="grid grid-cols-4 gap-1.5"
        >
          {ILLUSTRATIONS.map((illustration, index) => (
            <span
              key={illustration}
              aria-hidden="true"
              data-testid={`onboarding-step-marker-${index}`}
              className={cn("h-1 rounded-full", index <= step ? "bg-primary" : "bg-muted")}
            />
          ))}
        </div>
      </div>

      <section
        data-testid={`onboarding-step-${step}`}
        className="grid gap-5 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:items-stretch md:gap-8"
      >
        <figure className="overflow-hidden rounded-2xl border border-border bg-secondary/40">
          <img
            src={illustrationPath}
            alt={illustrationAlt}
            data-testid={`img-onboarding-${ILLUSTRATIONS[step]}`}
            className="aspect-[16/10] w-full object-cover md:aspect-[5/6]"
            fetchPriority="high"
          />
        </figure>

        <div className="flex min-w-0 flex-col justify-center py-1 md:py-4">
          <h1 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
            {title}
          </h1>
          {(step === 0 || step === 2 || step === 3) && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {step === 0 ? copy.welcomeBody : step === 2 ? copy.scriptIntro : copy.goalDailyIntro}
            </p>
          )}

          <div className="mt-5">
          {step === 1 && (
            <RadioGroup
              value={preferences.goal}
              onValueChange={(value) => updatePreferences({ goal: value as LearningGoal })}
              aria-label={copy.goalTitle}
              className="grid gap-3"
            >
              {copy.goalOptions.map(([value, title, description]) => (
                <Label
                  key={value}
                  htmlFor={`onboarding-goal-${value}`}
                  data-testid={`option-goal-${value}`}
                  className={cn(
                    "flex min-h-16 cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors",
                    preferences.goal === value ? "border-primary bg-secondary" : "border-border bg-background hover:border-primary/50",
                  )}
                >
                  <RadioGroupItem id={`onboarding-goal-${value}`} value={value} className="mt-1" />
                  <span>
                    <span className="block font-medium">{title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{description}</span>
                  </span>
                </Label>
              ))}
            </RadioGroup>
          )}

          {step === 2 && (
            <RadioGroup
              value={preferences.scriptReadiness ?? ""}
              onValueChange={(value) => updatePreferences({ scriptReadiness: value as ScriptReadiness })}
              aria-label={copy.scriptTitle}
              className="grid gap-3"
            >
              {copy.scriptOptions.map(([value, title, description]) => (
                <Label
                  key={value}
                  htmlFor={`onboarding-script-${value}`}
                  data-testid={`option-script-readiness-${value}`}
                  className={cn(
                    "flex min-h-16 cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors",
                    preferences.scriptReadiness === value ? "border-primary bg-secondary" : "border-border bg-background hover:border-primary/50",
                  )}
                >
                  <RadioGroupItem id={`onboarding-script-${value}`} value={value} className="mt-1" />
                  <span>
                    <span className="block font-medium">{title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{description}</span>
                  </span>
                </Label>
              ))}
            </RadioGroup>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <RadioGroup
                value={String(preferences.dailyGoalTopics)}
                onValueChange={(value) => updatePreferences({ dailyGoalTopics: Number(value) as 1 | 2 | 3 })}
                aria-label={copy.goalDailyTitle}
                className="grid gap-3 md:grid-cols-3"
              >
                {([1, 2, 3] as const).map((count) => (
                  <Label
                    key={count}
                    htmlFor={`onboarding-daily-goal-${count}`}
                    data-testid={`option-daily-goal-${count}`}
                    className={cn(
                      "flex min-h-16 cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors md:flex-col md:items-start",
                      preferences.dailyGoalTopics === count ? "border-primary bg-secondary" : "border-border bg-background hover:border-primary/50",
                    )}
                  >
                    <RadioGroupItem id={`onboarding-daily-goal-${count}`} value={String(count)} />
                    <span className="font-medium">{copy.topics(count)}</span>
                  </Label>
                ))}
              </RadioGroup>
              <p className="text-sm text-muted-foreground">{copy.goalNote}</p>
            </div>
          )}
          </div>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3">
        <div>
          {step > 0 && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => setStep((current) => Math.max(0, current - 1) as Step)}
              data-testid="button-onboarding-back"
              className="gap-2"
            >
              {isAr ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
              {copy.back}
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" onClick={skipSetup} data-testid="button-onboarding-skip">
            {copy.skip}
          </Button>
          <Button
            type="button"
            onClick={continueSetup}
            data-testid="button-onboarding-next"
            className="gap-2"
          >
            {step === 3 ? copy.startCheck : copy.continue}
            {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
