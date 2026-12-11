import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, useLocation } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Check,
  CircleHelp,
  ClipboardCheck,
  Lightbulb,
  Mic,
  Sparkles,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@workspace/qul-design-system/components/ui/alert";
import { Badge } from "@workspace/qul-design-system/components/ui/badge";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { Label } from "@workspace/qul-design-system/components/ui/label";
import { Progress } from "@workspace/qul-design-system/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@workspace/qul-design-system/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/qul-design-system/components/ui/select";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { QUIZ_QUESTIONS } from "@/data/quiz-questions";
import { useOnboarding, type Familiarity, type LearningGoal, type ScriptReadiness } from "@/hooks/use-onboarding";
import { useLang } from "@/lib/i18n";

const STEP_COUNT = 7;

const COPY = {
  en: {
    step: (current: number) => `Step ${current} of ${STEP_COUNT}`,
    skip: "Skip setup",
    back: "Back",
    next: "Continue",
    welcomeEyebrow: "A gentle place to begin",
    welcomeTitle: "Find your starting point",
    welcomeIntro: "QUL is a guest-first companion for learning the complete Hafs Tajweed curriculum, one chapter at a time.",
    welcomeDetail: "Every chapter connects a clear lesson, Guided Practice, and a matching quiz. Start where you are; you can change your path at any time.",
    chapters: "Nine connected chapters",
    learn: "Learn",
    learnDetail: "Explore the rule",
    practice: "Guided Practice",
    practiceDetail: "Try the chapter prompts",
    quiz: "Chapter quiz",
    quizDetail: "Check understanding",
    goalHeading: "What would help you most right now?",
    goalIntro: "There is no wrong place to begin.",
    goalOptions: [
      ["foundations", "Start with the foundations", "Build a calm base across the core rules."],
      ["strengthen", "Strengthen rules I know", "Revisit familiar topics and make the ideas clearer."],
      ["chapter", "Focus on a chapter", "Choose one area to explore first."],
    ],
    familiarityHeading: "How familiar does Tajweed feel today?",
    familiarityIntro: "This helps us frame a useful suggestion, not judge your knowledge.",
    familiarityOptions: [
      ["new", "I’m new to these rules", "I would like a clear first step."],
      ["some-rules", "I know some rules already", "I would like to connect ideas I have met before."],
      ["reviewing", "I’m reviewing what I’ve learned", "I would like to revisit and refresh."],
    ],
    scriptReadinessHeading: "How comfortable are you reading Arabic script?",
    scriptReadinessIntro: "Optional, and separate from Arabic fluency and Tajweed knowledge.",
    scriptReadinessOptions: [
      ["comfortable", "I can read Qur’anic Arabic", "I can read short vowelled words comfortably."],
      ["some", "I can read some, or slowly", "Joined words or vowel marks still take effort."],
      ["learning", "I’m still learning the letters", "I’m not yet comfortable reading Arabic script."],
    ],
    scriptLearningTitle: "A helpful starting note",
    scriptLearningDetail: "QUL currently teaches Tajweed, not Arabic-letter reading. You can keep exploring, but a Quran-reading primer may help before working through the written examples.",
    chapterHeading: "Would you like to focus on a chapter?",
    chapterIntro: "Optional. You can explore all nine chapters whenever you like.",
    noChapter: "Choose later",
    checkHeading: "Would a theory check help?",
    checkIntro: "You can check one chapter, take a gentle look across all nine, or skip the check entirely.",
    checkAll: "Check all nine chapters",
    checkAllDetail: "One starting question in each chapter. A correct answer can unlock one follow-up.",
    checkOne: "Check my selected chapter",
    checkOneDetail: "Start with the chapter you chose.",
    noChapterSelected: "Choose a chapter in the previous step to check just that chapter.",
    skipCheck: "Skip the theory check",
    disclaimerTitle: "A note about this check",
    disclaimer: "These are theory questions only. They do not assess recitation ability, and they are not a grade or a claim of mastery.",
    pending: "Content review by a qualified Tajweed teacher is still pending.",
    questionBaseline: "Starting question",
    questionFollowUp: "Follow-up question",
    chapterOf: (number: string, total: number) => `Chapter ${number} of ${total}`,
    nextChapter: "Next chapter",
    finishCheck: "See suggestions",
    continueFollowUp: "Continue to one follow-up",
    answerPrompt: "Choose an answer when you are ready.",
    correct: "That answer matches the chapter explanation.",
    incorrect: "This may be a useful place to review.",
    explanation: "Why this answer",
    resultTitle: "A provisional suggestion",
    resultReview: "Review this chapter",
    resultFamiliar: "This chapter may feel familiar",
    resultReady: "Ready to try practice",
    resultNote: "A small theory check offers a starting hint only. You can choose a different chapter or learning activity.",
    allResults: "Suggestions across the chapters",
    notChecked: "Not checked",
    recommendationHeading: "A place to start",
    recommendationIntro: "Based on your choices and any theory-check signals, this chapter may be a useful next step.",
    override: "Choose any chapter instead. This is a suggestion, not a placement decision.",
    exploreLesson: "Explore lesson",
    tryPractice: "Guided Practice",
    takeQuiz: "Chapter quiz",
    continueGuest: "Continue as a guest",
    localNotice: "Your choices stay on this device. No account is needed.",
    saved: "Your preferences are saved on this device.",
  },
  ar: {
    step: (current: number) => `الخطوة ${current} من ${STEP_COUNT}`,
    skip: "تجاوز الإعداد",
    back: "رجوع",
    next: "متابعة",
    welcomeEyebrow: "بداية هادئة",
    welcomeTitle: "اختر نقطة البداية المناسبة",
    welcomeIntro: "قُلْ رفيقٌ للبدء كضيف وتعلّم منهج التجويد الكامل برواية حفص، فصلًا بعد فصل.",
    welcomeDetail: "يجمع كل فصل بين درس واضح وتدريب موجّه واختبار خاص به. ابدأ من حيث أنت، ويمكنك تغيير المسار متى شئت.",
    chapters: "تسعة فصول مترابطة",
    learn: "التعلّم",
    learnDetail: "استكشف الحكم",
    practice: "التدريب الموجّه",
    practiceDetail: "جرّب أمثلة الفصل",
    quiz: "اختبار الفصل",
    quizDetail: "تحقّق من الفهم",
    goalHeading: "ما الذي يساعدك الآن؟",
    goalIntro: "لا توجد بداية خاطئة.",
    goalOptions: [
      ["foundations", "البدء بالأساسيات", "بناء أساس هادئ في الأحكام الرئيسية."],
      ["strengthen", "تعزيز الأحكام التي أعرفها", "مراجعة الموضوعات المألوفة وتوضيحها."],
      ["chapter", "التركيز على فصل", "اختيار مجال واحد للبدء به."],
    ],
    familiarityHeading: "ما مدى ألفتك بأحكام التجويد؟",
    familiarityIntro: "يساعدنا ذلك على تقديم اقتراح مناسب، لا على تقييم معرفتك.",
    familiarityOptions: [
      ["new", "أنا جديد على هذه الأحكام", "أرغب في خطوة أولى واضحة."],
      ["some-rules", "أعرف بعض الأحكام", "أرغب في ربط أفكار عرفتها من قبل."],
      ["reviewing", "أراجع ما تعلمته", "أرغب في التذكّر والتجديد."],
    ],
    scriptReadinessHeading: "ما مدى ارتياحك لقراءة النص العربي؟",
    scriptReadinessIntro: "هذا اختياري، ومنفصل عن طلاقتك بالعربية ومعرفتك بأحكام التجويد.",
    scriptReadinessOptions: [
      ["comfortable", "أقرأ القرآن بالعربية", "أقرأ الكلمات المشكولة القصيرة براحة."],
      ["some", "أقرأ بعضًا منها أو ببطء", "ما زال وصل الكلمات أو الحركات يحتاج إلى جهد."],
      ["learning", "ما زلت أتعلم الحروف", "لا أرتاح بعد لقراءة النص العربي."],
    ],
    scriptLearningTitle: "ملاحظة تساعدك على البداية",
    scriptLearningDetail: "يعلّم قُلْ التجويد حاليًا، ولا يعلّم قراءة الحروف العربية. يمكنك الاستكشاف، وقد يفيدك تمهيد لقراءة القرآن قبل دراسة الأمثلة المكتوبة.",
    chapterHeading: "هل ترغب في التركيز على فصل؟",
    chapterIntro: "هذا اختياري. يمكنك استكشاف الفصول التسعة متى شئت.",
    noChapter: "أختار لاحقًا",
    checkHeading: "هل يفيدك التحقّق النظري؟",
    checkIntro: "يمكنك التحقّق من فصل واحد أو إلقاء نظرة هادئة على الفصول التسعة أو تخطي ذلك تمامًا.",
    checkAll: "التحقّق من الفصول التسعة",
    checkAllDetail: "سؤال أساسي في كل فصل، وقد تتبعه متابعة واحدة عند الإجابة الصحيحة.",
    checkOne: "التحقّق من الفصل المحدد",
    checkOneDetail: "ابدأ بالفصل الذي اخترته.",
    noChapterSelected: "اختر فصلًا في الخطوة السابقة للتحقّق منه وحده.",
    skipCheck: "تخطّي التحقّق النظري",
    disclaimerTitle: "ملاحظة حول هذا التحقّق",
    disclaimer: "هذه أسئلة نظرية فقط. لا تقيس القدرة على التلاوة، وليست درجة أو ادعاءً بالإتقان.",
    pending: "ما زال المحتوى بانتظار مراجعة معلّم تجويد مؤهّل.",
    questionBaseline: "السؤال الأساسي",
    questionFollowUp: "سؤال متابعة",
    chapterOf: (number: string, total: number) => `الفصل ${number} من ${total}`,
    nextChapter: "الفصل التالي",
    finishCheck: "عرض الاقتراحات",
    continueFollowUp: "المتابعة إلى سؤال واحد",
    answerPrompt: "اختر إجابة عندما تكون مستعدًا.",
    correct: "تتوافق الإجابة مع شرح الفصل.",
    incorrect: "قد يكون من المفيد مراجعة هذا الموضوع.",
    explanation: "سبب الإجابة",
    resultTitle: "اقتراح أولي",
    resultReview: "مراجعة هذا الفصل",
    resultFamiliar: "قد يكون هذا الفصل مألوفًا",
    resultReady: "يمكنك تجربة التدريب",
    resultNote: "يقدّم التحقّق النظري تلميحًا أوليًا فقط. يمكنك اختيار فصل أو نشاط آخر.",
    allResults: "اقتراحات الفصول",
    notChecked: "لم يتم التحقّق",
    recommendationHeading: "بداية مقترحة",
    recommendationIntro: "قد يكون هذا الفصل خطوة مناسبة بناءً على اختياراتك ومؤشرات التحقّق النظري.",
    override: "يمكنك اختيار أي فصل آخر. هذا اقتراح وليس قرارًا بتحديد مستواك.",
    exploreLesson: "استكشف الدرس",
    tryPractice: "التدريب الموجّه",
    takeQuiz: "اختبار الفصل",
    continueGuest: "المتابعة كضيف",
    localNotice: "تبقى اختياراتك على هذا الجهاز. لا حاجة إلى حساب.",
    saved: "حُفظت تفضيلاتك على هذا الجهاز.",
  },
} as const;

