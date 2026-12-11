import { ArrowLeft, ArrowRight, BookOpenCheck, Languages, Target } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { Label } from "@workspace/qul-design-system/components/ui/label";
import { Progress } from "@workspace/qul-design-system/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@workspace/qul-design-system/components/ui/radio-group";
import { useOnboarding, type LearningGoal, type ScriptReadiness } from "@/hooks/use-onboarding";
import { useLang } from "@/lib/i18n";
import { PageTitle } from "@/components/shell";

type Step = 0 | 1 | 2 | 3;

const COPY = {
  en: {
    eyebrow: "A calm start",
    title: "Make your learning path yours",
    intro: "Four short steps. You can skip any of them and change your choices later in Settings.",
    step: (number: number) => `Step ${number} of 4`,
    welcomeTitle: "Start with a clear path",
    welcomeBody: "QUL guides you through nine Tajweed chapters. Learn a topic, practise it, then check your understanding. Your first knowledge check is optional and is not a formal level test.",
    goalTitle: "What would you like to focus on?",
    goalOptions: [
      ["foundations", "Build foundations", "Start with core rules and move through the curriculum."],
      ["strengthen", "Strengthen what I know", "Review important rules and focus on topics that feel difficult."],
      ["chapter", "Explore a specific chapter", "Choose your own starting point in the curriculum."],
    ] as const,
    scriptTitle: "How comfortable are you reading Arabic script?",
    scriptIntro: "This helps us present examples clearly. It does not limit what you can learn.",
    scriptOptions: [
      ["comfortable", "Comfortable", "I can read Arabic text."],
      ["some", "Somewhat", "I can read some Arabic, with support."],
      ["learning", "I am learning", "Please make examples easy to follow."],
    ] as const,
    goalDailyTitle: "Choose a gentle daily target",
    goalDailyIntro: "Count a topic check as one focused learning step. Change this whenever you like.",
    topics: (count: number) => `${count} topic ${count === 1 ? "check" : "checks"} a day`,
    goalNote: "This is a flexible reminder, not a streak or a pass/fail target.",
    back: "Back",
    skip: "Skip setup",
    continue: "Continue",
    startCheck: "Continue to optional check",
  },
  ar: {
    eyebrow: "بداية هادئة",
    title: "اجعل مسار تعلّمك مناسبًا لك",
    intro: "أربع خطوات قصيرة. يمكنك تخطيها وتغيير اختياراتك لاحقًا من الإعدادات.",
    step: (number: number) => `الخطوة ${number} من ٤`,
    welcomeTitle: "ابدأ بمسار واضح",
    welcomeBody: "يرشدك قُلْ عبر تسعة أبواب في التجويد. تعلّم موضوعًا، وتدرّب عليه، ثم اختبر فهمك. الاختبار الأولي اختياري وليس تحديدًا رسميًا للمستوى.",
    goalTitle: "ما الذي ترغب في التركيز عليه؟",
    goalOptions: [
      ["foundations", "بناء الأساس", "ابدأ بالقواعد الأساسية ثم تقدّم في المنهج."],
      ["strengthen", "تعزيز ما أعرفه", "راجع القواعد المهمة وركّز على ما يبدو صعبًا."],
      ["chapter", "استكشاف باب محدد", "اختر نقطة البداية بنفسك من المنهج."],
    ] as const,
    scriptTitle: "ما مدى ارتياحك لقراءة النص العربي؟",
    scriptIntro: "يساعدنا ذلك على عرض الأمثلة بوضوح ولا يحدّ مما يمكنك تعلّمه.",
    scriptOptions: [
      ["comfortable", "مرتاح", "أستطيع قراءة النص العربي."],
      ["some", "إلى حد ما", "أقرأ بعض العربية مع الاستعانة بالمساعدة."],
      ["learning", "ما زلت أتعلم", "أفضّل أن تكون الأمثلة سهلة المتابعة."],
    ] as const,
    goalDailyTitle: "اختر هدفًا يوميًا بسيطًا",
    goalDailyIntro: "يُحتسب اختبار موضوع واحد كخطوة تعلّم مركّزة. يمكنك تغيير الهدف متى شئت.",
    topics: (count: number) => `${count} ${count === 1 ? "اختبار موضوع" : "اختبارات موضوع"} يوميًا`,
    goalNote: "هذا تذكير مرن، وليس سلسلة أيام أو هدف نجاح وإخفاق.",
    back: "رجوع",
    skip: "تخطي الإعداد",
    continue: "متابعة",
    startCheck: "المتابعة إلى اختبار اختياري",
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

  const continueSetup = () => {
    if (step < 3) {
      setStep((current) => Math.min(3, current + 1) as Step);
      return;
    }
    setLocation("/assessment");
  };

  const skipSetup = () => setLocation("/assessment?skipped=1");

  return (
    <div dir={direction} lang={lang} className="mx-auto max-w-2xl space-y-6">
      <PageTitle eyebrow={copy.eyebrow} title={copy.title}>
        {copy.intro}
      </PageTitle>

      <div className="space-y-2" data-testid="onboarding-progress">
        <div className="flex items-center justify-between gap-3 text-xs font-medium">
          <span>{copy.step(step + 1)}</span>
          <span className="text-muted-foreground">{Math.round(((step + 1) / 4) * 100)}%</span>
        </div>
        <Progress value={((step + 1) / 4) * 100} aria-label={copy.step(step + 1)} />
      </div>

      <Card data-testid={`onboarding-step-${step}`} className="overflow-hidden">
        <CardHeader>
          <div className="mb-2 grid h-11 w-11 place-items-center rounded-lg bg-secondary text-primary">
            {step === 0 ? <BookOpenCheck aria-hidden="true" /> : step === 2 ? <Languages aria-hidden="true" /> : <Target aria-hidden="true" />}
          </div>
          <CardTitle className="font-display text-2xl leading-tight sm:text-3xl">
            {step === 0 ? copy.welcomeTitle
              : step === 1 ? copy.goalTitle
                : step === 2 ? copy.scriptTitle
                  : copy.goalDailyTitle}
          </CardTitle>
          {(step === 2 || step === 3) && (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {step === 2 ? copy.scriptIntro : copy.goalDailyIntro}
            </p>
          )}
        </CardHeader>
        <CardContent>
          {step === 0 && (
            <p className="leading-relaxed text-muted-foreground">{copy.welcomeBody}</p>
          )}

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
                  className="flex min-h-16 cursor-pointer items-start gap-3 rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary/50"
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
                  className="flex min-h-16 cursor-pointer items-start gap-3 rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary/50"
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
                    className="flex min-h-16 cursor-pointer items-center gap-3 rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary/50 md:flex-col md:items-start"
                  >
                    <RadioGroupItem id={`onboarding-daily-goal-${count}`} value={String(count)} />
                    <span className="font-medium">{copy.topics(count)}</span>
                  </Label>
                ))}
              </RadioGroup>
              <p className="text-sm text-muted-foreground">{copy.goalNote}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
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
