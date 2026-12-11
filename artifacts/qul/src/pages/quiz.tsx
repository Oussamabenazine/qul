import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { ArrowRight, BookOpen, CheckCircle2, CircleHelp, Mic, RotateCcw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@workspace/qul-design-system/components/ui/alert";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { Progress } from "@workspace/qul-design-system/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@workspace/qul-design-system/components/ui/accordion";
import { AudioButton } from "@workspace/qul-design-system/components/audio-button";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { PageTitle } from "@/components/shell";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import type { QuizQuestion } from "@/data/quiz-questions";
import { TOPIC_QUIZ_QUESTIONS } from "@/data/topic-quiz-questions";
import { useSessionId } from "@/hooks/use-session";
import { useLang } from "@/lib/i18n";
import { audioUrl } from "@/lib/session";
import { recordLearningQuizAttempt } from "@/lib/learning-progress";

const TEXT = {
  en: {
    eyebrow: "Check your understanding",
    title: "Choose a quiz",
    intro: "Choose a topic check, a full chapter set, or a short mixed review across the curriculum.",
    chapterQuiz: "Chapter quiz",
    chapterCount: (count: number) => `${count} topic${count === 1 ? "" : "s"} · ${count * 3} questions`,
    topicQuiz: "Topic quiz",
    topicQuizDetail: "Choose a topic from its lesson, then answer three focused questions.",
    mixed: "Mixed review",
    mixedDetail: "One question from each lesson topic across the nine chapters.",
    startMixed: "Start mixed review",
    startChapter: "Start chapter quiz",
    question: (index: number, total: number) => `Question ${index} of ${total}`,
    pending: "Draft quiz content awaits qualified Tajweed teacher review.",
    explanation: "Why",
    correct: "Correct",
    missed: "Keep exploring",
    result: (score: number, total: number) => `You answered ${score} of ${total} correctly in this set.`,
    resultNote: "This result describes only this attempt; it is not a measure of recitation or overall mastery.",
    next: "Next question",
    seeResult: "See result",
    retake: "Try this set again",
    chooseAnother: "Choose another quiz",
    reviewLesson: "Review this topic",
    practice: "Practise this topic",
    chapterReview: "Review this chapter",
    sourcePending: "View cited source",
  },
  ar: {
    eyebrow: "تحقّق من فهمك",
    title: "اختر اختبارًا",
    intro: "اختر اختبار موضوع أو مجموعة باب كاملة أو مراجعة قصيرة متنوعة عبر المنهج.",
    chapterQuiz: "اختبار الباب",
    chapterCount: (count: number) => `${count} موضوع · ${count * 3} سؤالًا`,
    topicQuiz: "اختبار الموضوع",
    topicQuizDetail: "اختر موضوعًا من الدرس ثم أجب عن ثلاثة أسئلة مركّزة.",
    mixed: "مراجعة متنوعة",
    mixedDetail: "سؤال واحد من كل موضوع تعليمي في الأبواب التسعة.",
    startMixed: "ابدأ المراجعة المتنوعة",
    startChapter: "ابدأ اختبار الباب",
    question: (index: number, total: number) => `السؤال ${index} من ${total}`,
    pending: "أسئلة المسودة بانتظار مراجعة معلم تجويد مؤهل.",
    explanation: "التوضيح",
    correct: "إجابة صحيحة",
    missed: "واصل الاستكشاف",
    result: (score: number, total: number) => `أجبت عن ${score} من ${total} إجابة صحيحة في هذه المجموعة.`,
    resultNote: "تصف النتيجة هذه المحاولة فقط، وليست مقياسًا للتلاوة أو الإتقان العام.",
    next: "السؤال التالي",
    seeResult: "عرض النتيجة",
    retake: "أعد هذه المجموعة",
    chooseAnother: "اختر اختبارًا آخر",
    reviewLesson: "راجع هذا الموضوع",
    practice: "تدرّب على هذا الموضوع",
    chapterReview: "راجع هذا الباب",
    sourcePending: "عرض المصدر",
  },
} as const;

export default function QuizPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const text = isAr ? TEXT.ar : TEXT.en;
  const search = useSearch();
  const [, nav] = useLocation();
  const sessionId = useSessionId();
  const params = new URLSearchParams(search);
  const unitId = params.get("unit");
  const topicId = params.get("topic");
  const modeParam = params.get("mode");
  const unit = HAFS_UNITS.find((candidate) => candidate.id === unitId);
  const topicQuiz = Boolean(unit && topicId);
  const mixedQuiz = modeParam === "mixed";

  const questions = useMemo<QuizQuestion[]>(() => {
    if (topicQuiz) {
      return TOPIC_QUIZ_QUESTIONS.filter((question) => question.unitId === unitId && question.topicId === topicId);
    }
    if (mixedQuiz) {
      return TOPIC_QUIZ_QUESTIONS.filter((question) => question.id.endsWith("-formula"));
    }
    if (unit) return TOPIC_QUIZ_QUESTIONS.filter((question) => question.unitId === unit.id);
    return [];
  }, [mixedQuiz, topicId, topicQuiz, unit?.id, unitId]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }, [modeParam, topicId, unitId]);

  if (!unit && !mixedQuiz) {
    return (
      <div className="space-y-6">
        <PageTitle eyebrow={text.eyebrow} title={text.title}>{text.intro}</PageTitle>
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-xl">{text.mixed}</CardTitle>
            <p className="text-sm text-muted-foreground">{text.mixedDetail}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild data-testid="button-start-mixed-quiz">
              <Link href="/quiz?mode=mixed">{text.startMixed}</Link>
            </Button>
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <BookOpen aria-hidden="true" className="h-4 w-4 text-primary" />
              <span>{text.topicQuizDetail}</span>
              <Button asChild variant="link" data-testid="link-quiz-curriculum">
                <Link href="/lesson">{isAr ? "افتح المنهج" : "Open curriculum"}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <section id="quiz-scope" data-tour="quiz-scope" aria-label={isAr ? "اختيار الباب" : "Choose a chapter"}>
          <h2 className="mb-3 font-display text-xl">{isAr ? "اختبار حسب الباب" : "Choose a chapter"}</h2>
          <Accordion type="single" collapsible className="space-y-2">
          {HAFS_UNITS.map((candidate) => (
            <AccordionItem key={candidate.id} value={candidate.id} data-testid={`card-quiz-chapter-${candidate.id}`} className="rounded-xl border border-border bg-card px-4">
              <AccordionTrigger data-testid={`button-expand-quiz-chapter-${candidate.id}`} className="min-h-16 py-3 text-start hover:no-underline">
                <span className="min-w-0 pe-3 text-start">
                  <span className="block text-xs font-semibold text-primary">{isAr ? `الباب ${candidate.number}` : `Chapter ${candidate.number}`}</span>
                  <span className="mt-1 block font-medium leading-snug">{isAr ? candidate.titleAr : candidate.titleEn}</span>
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">{text.chapterCount(candidate.subRules.length)}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-wrap gap-2">
                <Button asChild size="sm" data-testid={`button-start-chapter-quiz-${candidate.id}`}>
                  <Link href={`/quiz?mode=chapter&unit=${candidate.id}`}>{text.startChapter}</Link>
                </Button>
                <Button asChild variant="outline" size="sm" data-testid={`link-chapter-topic-quizzes-${candidate.id}`}>
                  <Link href={`/lesson?unit=${candidate.id}`}>{isAr ? "اختبارات الموضوعات" : "Topic quizzes"}</Link>
                </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
          </Accordion>
        </section>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="space-y-5">
        <PageTitle eyebrow={text.eyebrow} title={text.title}>{text.intro}</PageTitle>
        <Alert>
          <CircleHelp aria-hidden="true" className="h-4 w-4" />
          <AlertTitle>{isAr ? "لا توجد أسئلة لهذا الموضوع بعد" : "No questions for this topic yet"}</AlertTitle>
          <AlertDescription>
            {isAr ? "اختر موضوعًا آخر من المنهج." : "Choose another topic from the curriculum."}
          </AlertDescription>
        </Alert>
        <Button asChild variant="outline"><Link href="/lesson">{isAr ? "العودة إلى المنهج" : "Back to curriculum"}</Link></Button>
      </div>
    );
  }

  const question = questions[index];
  const answered = selected !== null;
  const isCorrect = selected === question.correctId;
  const attemptMode = topicQuiz ? "topic" : mixedQuiz ? "mixed" : "chapter";
  const quizUnitIds = mixedQuiz ? HAFS_UNITS.map((candidate) => candidate.id) : unit ? [unit.id] : [];
  const selectedTopicId = topicQuiz ? topicId ?? undefined : question.topicId;

  const choose = (optionId: string) => {
    if (answered) return;
    setSelected(optionId);
    if (optionId === question.correctId) setScore((current) => current + 1);
  };

  const next = () => {
    if (index < questions.length - 1) {
      setIndex((current) => current + 1);
      setSelected(null);
      return;
    }
    const finalScore = score;
    recordLearningQuizAttempt(sessionId, {
      mode: attemptMode,
      unitIds: quizUnitIds,
      topicId: attemptMode === "topic" ? selectedTopicId : undefined,
      score: finalScore,
      total: questions.length,
    });
    setFinished(true);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const relatedUnit = unit ?? HAFS_UNITS.find((candidate) => candidate.id === question.unitId);
  const scopeLabel = topicQuiz
    ? isAr ? `اختبار موضوع · ${relatedUnit?.titleAr ?? ""}` : `Topic quiz · ${relatedUnit?.titleEn ?? ""}`
    : mixedQuiz
      ? text.mixed
      : isAr ? `اختبار الباب · ${relatedUnit?.titleAr ?? ""}` : `Chapter quiz · ${relatedUnit?.titleEn ?? ""}`;
  const relatedTopicIndex = relatedUnit?.subRules.findIndex((_, topicIndex) => `${relatedUnit.id}-topic-${topicIndex + 1}` === question.topicId) ?? -1;
  const relatedTopic = relatedUnit && relatedTopicIndex >= 0 ? relatedUnit.subRules[relatedTopicIndex] : undefined;
  const contextPath = relatedUnit && question.topicId
    ? `?unit=${relatedUnit.id}&topic=${question.topicId}`
    : relatedUnit ? `?unit=${relatedUnit.id}` : "";
  const sourceHref = relatedUnit && question.topicId
    ? `/lesson?unit=${relatedUnit.id}&topic=${question.topicId}#sources-${question.topicId}`
    : relatedUnit ? `/lesson?unit=${relatedUnit.id}` : "/lesson";
  const quizTitle = topicQuiz && relatedTopic
    ? isAr ? relatedTopic.titleAr : relatedTopic.titleEn
    : mixedQuiz
      ? text.mixed
      : relatedUnit
        ? isAr ? relatedUnit.titleAr : relatedUnit.titleEn
        : text.title;

  return (
    <div className="space-y-5">
      <PageTitle
        eyebrow={topicQuiz ? (isAr ? "اختبار موضوع · ٣ أسئلة" : "Topic quiz · 3 questions") : mixedQuiz ? text.mixed : (isAr ? `اختبار الباب ${relatedUnit?.number}` : `Chapter ${relatedUnit?.number} quiz`)}
        title={quizTitle}
        arabic={topicQuiz && relatedTopic ? relatedTopic.titleAr : relatedUnit?.titleAr}
      >
        {relatedUnit ? (isAr ? relatedUnit.summaryAr : relatedUnit.summaryEn) : text.intro}
      </PageTitle>

      <p data-testid="status-quiz-review" className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
        <CircleHelp aria-hidden="true" className="h-4 w-4" />
        <span>{text.pending}</span>
      </p>

      {finished ? (
        <Card data-testid="quiz-summary">
          <CardHeader className="items-center text-center">
            <p className="text-xs font-semibold text-primary">{scopeLabel}</p>
            <span className="grid h-14 w-14 place-items-center rounded-full bg-secondary text-primary">
              <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
            </span>
            <CardTitle className="font-display text-2xl">{text.result(score, questions.length)}</CardTitle>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">{text.resultNote}</p>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-center gap-2">
            <Button type="button" variant="outline" onClick={restart} data-testid="button-retake-quiz">
              <RotateCcw aria-hidden="true" className="me-2 h-4 w-4" />
              {text.retake}
            </Button>
            <Button asChild variant="outline" data-testid="button-choose-another-quiz">
              <Link href="/quiz">{text.chooseAnother}</Link>
            </Button>
            {relatedUnit && question.topicId && (
              <>
                <Button asChild variant="outline" data-testid="link-quiz-review-topic">
                  <Link href={`/lesson${contextPath}`}>{text.reviewLesson}</Link>
                </Button>
                <Button asChild data-testid="link-quiz-practise-topic">
                  <Link href={`/practice${contextPath}`}>
                    <Mic aria-hidden="true" className="me-2 h-4 w-4" />
                    {text.practice}
                  </Link>
                </Button>
              </>
            )}
            {relatedUnit && !question.topicId && (
              <Button asChild data-testid="link-quiz-review-chapter">
                <Link href={`/lesson?unit=${relatedUnit.id}`}>{text.chapterReview}</Link>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card data-testid={`quiz-question-${question.id}`}>
          <CardHeader className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-medium">{scopeLabel}</span>
              <span className="text-muted-foreground">{text.question(index + 1, questions.length)}</span>
              <span className="text-end text-xs font-medium text-primary">{isAr ? question.topicAr : question.topicEn}</span>
            </div>
            <Progress value={((index + 1) / questions.length) * 100} aria-label={text.question(index + 1, questions.length)} />
            <p className="text-xs text-muted-foreground" aria-live="polite">
              {isAr ? `الإجابات الصحيحة حتى الآن: ${score}` : `Correct so far: ${score}`}
            </p>
            <CardTitle className="font-display text-xl leading-snug">{isAr ? question.promptAr : question.promptEn}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {question.arabicSample && (
              <div dir="rtl" lang="ar" className="rounded-xl bg-secondary/50 px-4 py-5 text-center font-quran text-2xl leading-relaxed text-primary">
                {question.arabicSample}
              </div>
            )}
            {question.audioFile && (
              <AudioButton src={audioUrl(question.audioFile)} label={isAr ? "استمع إلى التلاوة" : "Play recitation"} testId="button-quiz-audio" className="w-full" />
            )}
            <div className="grid gap-2">
              {question.options.map((option) => {
                const chosen = selected === option.id;
                const right = option.id === question.correctId;
                return (
                  <Button
                    key={option.id}
                    type="button"
                    variant={answered && (chosen || right) ? "secondary" : "outline"}
                    disabled={answered}
                    onClick={() => choose(option.id)}
                    data-testid={`quiz-option-${question.id}-${option.id}`}
                    className={cn("h-auto min-h-12 justify-between whitespace-normal py-3 text-start", answered && !chosen && !right && "opacity-60")}
                  >
                    <span>{isAr ? option.ar : option.en}</span>
                    {answered && right && <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />}
                  </Button>
                );
              })}
            </div>
            {answered && (
              <Alert data-testid="quiz-explanation" className="bg-muted/50">
                <AlertTitle>{isCorrect ? text.correct : text.missed}</AlertTitle>
                <AlertDescription className="space-y-2">
                  <p><strong>{text.explanation}: </strong>{isAr ? question.explanationAr : question.explanationEn}</p>
                  {relatedUnit && (
                    <Link href={sourceHref} className="inline-flex items-center gap-1 text-xs font-medium text-primary underline underline-offset-2">
                      {text.sourcePending}
                    </Link>
                  )}
                </AlertDescription>
              </Alert>
            )}
            {answered && (
              <div className="flex justify-end">
                <Button type="button" onClick={next} data-testid="button-quiz-next">
                  {index < questions.length - 1 ? text.next : text.seeResult}
                  <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