type UnitId = (typeof HAFS_UNITS)[number]["id"];
type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const STEP_TITLES = {
  en: ["Welcome", "Your goal", "Your starting skills", "A chapter", "Theory check", "Questions", "Your starting point"],
  ar: ["مرحبًا", "هدفك", "مهاراتك الحالية", "الفصل", "تحقّق نظري", "الأسئلة", "نقطة البداية"],
};

export default function OnboardingPage() {
  const { lang } = useLang();
  const prefersReducedMotion = useReducedMotion();
  const isAr = lang === "ar";
  const copy = isAr ? COPY.ar : COPY.en;
  const titles = isAr ? STEP_TITLES.ar : STEP_TITLES.en;
  const [, setLocation] = useLocation();
  const { preferences, updatePreferences, saveChapterCheck } = useOnboarding();
  const [step, setStep] = useState<Step>(0);
  const [assessmentMode, setAssessmentMode] = useState<"none" | "single" | "all">("none");
  const [allChapterIndex, setAllChapterIndex] = useState(0);
  const [allCheckComplete, setAllCheckComplete] = useState(false);
  const [questionPhase, setQuestionPhase] = useState<"baseline" | "follow-up">("baseline");
  const [baselineAnswer, setBaselineAnswer] = useState<string | null>(null);
  const [followUpAnswer, setFollowUpAnswer] = useState<string | null>(null);
  const [checkFinished, setCheckFinished] = useState(false);

  const selectedUnit = HAFS_UNITS.find((unit) => unit.id === preferences.selectedChapter);
  const assessmentUnit = assessmentMode === "all"
    ? HAFS_UNITS[allChapterIndex]
    : assessmentMode === "single"
      ? selectedUnit
      : undefined;
  const questions = useMemo(
    () => assessmentUnit
      ? QUIZ_QUESTIONS.filter((question) => question.unitId === assessmentUnit.id && !question.audioFile)
      : [],
    [assessmentUnit?.id],
  );
  const baseline = questions[0];
  const followUp = questions[1];
  const baselineCorrect = baselineAnswer === baseline?.correctId;
  const currentQuestion = questionPhase === "follow-up" && followUp ? followUp : baseline;
  const currentAnswer = questionPhase === "follow-up" ? followUpAnswer : baselineAnswer;
  const currentSignal = assessmentUnit ? preferences.chapterChecks[assessmentUnit.id] : undefined;
  const currentStepTitle = titles[step];
  const progressPercent = ((step + 1) / STEP_COUNT) * 100;

  const firstReviewUnit = HAFS_UNITS.find(
    (unit) => preferences.chapterChecks[unit.id]?.suggestion === "review",
  );
  const firstFamiliarUnit = HAFS_UNITS.find(
    (unit) => preferences.chapterChecks[unit.id]?.suggestion === "familiar",
  );
  const firstReadyUnit = HAFS_UNITS.find(
    (unit) => preferences.chapterChecks[unit.id]?.suggestion === "ready-to-practice",
  );
  const defaultStartId: UnitId = preferences.selectedChapter
    ? preferences.selectedChapter as UnitId
    : preferences.goal === "foundations" || preferences.familiarity === "new"
      ? "makharij"
      : firstReviewUnit?.id ?? firstFamiliarUnit?.id ?? firstReadyUnit?.id ?? "makharij";
  const suggestedUnit = HAFS_UNITS.find((unit) => unit.id === defaultStartId) ?? HAFS_UNITS[0];
  const savedSignal = preferences.chapterChecks[suggestedUnit.id];
  const recommendationLabel = savedSignal?.suggestion === "review"
    ? copy.resultReview
    : savedSignal?.suggestion === "ready-to-practice"
      ? copy.resultReady
      : savedSignal?.suggestion === "familiar"
        ? copy.resultFamiliar
        : copy.recommendationIntro;

  const selectChapter = (value: string) => {
    updatePreferences({ selectedChapter: value === "none" ? null : value });
    if (assessmentMode === "single") resetQuestionState();
  };

  function resetQuestionState() {
    setQuestionPhase("baseline");
    setBaselineAnswer(null);
    setFollowUpAnswer(null);
    setCheckFinished(false);
  }

  const goBack = () => {
    if (step === 0) return;
    if (step === 6 && assessmentMode === "none" && !allCheckComplete) {
      setStep(4);
      return;
    }
    setStep((current) => Math.max(0, current - 1) as Step);
  };

  const skipSetup = () => {
    updatePreferences({ completed: true });
    setLocation("/");
  };

  const continueAsGuest = () => {
    updatePreferences({ completed: true });
    setLocation(`/lesson?unit=${suggestedUnit.id}`);
  };

  const startCheck = (mode: "single" | "all") => {
    if (mode === "all") updatePreferences({ chapterChecks: {} });
    setAssessmentMode(mode);
    setAllChapterIndex(0);
    setAllCheckComplete(false);
    resetQuestionState();
    setStep(5);
  };

  const skipCheck = () => {
    setAssessmentMode("none");
    setAllCheckComplete(false);
    resetQuestionState();
    setStep(6);
  };

  const answerQuestion = (optionId: string) => {
    if (!assessmentUnit || !currentQuestion || currentAnswer) return;
    const isCorrect = optionId === currentQuestion.correctId;

    if (questionPhase === "baseline") {
      setBaselineAnswer(optionId);
      if (isCorrect && followUp) return;

      saveChapterCheck(assessmentUnit.id, {
        baseline: isCorrect ? "correct" : "needs-review",
        followUp: "not-offered",
        suggestion: isCorrect ? "familiar" : "review",
      });
      setCheckFinished(true);
      return;
    }

    setFollowUpAnswer(optionId);
    saveChapterCheck(assessmentUnit.id, {
      baseline: "correct",
      followUp: isCorrect ? "correct" : "needs-review",
      suggestion: isCorrect ? "ready-to-practice" : "familiar",
    });
    setCheckFinished(true);
  };

  const continueFromQuestion = () => {
    if (!assessmentUnit) return;
    if (questionPhase === "baseline" && baselineCorrect && followUp) {
      setQuestionPhase("follow-up");
      return;
    }
    if (assessmentMode === "all") {
      if (allChapterIndex >= HAFS_UNITS.length - 1) {
        setAllCheckComplete(true);
        setStep(6);
        return;
      }
      setAllChapterIndex((index) => index + 1);
      resetQuestionState();
      return;
    }
    setStep(6);
  };

  const optionButtons = (question: typeof baseline, answer: string | null) => {
    if (!question) return null;
    const isAnswered = answer !== null;
    const isCorrect = answer === question.correctId;
    return (
      <div className="space-y-4">
        {question.arabicSample && (
          <div
            dir="rtl"
            lang="ar"
            className="rounded-lg border border-border bg-secondary/60 px-4 py-5 text-center font-quran text-3xl leading-relaxed text-primary"
          >
            {question.arabicSample}
          </div>
        )}
        <div className="grid gap-2">
          {question.options.map((option) => {
            const chosen = answer === option.id;
            return (
              <Button
                key={option.id}
                type="button"
                variant={chosen ? (isCorrect ? "secondary" : "outline") : "outline"}
                disabled={isAnswered}
                onClick={() => answerQuestion(option.id)}
                data-testid={`button-placement-${question.id}-${option.id}`}
                className="h-auto min-h-11 w-full justify-between whitespace-normal py-3 text-start"
              >
                <span>{isAr ? option.ar : option.en}</span>
                {isAnswered && option.id === question.correctId && (
                  <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
                )}
              </Button>
            );
          })}
        </div>
        {isAnswered ? (
          <Alert data-testid="placement-answer-feedback" className="bg-muted/50">
            <AlertTitle className="text-primary">{isCorrect ? copy.correct : copy.incorrect}</AlertTitle>
            <AlertDescription>
              <span className="font-medium text-foreground">{copy.explanation}: </span>
              {isAr ? question.explanationAr : question.explanationEn}
            </AlertDescription>
          </Alert>
        ) : (
          <p className="text-sm text-muted-foreground">{copy.answerPrompt}</p>
        )}
      </div>
    );
  };

  const renderWelcome = () => (
    <Card className="relative overflow-hidden border-primary/20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div aria-hidden="true" className="pointer-events-none absolute -end-8 -top-12 h-44 w-44 rounded-full border border-primary/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -end-2 -top-6 h-32 w-32 rounded-full border border-primary/10" />
      <CardContent className="relative space-y-6 p-6 md:p-8">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
            <BookMarked aria-hidden="true" className="h-5 w-5" />
          </span>
          <Badge variant="secondary">{copy.chapters}</Badge>
        </div>
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{copy.welcomeEyebrow}</p>
          <h1 className="font-display text-3xl leading-tight md:text-4xl">{copy.welcomeTitle}</h1>
          <p className="text-lg leading-relaxed">{copy.welcomeIntro}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{copy.welcomeDetail}</p>
        </div>
        <div className="flex items-center gap-1.5" aria-label={copy.chapters}>
          {HAFS_UNITS.map((unit) => (
            <span
              key={unit.id}
              className="h-1.5 flex-1 rounded-full bg-primary/60 first:bg-primary"
              aria-hidden="true"
            />
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { icon: BookOpen, title: copy.learn, detail: copy.learnDetail },
            { icon: Mic, title: copy.practice, detail: copy.practiceDetail },
            { icon: ClipboardCheck, title: copy.quiz, detail: copy.quizDetail },
          ].map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-start gap-3 rounded-lg border border-border/70 bg-card/80 p-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-secondary text-primary">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{title}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{detail}</span>
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderGoal = () => (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-2xl">{copy.goalHeading}</CardTitle>
        <p className="text-sm text-muted-foreground">{copy.goalIntro}</p>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={preferences.goal}
          onValueChange={(value) => updatePreferences({ goal: value as LearningGoal })}
          className="grid gap-3"
          aria-label={copy.goalHeading}
        >
          {copy.goalOptions.map(([value, label, description], index) => (
            <Label
              key={value}
              htmlFor={`goal-${value}`}
              data-testid={`option-goal-${value}`}
              className="flex min-h-20 cursor-pointer items-start gap-3 rounded-lg border border-border bg-card p-4 text-start transition-colors hover:border-primary/50"
            >
              <RadioGroupItem id={`goal-${value}`} value={value} className="mt-1" />
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-secondary text-xs font-semibold text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block font-semibold">{label}</span>
                <span className="mt-1 block text-sm font-normal leading-relaxed text-muted-foreground">{description}</span>
              </span>
            </Label>
          ))}
        </RadioGroup>
      </CardContent>
    </Card>
  );

  const renderFamiliarity = () => (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-2xl">{copy.familiarityHeading}</CardTitle>
        <p className="text-sm text-muted-foreground">{copy.familiarityIntro}</p>
      </CardHeader>
      <CardContent className="space-y-5">
        <section aria-label={copy.familiarityHeading}>
          <RadioGroup
            value={preferences.familiarity}
            onValueChange={(value) => updatePreferences({ familiarity: value as Familiarity })}
            className="grid gap-3"
          >
            {copy.familiarityOptions.map(([value, label, description]) => (
              <Label
                key={value}
                htmlFor={`familiarity-${value}`}
                data-testid={`option-familiarity-${value}`}
                className="flex min-h-20 cursor-pointer items-start gap-3 rounded-lg border border-border bg-card p-4 text-start transition-colors hover:border-primary/50"
              >
                <RadioGroupItem id={`familiarity-${value}`} value={value} className="mt-1" />
                <span>
                  <span className="block font-semibold">{label}</span>
                  <span className="mt-1 block text-sm font-normal leading-relaxed text-muted-foreground">{description}</span>
                </span>
              </Label>
            ))}
          </RadioGroup>
        </section>

        <section className="space-y-3 border-t border-border pt-5" aria-label={copy.scriptReadinessHeading}>
          <div>
            <h3 className="font-semibold">{copy.scriptReadinessHeading}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy.scriptReadinessIntro}</p>
          </div>
          <RadioGroup
            value={preferences.scriptReadiness ?? ""}
            onValueChange={(value) => updatePreferences({ scriptReadiness: value as ScriptReadiness })}
            className="grid gap-2 sm:grid-cols-2"
            aria-label={copy.scriptReadinessHeading}
          >
            {copy.scriptReadinessOptions.map(([value, label, description]) => (
              <Label
                key={value}
                htmlFor={`script-readiness-${value}`}
                data-testid={`option-script-readiness-${value}`}
                className="flex min-h-16 cursor-pointer items-start gap-3 rounded-lg border border-border bg-card p-3 text-start transition-colors hover:border-primary/50"
              >
                <RadioGroupItem id={`script-readiness-${value}`} value={value} className="mt-1" />
                <span>
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{description}</span>
                </span>
              </Label>
            ))}
          </RadioGroup>
          {preferences.scriptReadiness === "learning" && (
            <Alert data-testid="script-readiness-note" className="bg-muted/50">
              <Lightbulb aria-hidden="true" className="h-4 w-4" />
              <AlertTitle>{copy.scriptLearningTitle}</AlertTitle>
              <AlertDescription>{copy.scriptLearningDetail}</AlertDescription>
            </Alert>
          )}
        </section>
      </CardContent>
    </Card>
  );

  const renderChapter = () => (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-2xl">{copy.chapterHeading}</CardTitle>
        <p className="text-sm text-muted-foreground leading-relaxed">{copy.chapterIntro}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={preferences.selectedChapter ?? "none"} onValueChange={selectChapter}>
          <SelectTrigger aria-label={copy.chapterHeading} data-testid="select-onboarding-chapter">
            <SelectValue placeholder={copy.noChapter} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">{copy.noChapter}</SelectItem>
            {HAFS_UNITS.map((unit) => (
              <SelectItem key={unit.id} value={unit.id}>
                {unit.number} · {isAr ? unit.titleAr : unit.titleEn}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedUnit && (
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              {isAr ? `الفصل ${selectedUnit.number}` : `Chapter ${selectedUnit.number}`}
            </p>
            <h3 className="mt-1 font-display text-lg">{isAr ? selectedUnit.titleAr : selectedUnit.titleEn}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {isAr ? selectedUnit.shortAr : selectedUnit.shortEn}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );

  const renderCheckChoice = () => (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="font-display text-2xl">{copy.checkHeading}</CardTitle>
          <p className="text-sm leading-relaxed text-muted-foreground">{copy.checkIntro}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert className="border-accent/40 bg-accent/10">
            <CircleHelp aria-hidden="true" className="h-4 w-4" />
            <AlertTitle>{copy.disclaimerTitle}</AlertTitle>
            <AlertDescription className="space-y-2">
              <p>{copy.disclaimer}</p>
              <p>{copy.pending}</p>
            </AlertDescription>
          </Alert>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => startCheck("all")}
              data-testid="button-placement-all-chapters"
              className="h-auto min-h-24 flex-col items-start whitespace-normal p-4 text-start"
            >
              <span className="flex items-center gap-2 font-semibold">
                <BookMarked aria-hidden="true" className="h-4 w-4 text-primary" />
                {copy.checkAll}
              </span>
              <span className="whitespace-normal text-xs font-normal leading-relaxed text-muted-foreground">
                {copy.checkAllDetail}
              </span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => startCheck("single")}
              disabled={!selectedUnit}
              data-testid="button-placement-selected-chapter"
              className="h-auto min-h-24 flex-col items-start whitespace-normal p-4 text-start"
            >
              <span className="flex items-center gap-2 font-semibold">
                <BookOpen aria-hidden="true" className="h-4 w-4 text-primary" />
                {copy.checkOne}
              </span>
              <span className="whitespace-normal text-xs font-normal leading-relaxed text-muted-foreground">
                {selectedUnit ? copy.checkOneDetail : copy.noChapterSelected}
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-center">
        <Button
          type="button"
          variant="ghost"
          onClick={skipCheck}
          data-testid="button-placement-skip"
        >
          {copy.skipCheck}
        </Button>
      </div>
    </div>
  );

  const renderQuestions = () => {
    if (!assessmentUnit || !currentQuestion) {
      return (
        <Card>
          <CardContent className="p-6 text-sm text-muted-foreground">{copy.noChapterSelected}</CardContent>
        </Card>
      );
    }
    const currentSignalLabel = currentSignal?.suggestion === "review"
      ? copy.resultReview
      : currentSignal?.suggestion === "ready-to-practice"
        ? copy.resultReady
        : copy.resultFamiliar;

    return (
      <div className="space-y-4">
        <Card className="overflow-hidden">
          <div className="h-1.5 bg-muted">
            <motion.div
              className="h-full origin-start bg-primary"
              initial={false}
              animate={{ scaleX: questionPhase === "follow-up" ? 1 : 0.5 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            />
          </div>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="secondary" data-testid="placement-chapter-progress">
                {assessmentMode === "all"
                  ? copy.chapterOf(assessmentUnit.number, HAFS_UNITS.length)
                  : `${isAr ? `الفصل ${assessmentUnit.number}` : `Chapter ${assessmentUnit.number}`}`}
              </Badge>
              <Badge variant="outline">
                {questionPhase === "baseline" ? copy.questionBaseline : copy.questionFollowUp}
              </Badge>
            </div>
            <CardTitle className="font-display text-xl leading-snug md:text-2xl">
              {isAr ? currentQuestion.promptAr : currentQuestion.promptEn}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {optionButtons(currentQuestion, currentAnswer)}
            {checkFinished && currentSignal && (
              <div role="status" className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                <p className="font-semibold text-primary">{copy.resultTitle}</p>
                <p className="mt-1 text-sm font-medium">{currentSignalLabel}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.resultNote}</p>
              </div>
            )}
            {baselineAnswer && baselineCorrect && followUp && questionPhase === "baseline" && (
              <Button
                type="button"
                onClick={() => setQuestionPhase("follow-up")}
                data-testid="button-placement-follow-up"
                className="w-full sm:w-auto"
              >
                {copy.continueFollowUp}
                <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
              </Button>
            )}
            {checkFinished && (
              <Button
                type="button"
                onClick={continueFromQuestion}
                data-testid={assessmentMode === "all" ? "button-placement-next-chapter" : "button-placement-finish-selected"}
              >
                {assessmentMode === "all"
                  ? allChapterIndex === HAFS_UNITS.length - 1 ? copy.finishCheck : copy.nextChapter
                  : copy.next}
                <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderSuggestion = () => (
    <div className="space-y-4">
      <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-card to-accent/10">
        <CardHeader>
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Lightbulb aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="space-y-1">
              <CardTitle className="font-display text-2xl">{copy.recommendationHeading}</CardTitle>
              <p className="text-sm leading-relaxed text-muted-foreground">{recommendationLabel}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select value={suggestedUnit.id} onValueChange={selectChapter}>
            <SelectTrigger aria-label={copy.recommendationHeading} data-testid="select-suggested-chapter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {HAFS_UNITS.map((unit) => (
                <SelectItem key={unit.id} value={unit.id}>
                  {unit.number} · {isAr ? unit.titleAr : unit.titleEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">{copy.override}</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Button asChild variant="outline" className="h-auto min-h-12 whitespace-normal py-3">
              <Link href={`/lesson?unit=${suggestedUnit.id}`} data-testid="link-onboarding-lesson">
                <BookOpen aria-hidden="true" className="h-4 w-4" />
                {copy.exploreLesson}
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto min-h-12 whitespace-normal py-3">
              <Link href={`/practice?unit=${suggestedUnit.id}`} data-testid="link-onboarding-practice">
                <Mic aria-hidden="true" className="h-4 w-4" />
                {copy.tryPractice}
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto min-h-12 whitespace-normal py-3">
              <Link href={`/quiz?unit=${suggestedUnit.id}`} data-testid="link-onboarding-quiz">
                <ClipboardCheck aria-hidden="true" className="h-4 w-4" />
                {copy.takeQuiz}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {allCheckComplete && (
        <Card>
          <CardHeader>
            <CardTitle>{copy.allResults}</CardTitle>
            <p className="text-sm text-muted-foreground">{copy.resultNote}</p>
          </CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2">
            {HAFS_UNITS.map((unit) => {
              const chapterSignal = preferences.chapterChecks[unit.id];
              const label = chapterSignal?.suggestion === "review"
                ? copy.resultReview
                : chapterSignal?.suggestion === "ready-to-practice"
                  ? copy.resultReady
                  : chapterSignal?.suggestion === "familiar"
                    ? copy.resultFamiliar
                    : copy.notChecked;
              return (
                <div
                  key={unit.id}
                  data-testid={`placement-signal-${unit.id}`}
                  className="flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3 py-2"
                >
                  <span className="text-sm font-medium">{unit.number}. {isAr ? unit.titleAr : unit.titleEn}</span>
                  <Badge variant={chapterSignal ? "secondary" : "outline"}>{label}</Badge>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderCurrentStep = () => {
    switch (step) {
      case 0: return renderWelcome();
      case 1: return renderGoal();
      case 2: return renderFamiliarity();
      case 3: return renderChapter();
      case 4: return renderCheckChoice();
      case 5: return renderQuestions();
      case 6: return renderSuggestion();
    }
  };

  const canContinue = step >= 0 && step <= 3;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles aria-hidden="true" className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wide text-primary">{currentStepTitle}</span>
          </div>
          <Badge variant="secondary" data-testid="onboarding-step-count">{copy.step(step + 1)}</Badge>
        </div>
        <Progress
          value={progressPercent}
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={copy.step(step + 1)}
          className="h-2"
        />
        <div className="grid grid-cols-7 gap-1" aria-hidden="true">
          {titles.map((title, index) => (
            <span key={title} className={`h-1 rounded-full ${index <= step ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>
      </header>

      {preferences.completed && (
        <div role="status" className="rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-primary">
          {copy.saved}
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          data-testid={`onboarding-step-${step}`}
        >
          {renderCurrentStep()}
        </motion.div>
      </AnimatePresence>

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          onClick={skipSetup}
          data-testid="button-onboarding-skip"
          className="justify-start"
        >
          {copy.skip}
        </Button>
        <div className="flex gap-2">
          {step > 0 && (
            <Button type="button" variant="outline" onClick={goBack} data-testid="button-onboarding-back">
              <ArrowLeft aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
              {copy.back}
            </Button>
          )}
          {canContinue && (
            <Button
              type="button"
              onClick={() => setStep((current) => Math.min(6, current + 1) as Step)}
              data-testid="button-onboarding-next"
            >
              {copy.next}
              <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
            </Button>
          )}
          {step === 6 && (
            <Button type="button" onClick={continueAsGuest} data-testid="button-onboarding-continue">
              {copy.continueGuest}
              <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
