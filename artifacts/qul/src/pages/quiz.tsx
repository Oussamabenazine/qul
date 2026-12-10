import { useEffect, useState } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, BookOpen, Mic, ChevronLeft } from "lucide-react";
import { AudioButton } from "@workspace/qul-design-system/components/audio-button";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { PageTitle } from "@/components/shell";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { QUIZ_QUESTIONS } from "@/data/quiz-questions";
import { useLang } from "@/lib/i18n";
import { audioUrl } from "@/lib/session";

export default function QuizPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const search = useSearch();
  const [, nav] = useLocation();
  const unitParam = new URLSearchParams(search).get("unit");
  const unit = HAFS_UNITS.find((candidate) => candidate.id === unitParam);
  const questions = unit ? QUIZ_QUESTIONS.filter((question) => question.unitId === unit.id) : [];
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }, [unit?.id]);

  if (!unit) {
    return (
      <div>
        <PageTitle
          eyebrow={isAr ? "منهج حفص عن عاصم · تسع وحدات" : "Hafs ‘an ‘Asim Curriculum · 9 chapters"}
          title={isAr ? "اختر وحدة للاختبار" : "Choose a quiz chapter"}
          arabic="اختر وحدة"
        >
          {isAr
            ? "اختر وحدة من المنهج، ثم أجب عن أسئلة موضوعاتها مع شرح فوري ومصادر الدرس."
            : "Choose a chapter to answer questions about its lesson topics, with immediate explanations and lesson sources."}
        </PageTitle>
        <section
          aria-label={isAr ? "اختيار وحدة الاختبار" : "Choose a quiz chapter"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {HAFS_UNITS.map((candidate) => {
            const questionCount = QUIZ_QUESTIONS.filter((question) => question.unitId === candidate.id).length;
            return (
              <button
                key={candidate.id}
                type="button"
                onClick={() => nav(`/quiz?unit=${candidate.id}`)}
                data-testid={`button-quiz-unit-${candidate.id}`}
                className="min-h-36 rounded-2xl border border-border bg-card p-4 text-start transition hover:border-primary/50 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="block text-xs font-mono text-primary">{isAr ? `الوحدة ${candidate.number}` : `Chapter ${candidate.number}`}</span>
                <span className="mt-1 block font-semibold leading-snug">{isAr ? candidate.titleAr : candidate.titleEn}</span>
                <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">{isAr ? candidate.shortAr : candidate.shortEn}</span>
                <span className="mt-3 block text-xs font-medium text-primary">
                  {isAr ? `${questionCount} أسئلة` : `${questionCount} questions`}
                </span>
              </button>
            );
          })}
        </section>
      </div>
    );
  }

  const q = questions[idx];
  const answered = selected !== null;
  const isCorrect = selected === q.correctId;
  const source = unit.citations[0];

  const choose = (optId: string) => {
    if (answered) return;
    setSelected(optId);
    if (optId === q.correctId) setScore((current) => current + 1);
  };

  const next = () => {
    if (idx < questions.length - 1) {
      setIdx((current) => current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div>
      <PageTitle
        eyebrow={isAr ? `اختبار الوحدة ${unit.number} · حفص عن عاصم` : `Chapter ${unit.number} · Hafs ‘an ‘Asim`}
        title={isAr ? unit.titleAr : unit.titleEn}
        arabic={unit.titleAr}
      >
        {isAr ? unit.summaryAr : unit.summaryEn}
      </PageTitle>

      {finished ? (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[2rem] bg-card border border-border p-7 md:p-9 text-center space-y-5"
          data-testid="quiz-summary"
        >
          <span className="inline-grid place-items-center h-14 w-14 rounded-full bg-primary/10 text-primary mx-auto">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold">
              {isAr ? "تقدّم جميل — ما شاء الله" : "Nice progress"}
            </p>
            <h2 className="font-display text-3xl mt-1">
              {isAr ? `أجبت بدقة على ${score} من ${questions.length} أسئلة` : `You recognized ${score} of ${questions.length} rules`}
            </h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto leading-relaxed">
              {isAr
                ? `كل مراجعة هادئة ترسّخ موضوعات ${unit.titleAr} في ذهنك وتجعلك تقرأ القرآن بثقة أكبر.`
                : `Every calm review helps the ${unit.titleEn} topics feel more natural in your recitation.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={restart}
              data-testid="button-retake-quiz"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold"
            >
              <RotateCcw className="h-4 w-4" />
              {isAr ? "أعد الاختبار" : "Retake quiz"}
            </button>
            <button
              type="button"
              onClick={() => nav("/quiz")}
              data-testid="button-choose-another-quiz"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 min-h-12 text-sm font-medium"
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
              {isAr ? "اختر وحدة أخرى" : "Choose another chapter"}
            </button>
            <Link
              href={`/lesson?unit=${unit.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 min-h-12 text-sm font-medium"
            >
              <BookOpen className="h-4 w-4" />
              {isAr ? "مراجعة الدرس" : "Review lesson"}
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 min-h-12 text-sm font-medium"
            >
              <Mic className="h-4 w-4" />
              {isAr ? "التدريب الصوتي" : "Voice practice"}
            </Link>
          </div>
        </motion.section>
      ) : (
        <div className="space-y-5">
          <button
            type="button"
            onClick={() => nav("/quiz")}
            data-testid="button-change-quiz-chapter"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4"
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
            {isAr ? "تغيير الوحدة" : "Choose another chapter"}
          </button>
          <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>{isAr ? `السؤال ${idx + 1} من ${questions.length}` : `Question ${idx + 1} of ${questions.length}`}</span>
            <span className="font-medium text-primary">{isAr ? q.topicAr : q.topicEn}</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={idx + 1}
            aria-valuemin={1}
            aria-valuemax={questions.length}
            aria-label={isAr ? "تقدّم الاختبار" : "Quiz progress"}
            className="flex gap-1.5"
          >
            {questions.map((item, questionIndex) => (
              <span
                key={item.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  questionIndex < idx ? "bg-primary" : questionIndex === idx ? "bg-accent" : "bg-muted",
                )}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.section
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-[2rem] bg-card border border-border p-6 md:p-7 space-y-5"
            >
              <h2 className="font-display text-xl md:text-2xl leading-snug">
                {isAr ? q.promptAr : q.promptEn}
              </h2>

              {q.arabicSample && (
                <div className="rounded-2xl bg-secondary/55 border border-border/60 py-5 px-4 text-center">
                  <p dir="rtl" lang="ar" className="font-quran text-4xl md:text-5xl text-primary leading-relaxed">
                    {q.arabicSample}
                  </p>
                </div>
              )}

              {q.audioFile && (
                <AudioButton
                  src={audioUrl(q.audioFile)}
                  label={isAr ? "استمع للتلاوة النموذجية" : "Play model recitation"}
                  testId="button-quiz-audio"
                  className="w-full"
                />
              )}

              <div className="space-y-2.5">
                {q.options.map((option) => {
                  const chosen = selected === option.id;
                  const rightOption = option.id === q.correctId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={answered}
                      onClick={() => choose(option.id)}
                      data-testid={`quiz-opt-${option.id}`}
                      className={cn(
                        "w-full rounded-2xl border p-4 text-start text-sm font-medium transition flex items-center justify-between gap-3",
                        !answered && "bg-background border-border hover:border-primary/50 active:scale-[0.99]",
                        answered && rightOption && "bg-primary/10 border-primary text-foreground",
                        answered && chosen && !rightOption && "bg-accent/15 border-accent text-foreground",
                        answered && !chosen && !rightOption && "opacity-55 bg-background border-border",
                      )}
                    >
                      <span>{isAr ? option.ar : option.en}</span>
                      {answered && rightOption && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-secondary/70 border border-border p-4 space-y-2"
                  data-testid="quiz-explanation"
                >
                  <p className="text-sm font-semibold text-primary flex items-center gap-1.5">
                    {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <HelpCircle className="h-4 w-4 text-primary" />}
                    {isCorrect
                      ? isAr ? "تقدّم جميل — أصبت الحكم بدقة." : "Nice progress — you spotted the rule cleanly."
                      : isAr ? "محاولة طيبة — إليك توضيح القاعدة بهدوء:" : "Good try — here’s how this rule works:"}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {isAr ? q.explanationAr : q.explanationEn}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1 text-xs text-muted-foreground flex-wrap">
                    <span>{isAr ? `المصدر: ${source.bookAr} — ${source.authorAr}` : `Source: ${source.bookEn} — ${source.authorEn}`}</span>
                    <Link href={`/lesson?unit=${unit.id}`} className="text-primary font-medium hover:underline underline-offset-4">
                      {isAr ? "راجع الدرس" : "Review this chapter"}
                    </Link>
                  </div>
                </motion.div>
              )}

              {answered && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={next}
                    data-testid="button-quiz-next"
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold"
                  >
                    {idx < questions.length - 1
                      ? isAr ? "السؤال التالي" : "Next question"
                      : isAr ? "عرض النتيجة" : "See summary"}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                </div>
              )}
            </motion.section>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
