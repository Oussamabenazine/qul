import { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, BookOpen, Check, CircleHelp, Lightbulb } from "lucide-react";
import { Badge } from "@workspace/qul-design-system/components/ui/badge";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { Label } from "@workspace/qul-design-system/components/ui/label";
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
import { useOnboarding, type Familiarity, type LearningGoal } from "@/hooks/use-onboarding";
import { useLang } from "@/lib/i18n";

const COPY = {
  en: {
    eyebrow: "A gentle place to begin",
    title: "Find your starting point",
    intro: "QUL is a guest-first, chapter-by-chapter companion for learning Hafs Tajweed. Choose a path that feels right for you; you can change it at any time.",
    goalHeading: "What would help you most right now?",
    goalOptions: [
      ["foundations", "Start with the foundations", "Build a calm base across the core rules."],
      ["strengthen", "Strengthen rules I know", "Revisit familiar topics and make the ideas clearer."],
      ["chapter", "Focus on a chapter", "Choose one area to explore first."],
    ],
    familiarityHeading: "How familiar does Tajweed feel today?",
    familiarityOptions: [
      ["new", "I’m new to these rules"],
      ["some-rules", "I know some rules already"],
      ["reviewing", "I’m reviewing what I’ve learned"],
    ],
    chapterHeading: "Choose a starting chapter (optional)",
    noChapter: "No chapter selected",
    checkHeading: "Optional theory check",
    checkIntro: "Optionally scan all nine chapters: each starts with one question, and a correct answer unlocks one follow-up. You can also check one chapter or skip this.",
    checkDisclaimer: "This checks theory questions only, not recitation ability. Content review is still pending. It is not a grade or a claim of mastery.",
    checkChapterPrompt: "Choose a chapter above for a focused check, or start the nine-chapter scan.",
    checkAll: "Check all nine chapters",
    checkOne: "Check selected chapter",
    checkProgress: (current: string | number, total: string | number) => `Chapter ${current} of ${total}`,
    nextChapter: "Next chapter",
    finishCheck: "Finish check",
    stopCheck: "Stop check",
    allResults: "Your chapter suggestions",
    notChecked: "Not checked",
    baseline: "Starting question",
    followUp: "Follow-up question",
    correct: "That answer matches the chapter explanation.",
    incorrect: "This may be a good topic to review.",
    resultHeading: "A suggestion for this chapter",
    resultReview: "Review this chapter",
    resultFamiliar: "This chapter may feel familiar",
    resultReady: "Ready to try practice",
    explanation: "Why this answer",
    suggestionOnly: "These signals are provisional suggestions from theory questions.",
    startHeading: "Your suggested starting chapter",
    startFromGoal: "Based on the path you chose, you could begin here.",
    override: "To change this suggestion, use the chapter selector above.",
    lesson: "Explore this chapter",
    practice: "Try guided practice",
    continueGuest: "Continue as a guest",
    skip: "Skip setup",
    localNotice: "Your choices stay on this device. No account is needed.",
    completed: "Your preferences are saved on this device.",
    reviewPending: "Lesson content is still awaiting expert review.",
  },
  ar: {
    eyebrow: "بداية هادئة",
    title: "اختر نقطة البداية المناسبة",
    intro: "قُلْ رفيقٌ للتعلّم برواية حفص عن عاصم، فصلًا بعد فصل، مع البدء كضيف. اختر المسار الذي يناسبك، ويمكنك تغييره متى شئت.",
    goalHeading: "ما الذي يساعدك الآن؟",
    goalOptions: [
      ["foundations", "البدء بالأساسيات", "بناء أساس هادئ في الأحكام الرئيسية."],
      ["strengthen", "تعزيز الأحكام التي أعرفها", "مراجعة الموضوعات المألوفة وتوضيحها."],
      ["chapter", "التركيز على فصل", "اختيار مجال واحد للبدء به."],
    ],
    familiarityHeading: "ما مدى ألفتك بأحكام التجويد؟",
    familiarityOptions: [
      ["new", "أنا جديد على هذه الأحكام"],
      ["some-rules", "أعرف بعض الأحكام"],
      ["reviewing", "أراجع ما تعلمته"],
    ],
    chapterHeading: "اختر فصل البداية (اختياري)",
    noChapter: "لم يتم اختيار فصل",
    checkHeading: "تحقّق نظري اختياري",
    checkIntro: "يمكنك إجراء تحقّق اختياري للفصول التسعة: يبدأ كل فصل بسؤال، وتُتاح متابعة عند الإجابة الصحيحة. ويمكنك التحقّق من فصل واحد أو تخطّي ذلك.",
    checkDisclaimer: "هذا التحقّق للأسئلة النظرية فقط، ولا يقيس القدرة على التلاوة. المراجعة العلمية للمحتوى ما زالت معلّقة. لا توجد درجة أو ادعاء بالإتقان.",
    checkChapterPrompt: "اختر فصلًا أعلاه للتحقّق منه، أو ابدأ التحقّق من الفصول التسعة.",
    checkAll: "تحقّق من الفصول التسعة",
    checkOne: "تحقّق من الفصل المحدد",
    checkProgress: (current: string | number, total: string | number) => `الفصل ${current} من ${total}`,
    nextChapter: "الفصل التالي",
    finishCheck: "إنهاء التحقّق",
    stopCheck: "إيقاف التحقّق",
    allResults: "اقتراحات الفصول",
    notChecked: "لم يتم التحقّق",
    baseline: "السؤال الأساسي",
    followUp: "سؤال متابعة",
    correct: "تتوافق الإجابة مع شرح الفصل.",
    incorrect: "قد يكون من المفيد مراجعة هذا الموضوع.",
    resultHeading: "اقتراح لهذا الفصل",
    resultReview: "مراجعة هذا الفصل",
    resultFamiliar: "قد يكون هذا الفصل مألوفًا",
    resultReady: "يمكنك تجربة التدريب",
    explanation: "سبب الإجابة",
    suggestionOnly: "هذه مؤشرات أولية للاقتراح، مستندة إلى أسئلة نظرية.",
    startHeading: "الفصل المقترح للبدء",
    startFromGoal: "بناءً على المسار الذي اخترته، يمكنك البدء هنا.",
    override: "لتغيير هذا الاقتراح، استخدم قائمة الفصول أعلاه.",
    lesson: "استكشف هذا الفصل",
    practice: "جرّب التدريب الموجّه",
    continueGuest: "المتابعة كضيف",
    skip: "تجاوز الإعداد",
    localNotice: "تبقى اختياراتك على هذا الجهاز. لا حاجة إلى حساب.",
    completed: "حُفظت تفضيلاتك على هذا الجهاز.",
    reviewPending: "ما زال المحتوى بانتظار مراجعة خبير.",
  },
} as const;

