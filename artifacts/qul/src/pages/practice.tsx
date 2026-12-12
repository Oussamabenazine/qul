import { useEffect, useState } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { ArrowLeft, ArrowRight, CircleHelp } from "lucide-react";
import type { DrillType } from "@workspace/api-client-react";
import { AudioButton } from "@workspace/qul-design-system/components/audio-button";
import { Recorder } from "@workspace/qul-design-system/components/recorder";
import { Alert, AlertDescription } from "@workspace/qul-design-system/components/ui/alert";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/qul-design-system/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/qul-design-system/components/ui/tabs";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { RatingBar } from "@/components/rating";
import { EarTrainingDrill } from "@/components/ear-training-drill";
import { TajweedExample } from "@/components/tajweed-example";
import { TopicVisualGuide } from "@/components/topic-visual-guide";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { getTopicId } from "@/lib/learning-progress";
import { formatLocalizedNumber, useLang } from "@/lib/i18n";
import { audioUrl } from "@/lib/session";
import { useSessionId } from "@/hooks/use-session";
import { PageTitle } from "@/components/shell";

type TopicPracticeMode = "letter" | "slow" | "alternation" | "word" | "quranic";

const COPY = {
  en: {
    chooseEyebrow: "Guided practice",
    chooseChapter: "Choose a chapter",
    chooseTopic: "Choose a topic",
    practiceChapter: "Practice chapter",
    back: "Chapter topics",
    chapter: (number: string) => `Chapter ${number}`,
    exampleLabel: "Practice example",
    letterHint: "Apply the rule to this example.",
    slowHint: "Recite slowly; reviewed model audio plays at half speed when available.",
    alternationHint: "A reviewed contrasting example is not available for this topic yet.",
    wordHint: "Read the example as a word, then connect it smoothly.",
    quranicHint: "Source-linked Quranic practice is not connected yet.",
    modelAudio: "Play reviewed model",
    slowAudio: "Play slowly",
    audioUnavailable: "No teacher-reviewed recording is available for this example yet.",
    quranicPlaceholder: "Verse text and source are unavailable until a teacher reviews the Quranic example and Tajweed annotations. The plain example remains above.",
    quiz: "Topic quiz",
  },
  ar: {
    chooseEyebrow: "التدريب الموجّه",
    chooseChapter: "اختر بابًا",
    chooseTopic: "اختر موضوعًا",
    practiceChapter: "باب التدريب",
    back: "موضوعات الباب",
    chapter: (number: string) => `الباب ${formatLocalizedNumber(Number(number), "ar")}`,
    exampleLabel: "مثال التدريب",
    letterHint: "طبّق الحكم على هذا المثال.",
    slowHint: "اقرأ ببطء؛ يتوفر تشغيل النموذج بنصف السرعة عند وجود تسجيل مُراجع.",
    alternationHint: "لا يتوفر مثال متقابل مُراجع لهذا الموضوع بعد.",
    wordHint: "اقرأ المثال كلمةً، ثم صِلها بسلاسة.",
    quranicHint: "التدريب القرآني المرتبط بالمصدر غير متصل بعد.",
    modelAudio: "تشغيل النموذج المُراجع",
    slowAudio: "تشغيل ببطء",
    audioUnavailable: "لا يتوفر تسجيل نموذجي مُراجع لهذا المثال بعد.",
    quranicPlaceholder: "لا يتوفر نص الآية ومصدرها حتى يراجع معلّم المثال القرآني وعلامات التجويد؛ ويبقى المثال النصّي ظاهرًا أعلاه.",
    quiz: "اختبار الموضوع",
  },
} as const;

const TOPIC_MODES: { id: TopicPracticeMode; en: string; ar: string }[] = [
  { id: "letter", en: "Letter", ar: "الحرف" },
  { id: "slow", en: "Slow", ar: "ببطء" },
  { id: "alternation", en: "Alternate", ar: "تناوب" },
  { id: "word", en: "Word", ar: "الكلمة" },
  { id: "quranic", en: "Qur’an", ar: "قرآني" },
];

