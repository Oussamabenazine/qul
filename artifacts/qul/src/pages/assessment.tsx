import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CircleHelp, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Alert, AlertDescription, AlertTitle } from "@workspace/qul-design-system/components/ui/alert";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { Progress } from "@workspace/qul-design-system/components/ui/progress";
import { useOnboarding } from "@/hooks/use-onboarding";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { QUIZ_QUESTIONS } from "@/data/quiz-questions";
import { formatLocalizedNumber, useLang } from "@/lib/i18n";
import { PageTitle } from "@/components/shell";

const ASSESSMENT_UNITS = ["makharij", "nun-sakinah", "mudud", "tafkhim", "waqf"];

const COPY = {
  en: {
    eyebrow: "Optional starter check",
    title: "What do you already know?",
    intro: "Five short theory questions can suggest a useful place to begin. This is not a level, certificate, or judgement of your recitation.",
    caveatTitle: "A small signal, not a diagnosis",
    caveat: "The check samples a few topics and cannot measure your full Tajweed knowledge. You can skip it or change your path at any time.",
    question: (number: number) => `Question ${number} of 5`,
    next: "Continue",
    nextQuestion: "Next question",
    skip: "Skip this check",
    finish: "Continue",
    correct: "That is right",
    incorrect: "Use this as a learning cue",
    explanation: "Why",
    resultEyebrow: "A starting suggestion",
    resultTitle: "Your answers can guide your first step",
    resultIntro: "This is only a suggestion from five theory questions, not a level assessment.",
    review: "A topic to explore",
    noReview: "Explore the chapter that interests you",
    goChapter: "Open suggested chapter",
    noSuggestion: "Browse the curriculum",
    continueIdentity: "Continue",
  },
  ar: {
    eyebrow: "اختبار تمهيدي اختياري",
    title: "ماذا تعرف مسبقًا؟",
    intro: "خمسة أسئلة نظرية قصيرة قد تقترح نقطة بداية مفيدة. هذا ليس تحديدًا للمستوى أو شهادة أو حكمًا على تلاوتك.",
    caveatTitle: "إشارة أولية وليست تشخيصًا",
    caveat: "يتناول الاختبار بعض الموضوعات فقط ولا يقيس كامل معرفتك بالتجويد. يمكنك تخطيه أو تغيير مسارك متى شئت.",
    question: (number: number) => `السؤال ${formatLocalizedNumber(number, "ar")} من ٥`,
    next: "متابعة",
    nextQuestion: "السؤال التالي",
    skip: "تخطي الاختبار",
    finish: "متابعة",
    correct: "إجابة صحيحة",
    incorrect: "اعتبرها نقطة للتعلّم",
    explanation: "التوضيح",
    resultEyebrow: "اقتراح للبداية",
    resultTitle: "قد تساعدك إجاباتك على اختيار أول خطوة",
    resultIntro: "هذا مجرد اقتراح من خمسة أسئلة نظرية، وليس تقييمًا لمستواك.",
    review: "موضوع لاستكشافه",
    noReview: "استكشف الباب الذي يهمك",
    goChapter: "افتح الباب المقترح",
    noSuggestion: "تصفّح المنهج",
    continueIdentity: "متابعة",
  },
} as const;

