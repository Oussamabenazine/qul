import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookMarked, Check, ExternalLink, Mic, BookOpenCheck } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCompleteLesson, getGetProgressQueryKey } from "@workspace/api-client-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@workspace/qul-design-system/components/ui/accordion";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/qul-design-system/components/ui/tabs";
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
  const sessionId = useSessionId();
  const qc = useQueryClient();
  const { toast } = useToast();
  const complete = useCompleteLesson();
  const [unitId, setUnitId] = useState(() => HAFS_UNITS.find((u) => u.id === unitParam)?.id ?? HAFS_UNITS[0].id);
  const [openTopic, setOpenTopic] = useState<string | undefined>(topicParam ?? undefined);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [progressVersion, setProgressVersion] = useState(0);

  useEffect(() => {
    if (unitParam && HAFS_UNITS.some((unit) => unit.id === unitParam)) setUnitId(unitParam);
  }, [unitParam]);

  useEffect(() => {
    setOpenTopic(topicParam ?? undefined);
  }, [topicParam, unitId]);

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
    const isSourceLink = hashId.startsWith("sources-");
    const targetId = isSourceLink ? "chapter-sources" : `topic-${topicParam}`;
    const target = document.getElementById(targetId);
    if (isSourceLink) setSourcesOpen(true);
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [topicParam, unit.id]);

  const selectUnit = (id: string) => {
    setUnitId(id);
    nav(`/lesson?unit=${id}`, { replace: true });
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

      <Tabs value={unit.id} onValueChange={selectUnit}>
        <section className="mb-7" aria-label={isAr ? "اختيار باب التجويد" : "Choose a Tajweed chapter"}>
          <p className="mb-2 text-xs text-muted-foreground">{isAr ? "اختر بابًا من المنهج" : "Choose a chapter from the curriculum"}</p>
          <TabsList aria-label={isAr ? "أبواب التجويد" : "Tajweed chapters"} className="grid h-auto w-full grid-cols-2 gap-2 sm:grid-cols-3">
            {HAFS_UNITS.map((candidate) => (
              <TabsTrigger
                key={candidate.id}
                value={candidate.id}
                data-testid={`tab-unit-${candidate.id}`}
                className="h-auto min-h-14 justify-start whitespace-normal text-start"
              >
                <span className="flex items-center gap-2">
                  <span className="shrink-0 font-mono text-[10px]">{candidate.number}</span>
                  <span className="min-w-0 leading-snug">{isAr ? candidate.titleAr : candidate.titleEn.split(" (")[0]}</span>
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </section>

        <TabsContent value={unit.id} className="mt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${unit.id}-${lang}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
          <section id="lesson-topic-list" data-tour="lesson-topic-list" className="space-y-2" aria-label={isAr ? "موضوعات الباب" : "Chapter topics"}>
            <Accordion type="single" collapsible value={openTopic} onValueChange={setOpenTopic} className="space-y-2">
            {unit.subRules.map((rule, index) => {
              const topicId = getTopicId(unit.id, index);
              const learned = Boolean(learningProgress.topics[topicId]?.learnedAt);
              return (
                <AccordionItem
                  key={rule.titleEn}
                  value={topicId}
                  id={`topic-${topicId}`}
                  data-testid={`card-topic-${topicId}`}
                  className="scroll-mt-24 rounded-2xl border border-border bg-card px-4 sm:px-5"
                >
                    <AccordionTrigger data-testid={`button-expand-topic-${topicId}`} className="min-h-16 py-3 text-start hover:no-underline">
                      <span className="flex min-w-0 flex-1 items-center justify-between gap-3 pe-3">
                        <span className="min-w-0">
                          <span className="mb-1 block text-xs font-semibold text-primary">{isAr ? `الموضوع ${index + 1}` : `Topic ${index + 1}`}</span>
                          <span className="block font-display text-base font-semibold leading-snug">{isAr ? rule.titleAr : rule.titleEn}</span>
                          {!isAr && <span dir="rtl" lang="ar" className="mt-1 block font-arabic text-base leading-relaxed text-primary">{rule.titleAr}</span>}
                        </span>
                        <span dir="rtl" lang="ar" className="shrink-0 rounded-lg bg-secondary px-3 py-2 font-quran text-xl text-primary">{rule.exampleAr}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4">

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

                    </AccordionContent>
                </AccordionItem>
              );
            })}
            </Accordion>
          </section>

          <Accordion
            type="single"
            collapsible
            value={sourcesOpen ? "chapter-sources" : undefined}
            onValueChange={(value) => setSourcesOpen(value === "chapter-sources")}
          >
            <AccordionItem id="chapter-sources" value="chapter-sources" className="rounded-xl border border-border bg-card px-4">
              <AccordionTrigger data-testid="button-expand-chapter-sources" className="min-h-12 py-3 text-start text-sm font-medium text-muted-foreground hover:no-underline hover:text-foreground">
                <span className="flex items-center gap-2">
                  <BookMarked aria-hidden="true" className="h-4 w-4 text-primary" />
                  {isAr ? "مصطلحات الباب ومصادره · بانتظار مراجعة المعلم" : "Chapter terms and sources · teacher review pending"}
                </span>
              </AccordionTrigger>
              <AccordionContent className="border-t border-border/70 pb-4 pt-3">
              <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
                {isAr
                  ? "تساعد إحالات قاف على تتبّع المصادر، ولا تعني اعتماد الدرس من معلم تجويد."
                  : "Qaf citations support source traceability; they do not mean a Tajweed teacher has approved this lesson."}
              </p>
              <div className="mb-3 flex flex-wrap items-center gap-1.5">
                <span className="me-1 text-xs text-muted-foreground">{isAr ? "مصطلحات الباب:" : "Chapter terms:"}</span>
                {unit.keyTerms.map((term) => <ArabicTerm key={term.ar} ar={term.ar} en={term.en} />)}
              </div>
              <div className="space-y-2">
                {unit.citations.map((source, index) => (
                  <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-start justify-between gap-3 rounded-lg bg-muted/40 p-3 text-xs hover:bg-muted" data-testid={`link-source-${unit.id}-${index + 1}`}>
                    <span>
                      <strong className="block text-foreground">{isAr ? source.bookAr : source.bookEn}</strong>
                      <span className="mt-1 block text-muted-foreground">{isAr ? `${source.authorAr} · ${source.refAr}` : `${source.authorEn} · ${source.refEn}`}</span>
                      <span className="mt-1 block leading-relaxed text-muted-foreground">{isAr ? source.summaryAr : source.summaryEn}</span>
                    </span>
                    <ExternalLink aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  </a>
                ))}
              </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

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
        </TabsContent>
      </Tabs>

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