type PracticeHintKey = "letterHint" | "slowHint" | "alternationHint" | "wordHint" | "quranicHint";
const MODE_HINTS: Record<TopicPracticeMode, PracticeHintKey> = {
  letter: "letterHint",
  slow: "slowHint",
  alternation: "alternationHint",
  word: "wordHint",
  quranic: "quranicHint",
};

export default function PracticePage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const copy = isAr ? COPY.ar : COPY.en;
  const search = useSearch();
  const [, navigate] = useLocation();
  const params = new URLSearchParams(search);
  const unitParam = params.get("unit");
  const topicParam = params.get("topic");
  const unit = HAFS_UNITS.find((candidate) => candidate.id === unitParam) ?? HAFS_UNITS[0];
  const topicIndex = topicParam
    ? unit.subRules.findIndex((_, index) => getTopicId(unit.id, index) === topicParam)
    : -1;
  const rule = topicIndex >= 0 ? unit.subRules[topicIndex] : undefined;
  const topicId = rule ? getTopicId(unit.id, topicIndex) : "";
  const sessionId = useSessionId();
  const [topicMode, setTopicMode] = useState<TopicPracticeMode>("letter");

  useEffect(() => {
    setTopicMode("letter");
  }, [topicId]);

  const openChapter = (id: string) => navigate(`/practice?unit=${id}`);
  const promptKey = `${unit.id}-rule-${topicIndex + 1}`;
  const drillType: DrillType = "quran_example";
  const canRecord = topicMode !== "alternation" && topicMode !== "quranic";
  const hintKey = MODE_HINTS[topicMode];

  if (!rule) {
    return (
      <div className="space-y-5">
        <PageTitle eyebrow={copy.chooseEyebrow} title={copy.chooseChapter} />
        <Select value={unit.id} onValueChange={openChapter}>
          <SelectTrigger data-testid="select-practice-chapter" aria-label={copy.practiceChapter}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {HAFS_UNITS.map((candidate) => (
              <SelectItem key={candidate.id} value={candidate.id}>
                {formatLocalizedNumber(Number(candidate.number), lang, 2)} · {isAr ? candidate.titleAr : candidate.titleEn}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <section id="practice-topic-selection" data-tour="practice-topic-selection" aria-label={copy.chooseTopic} className="space-y-2">
          <h2 className={cn("border-b border-border pb-3 text-base font-semibold", isAr ? "font-arabic" : "font-display")}>
            {copy.chooseTopic}
          </h2>
          {unit.subRules.map((candidate, index) => (
            <Button
              key={candidate.titleEn}
              asChild
              variant="outline"
              data-testid={`button-practice-prompt-${unit.id}-${index + 1}`}
              className="h-auto min-h-12 w-full justify-between gap-3 whitespace-normal px-4 py-3 text-start"
            >
              <Link href={`/practice?unit=${unit.id}&topic=${getTopicId(unit.id, index)}`}>
                <span className="min-w-0 font-medium leading-snug">{isAr ? candidate.titleAr : candidate.titleEn}</span>
                {candidate.formulaAr && (
                  <span dir="rtl" lang="ar" className="shrink-0 font-arabic text-sm text-muted-foreground">
                    {candidate.formulaAr}
                  </span>
                )}
              </Link>
            </Button>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="px-0" data-testid="button-back-to-practice-topics">
          <Link href={`/practice?unit=${unit.id}`}>
            <ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            {copy.back}
          </Link>
        </Button>
        <span className="text-xs text-muted-foreground">
          {copy.chapter(unit.number)} · {isAr ? unit.titleAr : unit.titleEn}
        </span>
      </div>

      <header className="space-y-2">
        <h1 className={cn("text-2xl font-semibold leading-tight", isAr ? "font-arabic" : "font-display")}>
          {isAr ? rule.titleAr : rule.titleEn}
        </h1>
        {rule.formulaAr && (
          <p dir="rtl" lang="ar" className="font-arabic text-base text-primary">
            {rule.formulaAr}
          </p>
        )}
      </header>

      <section aria-label={copy.exampleLabel} className="rounded-2xl border border-border bg-card px-4 py-5 text-center">
        <p
          dir="rtl"
          lang="ar"
          data-testid={`text-arabic-${promptKey}`}
          className="font-quran text-3xl leading-[1.7] text-primary sm:text-4xl"
        >
          {rule.exampleAr}
        </p>
      </section>

      <Tabs value={topicMode} onValueChange={(value) => setTopicMode(value as TopicPracticeMode)}>
        <TabsList className="grid h-auto w-full grid-cols-5 gap-1" aria-label={isAr ? "أنواع التدريب" : "Practice modes"}>
          {TOPIC_MODES.map((mode) => (
            <TabsTrigger
              key={mode.id}
              value={mode.id}
              data-testid={`tab-practice-mode-${mode.id}`}
              className="min-h-10 whitespace-normal px-1 text-xs leading-tight"
            >
              {isAr ? mode.ar : mode.en}
            </TabsTrigger>
          ))}
        </TabsList>

        {TOPIC_MODES.map((mode) => {
          const isActive = mode.id === topicMode;
          const hint = isAr
            ? COPY.ar[MODE_HINTS[mode.id]]
            : COPY.en[MODE_HINTS[mode.id]];
          return (
            <TabsContent
              key={mode.id}
              value={mode.id}
              data-testid={`practice-mode-content-${mode.id}`}
              className="mt-2 space-y-3 focus-visible:outline-none"
            >
              {isActive && mode.id !== "alternation" && mode.id !== "quranic" && (
                <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p>
              )}
              {isActive && mode.id === "quranic" && (
                rule.reviewedTajweedExample ? (
                  <TajweedExample
                    exampleAr={rule.exampleAr}
                    annotation={rule.reviewedTajweedExample}
                    lang={lang}
                  />
                ) : (
                  <p
                    role="status"
                    aria-live="polite"
                    data-testid="placeholder-quran-topic"
                    className="rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground"
                  >
                    {copy.quranicPlaceholder}
                  </p>
                )
              )}
              {isActive && mode.id === "alternation" && (
                <p data-testid={`status-alternation-unavailable-${topicId}`} className="text-xs text-muted-foreground">
                  {copy.alternationHint}
                </p>
              )}
              {isActive && (mode.id === "letter" || mode.id === "slow") && (
                rule.reviewedAudio ? (
                  <AudioButton
                    src={audioUrl(rule.reviewedAudio)}
                    label={mode.id === "slow" ? copy.slowAudio : copy.modelAudio}
                    testId={`button-play-model-${promptKey}-${mode.id}`}
                    playbackRate={mode.id === "slow" ? 0.5 : 1}
                    className="w-full"
                  />
                ) : (
                  <p
                    data-testid={`status-model-audio-unavailable-${promptKey}`}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <CircleHelp aria-hidden="true" className="h-4 w-4 shrink-0" />
                    {copy.audioUnavailable}
                  </p>
                )
              )}
              {isActive && (
                <TopicVisualGuide
                  key={topicId}
                  topicId={topicId}
                  title={isAr ? rule.titleAr : rule.titleEn}
                  formula={rule.formulaAr}
                  example={rule.exampleAr}
                  description={{ en: rule.descEn, ar: rule.descAr }}
                />
              )}
            </TabsContent>
          );
        })}
      </Tabs>

      <EarTrainingDrill key={topicId} unit={unit} topicId={topicId} rule={rule} lang={lang} />

      {canRecord && (
        <>
          <Recorder resetKey={`${promptKey}-${topicMode}`} />
          <RatingBar
            sessionId={sessionId}
            drillType={drillType}
            itemKey={`${promptKey}-${topicMode}`}
            arabicText={rule.exampleAr}
            hasModelAudio={Boolean(rule.reviewedAudio)}
          />
        </>
      )}

      <Button asChild className="w-full justify-between" data-testid={`link-topic-quiz-${unit.id}-${topicIndex + 1}`}>
        <Link href={`/quiz?unit=${unit.id}&topic=${topicId}`}>
          {copy.quiz}
          <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );
}