export default function AssessmentPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const copy = isAr ? COPY.ar : COPY.en;
  const { updatePreferences } = useOnboarding();
  const [, setLocation] = useLocation();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [suggestedUnitId, setSuggestedUnitId] = useState<string | null>(null);

  const questions = useMemo(
    () => ASSESSMENT_UNITS
      .map((unitId) => QUIZ_QUESTIONS.find((question) => question.unitId === unitId && !question.audioFile))
      .filter((question): question is (typeof QUIZ_QUESTIONS)[number] => Boolean(question)),
    [],
  );
  const currentQuestion = questions[questionIndex];
  const isAnswered = Boolean(currentQuestion && selectedOption);
  const correct = currentQuestion?.correctId === selectedOption;
  const firstReviewUnit = HAFS_UNITS.find((unit) => unit.id === suggestedUnitId);

  const selectAnswer = (optionId: string) => {
    if (!currentQuestion || selectedOption) return;
    setSelectedOption(optionId);
    setAnswers((current) => ({ ...current, [currentQuestion.id]: optionId }));
  };

  const continueAssessment = () => {
    if (!currentQuestion || !selectedOption) return;
    const nextIndex = questionIndex + 1;
    if (nextIndex < questions.length) {
      setQuestionIndex(nextIndex);
      setSelectedOption(null);
      return;
    }
    const nextAnswers = { ...answers, [currentQuestion.id]: selectedOption };
    const missed = questions.find((question) => {
      const answer = nextAnswers[question.id];
      return answer && answer !== question.correctId;
    });
    setSuggestedUnitId(missed?.unitId ?? null);
    updatePreferences({ suggestedChapter: missed?.unitId ?? null });
    setFinished(true);
  };

  const skipAssessment = () => setLocation("/identity?assessment=skipped");

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="mx-auto max-w-2xl space-y-6">
      <PageTitle eyebrow={copy.eyebrow} title={copy.title}>{copy.intro}</PageTitle>
      <Alert className="bg-muted/50">
        <CircleHelp aria-hidden="true" className="h-4 w-4" />
        <AlertTitle>{copy.caveatTitle}</AlertTitle>
        <AlertDescription>{copy.caveat}</AlertDescription>
      </Alert>

      {!finished && currentQuestion && (
        <>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm font-medium">
              <span>{copy.question(questionIndex + 1)}</span>
              <span className="text-muted-foreground">{formatLocalizedNumber(Math.round(((questionIndex + 1) / questions.length) * 100), lang)}%</span>
            </div>
            <Progress value={((questionIndex + 1) / questions.length) * 100} aria-label={copy.question(questionIndex + 1)} />
          </div>
          <Card data-testid={`assessment-question-${currentQuestion.id}`}>
            <CardHeader>
              <CardTitle className="font-display text-xl">
                {isAr ? currentQuestion.promptAr : currentQuestion.promptEn}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {currentQuestion.arabicSample && (
                <div dir="rtl" lang="ar" className="rounded-lg bg-secondary/60 px-4 py-5 text-center font-quran text-xl leading-relaxed text-primary">
                  {currentQuestion.arabicSample}
                </div>
              )}
              <div className="grid gap-2">
                {currentQuestion.options.map((option) => {
                  const chosen = option.id === selectedOption;
                  const isCorrectOption = option.id === currentQuestion.correctId;
                  return (
                    <Button
                      key={option.id}
                      type="button"
                      variant="outline"
                      disabled={isAnswered}
                      onClick={() => selectAnswer(option.id)}
                      data-testid={`button-assessment-${currentQuestion.id}-${option.id}`}
                      className={[
                        "h-auto min-h-12 justify-between whitespace-normal py-3 text-start",
                        isAnswered && isCorrectOption && "border-primary bg-secondary text-foreground hover:bg-secondary",
                        isAnswered && chosen && !isCorrectOption && "border-destructive bg-muted text-foreground hover:bg-muted",
                      ].filter(Boolean).join(" ")}
                      aria-pressed={chosen}
                    >
                      <span>{isAr ? option.ar : option.en}</span>
                      {isAnswered && isCorrectOption && <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />}
                      {isAnswered && chosen && !isCorrectOption && <X aria-hidden="true" className="h-4 w-4 shrink-0 text-destructive" />}
                    </Button>
                  );
                })}
              </div>
              {isAnswered && (
                <Alert
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className={correct
                    ? "border border-primary/60 bg-secondary text-foreground"
                    : "border border-destructive/60 bg-muted text-foreground"}
                >
                  <AlertTitle>{correct ? copy.correct : copy.incorrect}</AlertTitle>
                  <AlertDescription>
                    <strong>{copy.explanation}: </strong>
                    {isAr ? currentQuestion.explanationAr : currentQuestion.explanationEn}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button type="button" variant="ghost" onClick={skipAssessment} data-testid="button-assessment-skip">
              {copy.skip}
            </Button>
            <Button type="button" onClick={continueAssessment} disabled={!selectedOption} data-testid="button-assessment-next" className="gap-2">
              {questionIndex === questions.length - 1 ? copy.finish : copy.nextQuestion}
              {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </Button>
          </div>
        </>
      )}

      {finished && (
        <Card data-testid="assessment-result">
          <CardHeader>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">{copy.resultEyebrow}</p>
            <CardTitle className="font-display text-2xl">{copy.resultTitle}</CardTitle>
            <p className="text-sm leading-relaxed text-muted-foreground">{copy.resultIntro}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="font-medium">
              {firstReviewUnit
                ? `${copy.review}: ${isAr ? firstReviewUnit.titleAr : firstReviewUnit.titleEn}`
                : copy.noReview}
            </p>
            <div className="flex flex-wrap gap-3">
              {firstReviewUnit && (
                <Button asChild variant="outline" data-testid="link-assessment-chapter">
                  <Link href={`/lesson?unit=${firstReviewUnit.id}`}>{copy.goChapter}</Link>
                </Button>
              )}
              <Button type="button" onClick={() => setLocation("/identity")} data-testid="button-assessment-continue">
                {copy.continueIdentity}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
