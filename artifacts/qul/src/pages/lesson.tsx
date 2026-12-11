import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookMarked, Check, ExternalLink, Mic, BookOpenCheck, CircleHelp } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCompleteLesson, getGetProgressQueryKey } from "@workspace/api-client-react";
import { Alert, AlertDescription, AlertTitle } from "@workspace/qul-design-system/components/ui/alert";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { useToast } from "@workspace/qul-design-system/hooks/use-toast";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { PageTitle } from "@/components/shell";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { useSessionId } from "@/hooks/use-session";
import { useLang, ArabicTerm } from "@/lib/i18n";
import { getTopicId, markTopicLearned, readLearningProgress } from "@/lib/learning-progress";

export default function LessonPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const search = useSearch();
  const [, nav] = useLocation();
  const params = new URLSearchParams(search);
  const unitParam = params.get("unit");
  const topicParam = params.get("topic");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const sessionId = useSessionId();
  const qc = useQueryClient();
  const { toast } = useToast();
  const complete = useCompleteLesson();
  const [unitId, setUnitId] = useState(() => HAFS_UNITS.find((u) => u.id === unitParam)?.id ?? HAFS_UNITS[0].id);
  const [progressVersion, setProgressVersion] = useState(0);

  useEffect(() => {
    if (unitParam && HAFS_UNITS.some((unit) => unit.id === unitParam)) setUnitId(unitParam);
  }, [unitParam]);

  const learningProgress = useMemo(
    () => readLearningProgress(sessionId),
    [progressVersion, sessionId],
  );
  const unitIndex = Math.max(0, HAFS_UNITS.findIndex((unit) => unit.id === unitId));
  const unit = HAFS_UNITS[unitIndex];
  const nextUnit = HAFS_UNITS[(unitIndex + 1) % HAFS_UNITS.length];

  useEffect(() => {
    if (!topicParam) return;
    const hashId = window.location.hash.replace(/^#/, "");
    const targetId = hashId.startsWith("sources-") ? hashId : `topic-${topicParam}`;
    const target = document.getElementById(targetId);
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [topicParam, unit.id]);

  const selectUnit = (id: string, shouldFocus = false) => {
    setUnitId(id);
    nav(`/lesson?unit=${id}`, { replace: true });
    if (shouldFocus) tabRefs.current[id]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextKey = isAr ? "ArrowLeft" : "ArrowRight";
    const prevKey = isAr ? "ArrowRight" : "ArrowLeft";
    let targetIndex: number | null = null;
    if (event.key === nextKey) targetIndex = (index + 1) % HAFS_UNITS.length;
    else if (event.key === prevKey) targetIndex = (index - 1 + HAFS_UNITS.length) % HAFS_UNITS.length;
    else if (event.key === "Home") targetIndex = 0;
    else if (event.key === "End") targetIndex = HAFS_UNITS.length - 1;
    if (targetIndex !== null) {
      event.preventDefault();
      selectUnit(HAFS_UNITS[targetIndex].id, true);
    }
  };

  const completeChapter = () =>
    complete.mutate(
      { data: { sessionId } },
      {
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: getGetProgressQueryKey({ sessionId }) });
          nav(`/practice?unit=${unit.id}`);
        },
        onError: () =>
          toast({
            title: isAr ? "تعذّر حفظ إتمام الدرس" : "Couldn't mark the lesson complete",
            description: isAr ? "حاول مجددًا بعد لحظة." : "Please try again in a moment.",
          }),
      },
    );

  const markLearned = (topicId: string) => {
    markTopicLearned(sessionId, unit.id, topicId);
    setProgressVersion((version) => version + 1);
  };

  return (
    <div>
      <PageTitle
        eyebrow={isAr ? `منهج حفص عن عاصم · الباب ${unit.number} من ٠٩` : `Hafs ‘an ‘Asim curriculum · Chapter ${unit.number} of 09`}
        title={isAr ? unit.titleAr : unit.titleEn}
        arabic={unit.titleAr}
      >
        {isAr ? unit.summaryAr : unit.summaryEn}
      </PageTitle>

      <section className="mb-7" aria-label={isAr ? "اختيار باب التجويد" : "Choose a Tajweed chapter"}>
        <p className="mb-2 text-xs text-muted-foreground">{isAr ? "اختر بابًا من المنهج" : "Choose a chapter from the curriculum"}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="tablist" aria-label={isAr ? "أبواب التجويد" : "Tajweed chapters"}>
          {HAFS_UNITS.map((candidate, index) => {
            const active = candidate.id === unit.id;
            return (
              <button
                key={candidate.id}
                ref={(element) => { tabRefs.current[candidate.id] = element; }}
                id={`tab-unit-${candidate.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`panel-unit-${candidate.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => selectUnit(candidate.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                data-testid={`tab-unit-${candidate.id}`}
                className={cn(
                  "inline-flex min-h-14 items-center gap-2 rounded-xl border px-3 py-2 text-start text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                <span className={cn("shrink-0 font-mono text-[10px]", active ? "text-primary-foreground/80" : "text-muted-foreground")}>{candidate.number}</span>
                <span className="min-w-0 leading-snug">{isAr ? candidate.titleAr : candidate.titleEn.split(" (")[0]}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        <span className="me-1 text-xs text-muted-foreground">{isAr ? "مصطلحات الباب:" : "Chapter terms:"}</span>
        {unit.keyTerms.map((term) => <ArabicTerm key={term.ar} ar={term.ar} en={term.en} />)}
      </div>

      <Alert className="mb-5 bg-muted/50">
        <CircleHelp aria-hidden="true" className="h-4 w-4" />
        <AlertTitle>{isAr ? "المحتوى قيد المراجعة العلمية" : "Content awaits teacher review"}</AlertTitle>
        <AlertDescription>
          {isAr
            ? "روابط قاف تساعد على تتبّع المراجع، لكنها لا تعني اعتماد الدرس من شيخ أو معلم تجويد."
            : "Qaf links make references traceable; they do not mean a Tajweed teacher has approved this lesson."}
        </AlertDescription>
      </Alert>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${unit.id}-${lang}`}
          id={`panel-unit-${unit.id}`}
          role="tabpanel"
          aria-labelledby={`tab-unit-${unit.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="space-y-5"
        >
          <section className="space-y-3" aria-label={isAr ? "موضوعات الباب" : "Chapter topics"}>
            {unit.subRules.map((rule, index) => {
              const topicId = getTopicId(unit.id, index);
              const learned = Boolean(learningProgress.topics[topicId]?.learnedAt);
              return (
                <article
                  key={rule.titleEn}
                  id={`topic-${topicId}`}
                  data-testid={`card-topic-${topicId}`}
                  className="scroll-mt-24 rounded-2xl border border-border bg-card p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-semibold text-primary">
                        {isAr ? `الموضوع ${index + 1}` : `Topic ${index + 1}`}
                      </p>
                      <h2 className="font-display text-lg leading-snug">{isAr ? rule.titleAr : rule.titleEn}</h2>
                      {!isAr && <p dir="rtl" lang="ar" className="mt-1 font-arabic text-base text-primary">{rule.titleAr}</p>}
                    </div>
                    <span dir="rtl" lang="ar" className="shrink-0 rounded-lg bg-secondary px-3 py-2 font-quran text-xl text-primary">
                      {rule.exampleAr}
                    </span>
                  </div>

                  {rule.formulaAr && (
                    <p dir="rtl" lang="ar" className="mt-3 rounded-lg bg-muted/50 px-3 py-2 text-sm font-semibold text-primary">
                      {rule.formulaAr}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{isAr ? rule.descAr : rule.descEn}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button asChild size="sm" data-testid={`link-practice-${topicId}`}>
                      <Link href={`/practice?unit=${unit.id}&topic=${topicId}`}>
                        <Mic aria-hidden="true" className="me-2 h-4 w-4" />
                        {isAr ? "تدرّب على الموضوع" : "Practise this topic"}
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" data-testid={`link-quiz-${topicId}`}>
                      <Link href={`/quiz?unit=${unit.id}&topic=${topicId}`}>
                        <BookOpenCheck aria-hidden="true" className="me-2 h-4 w-4" />
                        {isAr ? "اختبر فهمك" : "Check this topic"}
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={learned}
                      onClick={() => markLearned(topicId)}
                      data-testid={`button-mark-topic-${topicId}`}
                    >
                      <Check aria-hidden="true" className="me-2 h-4 w-4" />
                      {learned ? (isAr ? "تمت مراجعته" : "Reviewed") : (isAr ? "علّمتُه" : "Mark as read")}
                    </Button>
                  </div>

                  <details id={`sources-${topicId}`} className="mt-4 border-t border-border/70 pt-3">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground">
                      <BookMarked aria-hidden="true" className="h-4 w-4 text-primary" />
                      {isAr ? "مراجع الباب · قاف · بانتظار مراجعة المعلم" : "Chapter sources · Qaf · teacher review pending"}
                    </summary>
                    <div className="mt-2 space-y-2">
                      {unit.citations.map((source) => (
                        <a
                          key={source.url}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-3 rounded-lg bg-muted/40 p-3 text-xs hover:bg-muted"
                          data-testid={`link-source-${topicId}`}
                        >
                          <span>
                            <strong className="block text-foreground">{isAr ? source.bookAr : source.bookEn}</strong>
                            <span className="mt-1 block text-muted-foreground">
                              {isAr ? `${source.authorAr} · ${source.refAr}` : `${source.authorEn} · ${source.refEn}`}
                            </span>
                            <span className="mt-1 block leading-relaxed text-muted-foreground">{isAr ? source.summaryAr : source.summaryEn}</span>
                          </span>
                          <ExternalLink aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </details>
                </article>
              );
            })}
          </section>

          <section className="rounded-2xl border border-border bg-secondary/40 p-4 sm:p-5">
            <h2 className="font-semibold">{isAr ? "تطبيقات في التلاوة" : "Apply it in recitation"}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed">
              {(isAr ? unit.voiceTipsAr : unit.voiceTipsEn).map((tip) => (
                <li key={tip} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        </motion.div>
      </AnimatePresence>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <Button type="button" variant="outline" onClick={() => selectUnit(nextUnit.id)} data-testid="button-next-unit">
          {isAr ? `الباب التالي: ${nextUnit.titleAr}` : `Next chapter: ${nextUnit.titleEn.split(" (")[0]}`}
          <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
        </Button>
        <Button
          type="button"
          onClick={completeChapter}
          disabled={complete.isPending || !sessionId}
          data-testid="button-complete-lesson"
        >
          <Check className="me-2 h-4 w-4" />
          {complete.isPending
            ? isAr ? "جارٍ الحفظ…" : "Saving…"
            : isAr ? "ابدأ تدريب هذا الباب" : "Practise this chapter"}
          <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
        </Button>
      </div>
    </div>
  );
}