type UnitId = (typeof HAFS_UNITS)[number]["id"];

export default function OnboardingPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const copy = isAr ? COPY.ar : COPY.en;
  const [, setLocation] = useLocation();
  const { preferences, updatePreferences, saveChapterCheck } = useOnboarding();
  const [baselineAnswer, setBaselineAnswer] = useState<string | null>(null);
  const [followUpAnswer, setFollowUpAnswer] = useState<string | null>(null);
  const [checkFinished, setCheckFinished] = useState(false);
  const [assessmentMode, setAssessmentMode] = useState<"none" | "single" | "all">("none");
  const [allChapterIndex, setAllChapterIndex] = useState(0);
  const [allCheckComplete, setAllCheckComplete] = useState(false);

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
  const signal = assessmentUnit
    ? preferences.chapterChecks[assessmentUnit.id]
    : undefined;

  const firstReviewUnit = HAFS_UNITS.find(
    (unit) => preferences.chapterChecks[unit.id]?.suggestion === "review",
  );
  const firstFamiliarUnit = HAFS_UNITS.find(
    (unit) => preferences.chapterChecks[unit.id]?.suggestion === "familiar",
  );
  const defaultStartId: UnitId = preferences.selectedChapter
    ? preferences.selectedChapter as UnitId
    : preferences.goal === "foundations" || preferences.familiarity === "new"
      ? "makharij"
      : firstReviewUnit?.id ?? firstFamiliarUnit?.id ?? "makharij";
  const suggestedUnit = HAFS_UNITS.find((unit) => unit.id === defaultStartId) ?? HAFS_UNITS[0];
  const savedSignal = preferences.chapterChecks[suggestedUnit.id];
  const recommendationLabel = savedSignal?.suggestion === "review"
    ? copy.resultReview
    : savedSignal?.suggestion === "ready-to-practice"
      ? copy.resultReady
      : savedSignal?.suggestion === "familiar"
        ? copy.resultFamiliar
        : copy.startFromGoal;

  const setChapter = (value: string) => {
    updatePreferences({ selectedChapter: value === "none" ? null : value });
    if (assessmentMode === "single") {
      setBaselineAnswer(null);
      setFollowUpAnswer(null);
      setCheckFinished(false);
    }
  };

  const startAllCheck = () => {
    updatePreferences({ chapterChecks: {} });
    setAssessmentMode("all");
    setAllChapterIndex(0);
    setAllCheckComplete(false);
    setBaselineAnswer(null);
    setFollowUpAnswer(null);
    setCheckFinished(false);
  };

  const startSingleCheck = () => {
    setAssessmentMode("single");
    setAllCheckComplete(false);
    setBaselineAnswer(null);
    setFollowUpAnswer(null);
    setCheckFinished(false);
  };

  const stopCheck = () => {
    setAssessmentMode("none");
    setBaselineAnswer(null);
    setFollowUpAnswer(null);
    setCheckFinished(false);
  };

  const advanceAllCheck = () => {
    if (allChapterIndex === HAFS_UNITS.length - 1) {
      setAssessmentMode("none");
      setAllCheckComplete(true);
      return;
    }
    setAllChapterIndex((index) => index + 1);
    setBaselineAnswer(null);
    setFollowUpAnswer(null);
    setCheckFinished(false);
  };

  const answerBaseline = (optionId: string) => {
    if (!assessmentUnit || !baseline || baselineAnswer) return;
    setBaselineAnswer(optionId);
    if (optionId !== baseline.correctId) {
      saveChapterCheck(assessmentUnit.id, {
        baseline: "needs-review",
        followUp: "not-offered",
        suggestion: "review",
      });
      setCheckFinished(true);
    } else if (!followUp) {
      saveChapterCheck(assessmentUnit.id, {
        baseline: "correct",
        followUp: "not-offered",
        suggestion: "familiar",
      });
      setCheckFinished(true);
    }
  };

  const answerFollowUp = (optionId: string) => {
    if (!assessmentUnit || !followUp || followUpAnswer) return;
    setFollowUpAnswer(optionId);
    const isCorrect = optionId === followUp.correctId;
    saveChapterCheck(assessmentUnit.id, {
      baseline: "correct",
      followUp: isCorrect ? "correct" : "needs-review",
      suggestion: isCorrect ? "ready-to-practice" : "familiar",
    });
    setCheckFinished(true);
  };

  const finish = (destination: "home" | "chapter") => {
    updatePreferences({ completed: true });
    setLocation(destination === "chapter" ? `/lesson?unit=${suggestedUnit.id}` : "/");
  };

  const optionButtons = (question: typeof baseline, answer: string | null, onAnswer: (id: string) => void) => {
    if (!question) return null;
    const isAnswered = answer !== null;
    const correct = answer === question.correctId;
    return (
      <>
        {question.arabicSample && (
          <div dir="rtl" lang="ar" className="rounded-lg bg-secondary/60 border border-border px-4 py-4 text-center font-quran text-3xl text-primary">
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
                variant={chosen ? (correct ? "secondary" : "outline") : "outline"}
                disabled={isAnswered}
                onClick={() => onAnswer(option.id)}
                data-testid={`button-placement-${question.id}-${option.id}`}
                className="h-auto min-h-11 w-full justify-between whitespace-normal py-3 text-start"
              >
                <span>{isAr ? option.ar : option.en}</span>
                {isAnswered && option.id === question.correctId && <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />}
              </Button>
            );
          })}
        </div>
        {isAnswered && (
          <div role="status" className="rounded-lg border border-border bg-muted/50 p-4">
            <p className="text-sm font-semibold text-primary">{correct ? copy.correct : copy.incorrect}</p>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              <span className="font-medium text-foreground">{copy.explanation}: </span>
              {isAr ? question.explanationAr : question.explanationEn}
            </p>
          </div>
        )}
      </>
    );
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Badge variant="secondary">{copy.eyebrow}</Badge>
        <h1 className="font-display text-3xl leading-tight md:text-4xl">{copy.title}</h1>
        <p className="max-w-2xl text-muted-foreground leading-relaxed">{copy.intro}</p>
        <p className="text-sm text-muted-foreground">{copy.localNotice}</p>
      </header>

      {preferences.completed && (
        <div role="status" className="rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-primary">
          {copy.completed}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>{copy.goalHeading}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={preferences.goal}
            onValueChange={(value) => updatePreferences({ goal: value as LearningGoal })}
            className="grid gap-3 md:grid-cols-3"
            aria-label={copy.goalHeading}
          >
            {copy.goalOptions.map(([value, label, description]) => (
              <Label
                key={value}
                htmlFor={`goal-${value}`}
                data-testid={`option-goal-${value}`}
                className="flex min-h-24 cursor-pointer items-start gap-3 rounded-lg border border-border p-4 text-start hover:border-primary/50"
              >
                <RadioGroupItem id={`goal-${value}`} value={value} className="mt-1" />
                <span>
                  <span className="block font-semibold">{label}</span>
                  <span className="mt-1 block text-sm font-normal text-muted-foreground">{description}</span>
                </span>
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{copy.familiarityHeading}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={preferences.familiarity}
            onValueChange={(value) => updatePreferences({ familiarity: value as Familiarity })}
            className="grid gap-3 md:grid-cols-3"
            aria-label={copy.familiarityHeading}
          >
            {copy.familiarityOptions.map(([value, label]) => (
              <Label
                key={value}
                htmlFor={`familiarity-${value}`}
                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-border p-4 text-start hover:border-primary/50"
              >
                <RadioGroupItem id={`familiarity-${value}`} value={value} />
                <span className="font-medium">{label}</span>
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{copy.chapterHeading}</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={preferences.selectedChapter ?? "none"} onValueChange={setChapter}>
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
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CircleHelp aria-hidden="true" className="h-5 w-5 text-primary" />
            {copy.checkHeading}
          </CardTitle>
          <p className="text-sm text-muted-foreground leading-relaxed">{copy.checkIntro}</p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-lg border border-accent/40 bg-accent/10 p-4 text-sm leading-relaxed">
            <p className="font-semibold">{copy.checkDisclaimer}</p>
            <p className="mt-2 text-muted-foreground">{copy.reviewPending}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant={assessmentMode === "all" ? "default" : "outline"}
              onClick={startAllCheck}
              data-testid="button-placement-all-chapters"
            >
              {copy.checkAll}
            </Button>
            <Button
              type="button"
              variant={assessmentMode === "single" ? "default" : "outline"}
              onClick={startSingleCheck}
              disabled={!selectedUnit}
              data-testid="button-placement-selected-chapter"
            >
              {copy.checkOne}
            </Button>
            {assessmentMode !== "none" && (
              <Button type="button" variant="ghost" onClick={stopCheck} data-testid="button-placement-stop">
                {copy.stopCheck}
              </Button>
            )}
          </div>

          {assessmentMode === "all" && assessmentUnit && (
            <Badge variant="secondary" data-testid="placement-chapter-progress">
              {copy.checkProgress(assessmentUnit.number, HAFS_UNITS.length)} · {isAr ? assessmentUnit.titleAr : assessmentUnit.titleEn}
            </Badge>
          )}

          {!assessmentUnit ? (
            <p className="text-sm text-muted-foreground">{copy.checkChapterPrompt}</p>
          ) : !baseline ? (
            <p className="text-sm text-muted-foreground">{copy.checkChapterPrompt}</p>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-primary">{copy.baseline}</p>
                <h3 className="font-display text-lg leading-snug">{isAr ? baseline.promptAr : baseline.promptEn}</h3>
              </div>
              {optionButtons(baseline, baselineAnswer, answerBaseline)}

              {baselineAnswer && baselineCorrect && followUp && (
                <div className="space-y-4 border-s border-border ps-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{copy.followUp}</p>
                  <h3 className="font-display text-lg leading-snug">{isAr ? followUp.promptAr : followUp.promptEn}</h3>
                  {optionButtons(followUp, followUpAnswer, answerFollowUp)}
                </div>
              )}

              {checkFinished && signal && (
                <div role="status" className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                  <p className="font-semibold text-primary">{copy.resultHeading}</p>
                  <p className="mt-1 text-sm font-medium">
                    {signal.suggestion === "review" ? copy.resultReview : signal.suggestion === "ready-to-practice" ? copy.resultReady : copy.resultFamiliar}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{copy.suggestionOnly}</p>
                </div>
              )}
              {assessmentMode === "all" && checkFinished && (
                <Button type="button" onClick={advanceAllCheck} data-testid="button-placement-next-chapter">
                  {allChapterIndex === HAFS_UNITS.length - 1 ? copy.finishCheck : copy.nextChapter}
                </Button>
              )}
              {baselineAnswer && baselineCorrect && !followUp && (
                <div role="status" className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
                  {copy.resultFamiliar}
                </div>
              )}
            </div>
          )}

          {allCheckComplete && (
            <div role="status" className="rounded-lg border border-primary/30 bg-primary/5 p-4">
              <p className="font-semibold text-primary">{copy.allResults}</p>
              <p className="mt-1 text-sm text-muted-foreground">{copy.suggestionOnly}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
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
                    <div key={unit.id} className="flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3 py-2">
                      <span className="text-sm font-medium">{unit.number}. {isAr ? unit.titleAr : unit.titleEn}</span>
                      <Badge variant={chapterSignal ? "secondary" : "outline"}>{label}</Badge>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-primary/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb aria-hidden="true" className="h-5 w-5 text-primary" />
            {copy.startHeading}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{recommendationLabel}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="rounded-lg border border-border bg-muted/50 px-4 py-3 font-semibold">
            {suggestedUnit.number} · {isAr ? suggestedUnit.titleAr : suggestedUnit.titleEn}
          </p>
          <p className="text-sm text-muted-foreground">{copy.override}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline" className="gap-2">
              <Link href={`/lesson?unit=${suggestedUnit.id}`} data-testid="link-onboarding-lesson">
                <BookOpen aria-hidden="true" className="h-4 w-4" />
                {copy.lesson}
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link href={`/practice?unit=${suggestedUnit.id}`} data-testid="link-onboarding-practice">
                {copy.practice}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <Button type="button" variant="ghost" onClick={() => finish("home")} data-testid="button-onboarding-skip">
          {copy.skip}
        </Button>
        <Button type="button" onClick={() => finish("chapter")} data-testid="button-onboarding-continue" className="gap-2">
          {copy.continueGuest}
          <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
        </Button>
      </div>
    </div>
  );
}
