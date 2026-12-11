import { useEffect, useState } from "react";
import { Link, useSearch, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Headphones, BookOpenCheck, Eye, EyeOff } from "lucide-react";
import type { DrillType } from "@workspace/api-client-react";
import { AudioButton } from "@workspace/qul-design-system/components/audio-button";
import { ArticulationGuide } from "@workspace/qul-design-system/components/articulation-guide";
import { Articulation3D } from "@workspace/qul-design-system/components/articulation-3d";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Recorder } from "@workspace/qul-design-system/components/recorder";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/qul-design-system/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/qul-design-system/components/ui/tabs";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { PageTitle } from "@/components/shell";
import { RatingBar } from "@/components/rating";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { useSessionId } from "@/hooks/use-session";
import { useLang, ArabicTerm } from "@/lib/i18n";
import { audioUrl } from "@/lib/session";
import { getTopicId } from "@/lib/learning-progress";

type Item = {
  key: string;
  drillType: DrillType;
  arabic: string;
  labelEn: string;
  labelAr: string;
  audio?: string;
  noteEn: string;
  noteAr: string;
  heavy?: boolean;
  guideLetter?: "qaf" | "kaf";
  display?: React.ReactNode;
};
type Stage = {
  id: string;
  nEn: string;
  nAr: string;
  titleEn: string;
  titleAr: string;
  ar: string;
  introEn: string;
  introAr: string;
  items: Item[];
};
type TopicPracticeMode = "letter" | "slow" | "alternation" | "word" | "quranic";

const STAGES: Stage[] = [
  {
    id: "letter",
    nEn: "Letter Practice",
    nAr: "نطق الحرف",
    titleEn: "One sound at a time",
    titleAr: "صوتٌ واحد بهدوء",
    ar: "حُرُوف",
    introEn: "Listen to the model, record yourself, then compare calmly.",
    introAr: "استمع للنموذج، سجّل صوتك، ثم قارن نطقك بهدوء.",
    items: [
      {
        key: "qaf",
        drillType: "letter_qaf",
        arabic: "قَ",
        labelEn: "Qa — heavy (Tafkhim)",
        labelAr: "قَ — حرف مفخّم",
        audio: "qaf.mp3",
        heavy: true,
        guideLetter: "qaf",
        noteEn: "Lift the deepest back of the tongue to the soft palate & uvula. Let fullness fill the mouth.",
        noteAr: "ارفع أقصى اللسان نحو الحنك اللحمي واللهاة، ودع صدى التفخيم يملأ الفم.",
      },
      {
        key: "kaf",
        drillType: "letter_kaf",
        arabic: "كَ",
        labelEn: "Ka — light (Tarqiq)",
        labelAr: "كَ — حرف مرقّق",
        audio: "kaf.mp3",
        guideLetter: "kaf",
        noteEn: "Touch slightly forward where hard & soft palate meet. Thin, clear, with a soft breath (Hams).",
        noteAr: "تقدّم قليلًا أمام مخرج القاف مع إبقاء اللسان منخفضًا، وأخرج الصوت رقيقًا مع همسٍ لطيف.",
      },
    ],
  },
  {
    id: "slow",
    nEn: "Slow Drill",
    nAr: "التدريب البطيء",
    titleEn: "Slowly, deliberately",
    titleAr: "ببطءٍ وتأنٍّ",
    ar: "بِتَأَنٍّ",
    introEn: "Stretch each sound. Notice exactly where the tongue meets the roof of the mouth.",
    introAr: "تأنَّ في كل صوت لتشعر بدقة بموضع التقاء اللسان بالحنك الأعلى.",
    items: [
      {
        key: "qaf_slow",
        drillType: "slow_drill",
        arabic: "قَ",
        labelEn: "Qa — slow",
        labelAr: "قَ — ببطء",
        audio: "qaf-slow.mp3",
        heavy: true,
        guideLetter: "qaf",
        noteEn: "Hold the deep back-tongue position a moment before releasing cleanly.",
        noteAr: "أثبت أقصى اللسان في العمق لحظةً قبل الإطلاق الواضح.",
      },
      {
        key: "kaf_slow",
        drillType: "slow_drill",
        arabic: "كَ",
        labelEn: "Ka — slow",
        labelAr: "كَ — ببطء",
        audio: "kaf-slow.mp3",
        guideLetter: "kaf",
        noteEn: "Keep the tongue flatter and let a gentle breath release forward.",
        noteAr: "أبقِ اللسان منخفضًا ودع النفس الخفيف ينساب إلى الأمام.",
      },
    ],
  },
  {
    id: "alternation",
    nEn: "Alternation Drill",
    nAr: "التناوب",
    titleEn: "Heavy, light, heavy, light",
    titleAr: "مفخّم، مرقّق، مفخّم، مرقّق",
    ar: "تَنَاوُب",
    introEn: "Switch smoothly between the two without letting them blur together.",
    introAr: "انتقل بسلاسة بين المخرجين دون أن يطغى أحدهما على الآخر.",
    items: [
      {
        key: "alternation_qaf_kaf",
        drillType: "alternation_drill",
        arabic: "قَ — كَ — قَ — كَ",
        labelEn: "Qa — Ka — Qa — Ka",
        labelAr: "قَ — كَ — قَ — كَ",
        audio: "alternation.mp3",
        noteEn: "Keep the jaw relaxed. Only the tongue shifts back for ق and slightly forward for ك.",
        noteAr: "أرخِ الفكّ؛ حركة خفيفة للسان إلى الخلف في القاف وإلى الأمام قليلًا في الكاف.",
        display: (
          <>
            <span className="text-primary">قَ</span> — <span className="text-accent-foreground">كَ</span> —{" "}
            <span className="text-primary">قَ</span> — <span className="text-accent-foreground">كَ</span>
          </>
        ),
      },
    ],
  },
  {
    id: "word",
    nEn: "Word Drill",
    nAr: "كلمات متقابلة",
    titleEn: "One sound changes the meaning",
    titleAr: "حرفٌ واحد يغيّر المعنى",
    ar: "كَلِمَات",
    introEn: "A heart and a dog differ by a single articulation point. Clear pronunciation protects meaning.",
    introAr: "الفرق بين «قَلْب» و«كَلْب» هو مخرجٌ واحد فقط؛ إتقان الحرف يحفظ المعنى.",
    items: [
      {
        key: "qalb",
        drillType: "word_drill",
        arabic: "قَلْب",
        labelEn: "Qalb — heart",
        labelAr: "قَلْب — بمعنى الفؤاد",
        audio: "qalb.mp3",
        heavy: true,
        guideLetter: "qaf",
        noteEn: "Heavy ق: deep and full. Keep the following ل light and clear.",
        noteAr: "قافٌ مفخّمة عميقة، ثم لامٌ مرقّقة واضحة.",
      },
      {
        key: "kalb",
        drillType: "word_drill",
        arabic: "كَلْب",
        labelEn: "Kalb — dog",
        labelAr: "كَلْب — بكافٍ مرقّقة",
        audio: "kalb.mp3",
        guideLetter: "kaf",
        noteEn: "Light ك: thin and slightly forward. Notice how clearly it contrasts with قَلْب.",
        noteAr: "كافٌ مرقّقة خفيفة إلى الأمام؛ لاحظ الفرق الواضح بينها وبين «قَلْب».",
      },
    ],
  },
  {
    id: "quran",
    nEn: "Quranic Application",
    nAr: "تطبيق قرآني",
    titleEn: "Quran content placeholder",
    titleAr: "مساحة محتوى قرآني",
    ar: "تَطْبِيق",
    introEn: "This space is ready for Quran content after the required API and sources are provided and reviewed.",
    introAr: "هذه المساحة جاهزة للمحتوى القرآني بعد تزويدنا بواجهة API والمصادر المطلوبة ومراجعتها.",
    items: [
      {
        key: "quran_api_placeholder",
        drillType: "quran_example",
        arabic: "",
        labelEn: "Quran content is not connected",
        labelAr: "المحتوى القرآني غير متصل",
        noteEn: "Verse text, translation, and metadata will be added after the user supplies and approves the required API details.",
        noteAr: "سيُضاف نص الآية والترجمة والبيانات بعد تزويدنا بتفاصيل واجهة API المطلوبة واعتمادها.",
      },
    ],
  },
];

function stageFromParam(d: string | null): number {
  if (!d) return 0;
  const s = d.toLowerCase();
  if (s.includes("quran") || s.includes("kafirun")) return 4;
  if (s.includes("word") || s.includes("qalb") || s.includes("kalb")) return 3;
  if (s.includes("altern")) return 2;
  if (s.includes("slow")) return 1;
  return 0;
}
function itemFromParam(d: string | null) {
  return d && /kaf(?!ir)|kalb/i.test(d) && !/altern/i.test(d) ? 1 : 0;
}

export default function PracticePage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const search = useSearch();
  const [, nav] = useLocation();
  const params = new URLSearchParams(search);
  const drillParam = params.get("drill");
  const unitParam = params.get("unit");
  const topicParam = params.get("topic");
  const initialUnit = HAFS_UNITS.find((unit) => unit.id === unitParam) ?? HAFS_UNITS[0];
  const sessionId = useSessionId();
  const [stage, setStage] = useState(() => stageFromParam(drillParam));
  const [itemIdx, setItemIdx] = useState(() => itemFromParam(drillParam));
  const [unitId, setUnitId] = useState(initialUnit.id);
  const [promptIdx, setPromptIdx] = useState(0);
  const [topicMode, setTopicMode] = useState<TopicPracticeMode>("letter");
  const [showGuide, setShowGuide] = useState(false);
  const [guideMode, setGuideMode] = useState<"2d" | "3d">("2d");
  const [dir, setDir] = useState(1);
  useEffect(() => {
    setStage(stageFromParam(drillParam));
    setItemIdx(itemFromParam(drillParam));
  }, [drillParam]);

  useEffect(() => {
    const unit = HAFS_UNITS.find((candidate) => candidate.id === unitParam);
    if (unit) {
      setUnitId(unit.id);
      const topicIndex = topicParam
        ? unit.subRules.findIndex((_, index) => getTopicId(unit.id, index) === topicParam)
        : -1;
      setPromptIdx(topicIndex >= 0 ? topicIndex : 0);
      setTopicMode("letter");
    }
  }, [topicParam, unitParam]);

  const unit = HAFS_UNITS.find((candidate) => candidate.id === unitId) ?? HAFS_UNITS[0];
  const chapterPrompts: Item[] = unit.subRules.map((rule, index) => ({
    key: `${unit.id}-rule-${index + 1}`,
    drillType: "quran_example",
    arabic: rule.exampleAr,
    labelEn: rule.titleEn,
    labelAr: rule.titleAr,
    audio: rule.reviewedAudio,
    noteEn: rule.descEn,
    noteAr: rule.descAr,
  }));
  const chapterPrompt = chapterPrompts[Math.min(promptIdx, chapterPrompts.length - 1)];
  const topicModes: { id: TopicPracticeMode; en: string; ar: string; titleEn: string; titleAr: string }[] = [
    { id: "letter", en: "Letter", ar: "الحرف", titleEn: "Letter practice", titleAr: "تدريب الحرف" },
    { id: "slow", en: "Slow", ar: "ببطء", titleEn: "Slow drill", titleAr: "التدريب البطيء" },
    { id: "alternation", en: "Alternate", ar: "تناوب", titleEn: "Alternation drill", titleAr: "التدريب بالتناوب" },
    { id: "word", en: "Word", ar: "الكلمة", titleEn: "Word drill", titleAr: "تدريب الكلمة" },
    { id: "quranic", en: "Qur’an", ar: "قرآني", titleEn: "Quranic application", titleAr: "التطبيق القرآني" },
  ];
  const s = STAGES[stage];
  const item = s.items[Math.min(itemIdx, s.items.length - 1)];

  const go = (i: number) => {
    if (i < 0 || i >= STAGES.length) return;
    setDir(i > stage ? 1 : -1);
    setStage(i);
    setItemIdx(0);
    nav(`/practice?drill=${STAGES[i].id}`, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!drillParam) {
    const openChapter = (id: string) => {
      setUnitId(id);
      setPromptIdx(0);
      setTopicMode("letter");
      nav(`/practice?unit=${id}`, { replace: true });
    };
    const canOpenContrast = unit.id === "makharij" || unit.id === "tafkhim";

    return (
      <div className="space-y-4">
        <section aria-label={isAr ? "اختر بابًا للتدريب" : "Choose a practice chapter"}>
          <h1 className={cn("mb-2 text-xl font-semibold", isAr ? "font-arabic" : "font-display")}>
            {isAr ? "اختر بابًا" : "Choose a chapter"}
          </h1>
          <Select value={unit.id} onValueChange={openChapter}>
            <SelectTrigger data-testid="select-practice-chapter" aria-label={isAr ? "باب التدريب" : "Practice chapter"}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
            {HAFS_UNITS.map((candidate) => {
              return (
                <SelectItem key={candidate.id} value={candidate.id}>
                  {candidate.number} · {isAr ? candidate.titleAr : candidate.titleEn}
                </SelectItem>
              );
            })}
            </SelectContent>
          </Select>
        </section>

        {!topicParam ? (
          <section id="practice-topic-selection" data-tour="practice-topic-selection" aria-label={isAr ? "موضوعات التدريب" : "Practice topics"} className="space-y-2">
            <h2 className="text-sm font-medium">{isAr ? "اختر موضوعًا" : "Choose a topic"}</h2>
            {unit.subRules.map((rule, index) => (
              <Button
                key={rule.titleEn}
                asChild
                variant="outline"
                data-testid={`button-practice-prompt-${unit.id}-${index + 1}`}
                className="h-auto min-h-14 w-full justify-between gap-3 whitespace-normal px-4 py-3 text-start"
              >
                <Link href={`/practice?unit=${unit.id}&topic=${getTopicId(unit.id, index)}`}>
                  <span className="min-w-0">
                    <span className="block font-medium leading-snug">{isAr ? rule.titleAr : rule.titleEn}</span>
                    {rule.formulaAr && <span dir="rtl" lang="ar" className="mt-1 block font-arabic text-xs text-muted-foreground">{rule.formulaAr}</span>}
                  </span>
                  <span dir="rtl" lang="ar" className="shrink-0 font-quran text-lg text-primary">{rule.exampleAr}</span>
                </Link>
              </Button>
            ))}
          </section>
        ) : (
          <Button asChild variant="ghost" size="sm" className="px-0" data-testid="button-back-to-practice-topics">
            <Link href={`/practice?unit=${unit.id}`}>
              <ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              {isAr ? "موضوعات الباب" : "Chapter topics"}
            </Link>
          </Button>
        )}

        {topicParam && <div className="rounded-2xl bg-card border border-border overflow-hidden">
          <div className="bg-secondary/60 px-5 py-5 text-center">
            <p className="text-xs font-semibold text-primary mb-2">
              {isAr ? chapterPrompt.labelAr : chapterPrompt.labelEn}
            </p>
            <p
              dir="rtl"
              lang="ar"
              data-testid={`text-arabic-${chapterPrompt.key}`}
              className="font-quran text-4xl leading-[1.7] sm:text-5xl"
            >
              {chapterPrompt.arabic}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {isAr ? "اقرأ المثال بصوتك مع تطبيق الحكم" : "Recite the example aloud and apply the rule"}
            </p>
          </div>

          <div className="p-5 space-y-5">
            <p className="text-sm leading-relaxed flex gap-2">
              <Headphones className="h-4 w-4 mt-0.5 text-primary shrink-0" aria-hidden="true" />
              <span>{isAr ? chapterPrompt.noteAr : chapterPrompt.noteEn}</span>
            </p>

            <Tabs value={topicMode} onValueChange={(value) => setTopicMode(value as TopicPracticeMode)}>
              <TabsList className="grid h-auto w-full grid-cols-5 gap-1" aria-label={isAr ? "أنواع التدريب" : "Practice types"}>
                {topicModes.map((mode) => (
                  <TabsTrigger key={mode.id} value={mode.id} data-testid={`tab-practice-mode-${mode.id}`} className="min-h-11 whitespace-normal px-1 text-xs leading-tight">
                    {isAr ? mode.ar : mode.en}
                  </TabsTrigger>
                ))}
              </TabsList>
              {topicModes.map((mode) => (
                <TabsContent key={mode.id} value={mode.id} data-testid={`practice-mode-content-${mode.id}`} className="mt-3 rounded-xl bg-muted/40 p-3">
                  <h3 className="mb-1 text-sm font-medium">{isAr ? mode.titleAr : mode.titleEn}</h3>
                  <p className="text-sm leading-relaxed">
                    {mode.id === "letter" && (isAr ? "ركّز على تطبيق الحكم المحدد في المثال." : "Focus on applying this topic’s rule to the example.")}
                    {mode.id === "slow" && (isAr ? "كرّر المثال ببطء ولاحظ موضع تطبيق الحكم." : "Repeat the example slowly and notice where the rule applies.")}
                    {mode.id === "alternation" && (isAr ? "يتطلب التدريب المتناوب مثالًا مضادًا موثّقًا؛ لم يُضف هذا المثال بعد." : "An alternation drill needs a verified contrasting example; one has not been added for this topic yet.")}
                    {mode.id === "word" && (isAr ? "اقرأ المثال في وحدات قصيرة، ثم صِلها مع الحفاظ على الحكم." : "Read the example in short units, then join them while keeping the rule clear.")}
                    {mode.id === "quranic" && (isAr ? "سيُضاف سياق الآية ومصدرها بعد ربط واجهة Quran Foundation واعتماد المحتوى." : "Verse context and source will appear after the Quran Foundation connection and content review.")}
                  </p>
                  {mode.id === "quranic" && (
                    <p data-testid="placeholder-quran-topic" className="mt-2 text-xs text-muted-foreground">
                      {isAr ? "واجهة المحتوى القرآني غير متصلة حاليًا." : "Quran content is not connected yet."}
                    </p>
                  )}
                </TabsContent>
              ))}
            </Tabs>

            {(topicMode === "letter" || topicMode === "slow") && <section aria-label={isAr ? "الصوت النموذجي" : "Model audio"}>
              <p className={cn("text-xs text-muted-foreground mb-2", !isAr && "uppercase tracking-widest")}>
                {isAr ? "الصوت النموذجي المُراجَع" : "Teacher-reviewed model audio"}
              </p>
              {chapterPrompt.audio ? (
                <div className="grid sm:grid-cols-[1.4fr_1fr] gap-2">
                  <AudioButton
                    src={audioUrl(chapterPrompt.audio)}
                    label={isAr ? "استمع إلى التلاوة النموذجية" : "Listen to model recitation"}
                    testId={`button-play-model-${chapterPrompt.key}-${topicMode}`}
                    className="w-full"
                  />
                  <AudioButton
                    src={audioUrl(chapterPrompt.audio)}
                    label={isAr ? "استمع ببطء (٠٫٥×)" : "Listen slowly (0.5×)"}
                    testId={`button-play-slow-${chapterPrompt.key}-${topicMode}`}
                    variant="soft"
                    playbackRate={0.5}
                    className="w-full"
                  />
                </div>
              ) : (
                <p
                  data-testid={`status-model-audio-unavailable-${chapterPrompt.key}`}
                  className="rounded-xl border border-border bg-background px-3 py-2 text-xs text-muted-foreground"
                >
                  {isAr
                    ? "لا يتوفر تسجيل نموذجي مُراجَع لهذا المثال بعد."
                    : "No teacher-reviewed recording is available for this example yet."}
                </p>
              )}
            </section>}

            {canOpenContrast && topicMode === "alternation" && (
              <button
                type="button"
                onClick={() => nav(`/practice?unit=${unit.id}&drill=letter`)}
                data-testid="button-open-qaf-kaf-contrast"
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-start text-sm font-medium hover:border-primary/40 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="block">{isAr ? "مثال اختياري: مقارنة ق / ك" : "Optional example: compare ق / ك"}</span>
                <span className="block text-xs font-normal text-muted-foreground mt-1">
                  {isAr ? "تدريب إضافي مناسب للمخارج والتفخيم والترقيق" : "An extra drill relevant to articulation, heaviness, and lightness"}
                </span>
              </button>
            )}

            <div>
              <p className={cn("text-xs text-muted-foreground mb-2", !isAr && "uppercase tracking-widest")}>
                {isAr ? "سجّل تلاوتك" : "Record your recitation"}
              </p>
              <Recorder resetKey={`${chapterPrompt.key}-${topicMode}`} />
            </div>

            <div>
              <p className={cn("text-xs text-muted-foreground mb-2", !isAr && "uppercase tracking-widest")}>
                {isAr ? "قيّم محاولتك" : "Reflect on your attempt"}
              </p>
              <RatingBar
                sessionId={sessionId}
                drillType={chapterPrompt.drillType}
                itemKey={`${chapterPrompt.key}-${topicMode}`}
                arabicText={chapterPrompt.arabic}
                hasModelAudio={Boolean(chapterPrompt.audio)}
              />
            </div>
            <Button asChild variant="outline" data-testid={`link-topic-quiz-${unit.id}-${promptIdx + 1}`} className="w-full">
              <Link href={`/quiz?unit=${unit.id}&topic=${getTopicId(unit.id, promptIdx)}`}>
                {isAr ? "اختبر فهمك لهذا الموضوع" : "Take this topic quiz"}
              </Link>
            </Button>
          </div>
        </div>}
      </div>
    );
  }

  return (
    <div>
      <PageTitle
        eyebrow={isAr ? `المرحلة ${stage + 1} من ${STAGES.length}` : `Stage ${stage + 1} of ${STAGES.length}`}
        title={isAr ? "تدريب اختياري: ق / ك" : "Optional Contrast Practice: ق / ك"}
        arabic="تَدْرِيب"
      />

      <button
        type="button"
        onClick={() => nav(`/practice?unit=${unit.id}`)}
        data-testid="button-back-to-chapter-practice"
        className="mb-5 text-sm font-medium text-primary hover:underline underline-offset-4"
      >
        {isAr ? `العودة إلى تدريب ${unit.titleAr}` : `Back to ${unit.titleEn.split(" (")[0]} practice`}
      </button>

      <div className="flex gap-1.5 mb-6" role="tablist" aria-label={isAr ? "مراحل التدريب" : "Practice stages"}>
        {STAGES.map((st, i) => (
          <button
            key={st.id}
            type="button"
            role="tab"
            onClick={() => go(i)}
            data-testid={`button-stage-${st.id}`}
            aria-label={isAr ? st.nAr : st.nEn}
            aria-selected={i === stage}
            className="flex-1 min-h-11 flex flex-col justify-end gap-1.5 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className={cn("text-xs font-medium text-start truncate hidden sm:block", i === stage ? "text-primary" : "text-muted-foreground")}>
              {isAr ? st.nAr : st.nEn}
            </span>
            <span className="h-1.5 rounded-full bg-muted overflow-hidden">
              <motion.span
                className="block h-full bg-primary rounded-full"
                initial={false}
                animate={{ scaleX: i <= stage ? 1 : 0 }}
                style={{ originX: isAr ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={s.id}
          custom={dir}
          initial={{ opacity: 0, x: 30 * dir * (isAr ? -1 : 1) }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 * dir * (isAr ? -1 : 1) }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <p className={cn("text-xs text-primary font-semibold", !isAr && "uppercase tracking-[0.18em]")}>
                {isAr ? s.nAr : s.nEn}
              </p>
              <h2 className="font-display text-2xl mt-1">{isAr ? s.titleAr : s.titleEn}</h2>
              <p className="text-sm text-muted-foreground mt-1">{isAr ? s.introAr : s.introEn}</p>
            </div>
            {!isAr && <span dir="rtl" lang="ar" className="font-arabic text-2xl text-muted-foreground hidden sm:block">{s.ar}</span>}
          </div>

          {s.items.length > 1 && (
            <div className="grid grid-cols-2 gap-2 mb-4">
              {s.items.map((it, i) => (
                <button
                  key={it.key}
                  onClick={() => setItemIdx(i)}
                  data-testid={`button-item-${it.key}`}
                  className={cn(
                    "rounded-2xl border min-h-14 px-4 flex items-center justify-between transition",
                    i === itemIdx
                      ? it.heavy
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-accent text-accent-foreground border-accent"
                      : "bg-card border-border",
                  )}
                >
                  <span className="text-sm font-medium">
                    {it.heavy ? (isAr ? "مفخّم" : "Heavy") : (isAr ? "مرقّق" : "Light")}
                  </span>
                  <span dir="rtl" lang="ar" className="font-arabic text-2xl">{it.arabic}</span>
                </button>
              ))}
            </div>
          )}

      {stage === 4 ? (
        <section
          data-testid="placeholder-quran-api"
          aria-label={isAr ? "واجهة محتوى قرآني غير متصلة" : "Quran content API placeholder"}
          className="rounded-3xl border border-dashed border-primary/40 bg-secondary/40 p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-background text-primary">
              <BookOpenCheck aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="space-y-2">
              <span className="inline-flex rounded-full bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
                {isAr ? "واجهة API غير متصلة" : "API not connected"}
              </span>
              <h2 className="font-display text-xl font-semibold">
                {isAr ? "سيظهر المحتوى القرآني هنا" : "Quran content will appear here"}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {isAr
                  ? "ستُستخدم واجهة محتوى Quran Foundation لنص الآية وبياناتها. ستُضاف الواجهة ومصادر الترجمة بعد تزويدنا بتفاصيل الوصول المطلوبة ومراجعة المحتوى. لا يتم جلب محتوى قرآني في هذه المرحلة."
                  : "This space will use Quran Foundation’s Content API for verse text and metadata. The connection and any translation sources will be added after you provide the required access details and approve the content. No Quran content is fetched in this stage."}
              </p>
            </div>
          </div>
        </section>
      ) : (
      <AnimatePresence mode="wait">
            <motion.div
              key={item.key}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="rounded-[2rem] bg-card border border-border overflow-hidden"
            >
              <div
                className={cn(
                  "relative px-6 py-10 text-center",
                  item.drillType === "alternation_drill" || item.drillType === "quran_example"
                    ? "bg-secondary/60"
                    : item.heavy
                      ? "bg-primary/[0.06]"
                      : "bg-accent/10",
                )}
              >
                <p
                  dir="rtl"
                  lang="ar"
                  data-testid={`text-arabic-${item.key}`}
                  className={cn(
                    "relative font-quran leading-[1.6]",
                    item.arabic.length > 12 ? "text-4xl md:text-5xl" : "text-7xl md:text-8xl",
                    !item.display && (item.heavy ? "text-primary" : "text-accent-foreground"),
                  )}
                >
                  {item.display ?? item.arabic}
                </p>
                <p className="relative mt-2 text-sm font-medium text-muted-foreground">
                  {isAr ? item.labelAr : item.labelEn}
                </p>
              </div>

              <div className="p-5 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm leading-relaxed flex gap-2">
                    <Headphones className="h-4 w-4 mt-0.5 text-primary shrink-0" aria-hidden="true" />
                    <span>
                      {isAr ? item.noteAr : item.noteEn}
                      {!isAr && item.heavy && <> (<ArabicTerm ar="التَّفْخِيم" en="Tafkhim" />)</>}
                      {!isAr && item.guideLetter === "kaf" && <> (<ArabicTerm ar="التَّرْقِيق" en="Tarqiq" />)</>}
                    </span>
                  </p>
                </div>

                {/* Optional contextual articulation model for the ق / ك example */}
                {item.guideLetter && (
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowGuide((v) => !v)}
                      data-testid="button-toggle-practice-guide"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline underline-offset-4"
                    >
                      {showGuide ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {showGuide
                        ? isAr ? "إخفاء دليل المخرج" : "Hide articulation guide"
                        : isAr ? "اعرض دليل المخرج (اختياري)" : "Show optional articulation guide"}
                    </button>
                    {showGuide && (
                      <div className="mt-3 space-y-3 rounded-2xl border border-border/60 bg-background p-3">
                        <div className="flex gap-2">
                          {(["2d", "3d"] as const).map((mode) => (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setGuideMode(mode)}
                              aria-pressed={guideMode === mode}
                              data-testid={`button-practice-guide-${mode}`}
                              className={cn(
                                "min-h-10 rounded-full border px-4 text-xs font-medium",
                                guideMode === mode ? "border-primary bg-secondary text-primary" : "border-border text-muted-foreground",
                              )}
                            >
                              {mode === "2d" ? "2D" : "3D"}
                            </button>
                          ))}
                        </div>
                        {guideMode === "2d"
                          ? <ArticulationGuide letter={item.guideLetter} />
                          : <Articulation3D letter={item.guideLetter} />}
                      </div>
                    )}
                  </div>
                )}

                {item.audio && (
                  <div>
                    <p className={cn("text-xs text-muted-foreground mb-2", !isAr && "uppercase tracking-widest")}>
                      {isAr ? "١ · استمع للنموذج" : "1 · Listen"}
                    </p>
                    <div className="grid sm:grid-cols-[1.4fr_1fr] gap-2">
                      <AudioButton
                        src={audioUrl(item.audio)}
                        label={isAr ? "تشغيل التلاوة النموذجية" : "Play model recitation"}
                        testId={`button-play-model-${item.key}`}
                        className="w-full"
                      />
                      <AudioButton
                        src={audioUrl(item.audio)}
                        label={isAr ? "استمع ببطء (٠.٥×)" : "Listen slowly (0.5×)"}
                        testId={`button-play-slow-${item.key}`}
                        variant="soft"
                        playbackRate={0.5}
                        className="w-full"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <p className={cn("text-xs text-muted-foreground mb-2", !isAr && "uppercase tracking-widest")}>
                    {isAr ? "٢ · سجّل وقارن صوتك" : "2 · Record & compare"}
                  </p>
                  <Recorder resetKey={item.key} />
                </div>

                <div>
                  <p className={cn("text-xs text-muted-foreground mb-2", !isAr && "uppercase tracking-widest")}>
                    {isAr ? "٣ · قيّم نطقك بصدق" : "3 · Rate yourself"}
                  </p>
                  <RatingBar sessionId={sessionId} drillType={item.drillType} itemKey={item.key} arabicText={item.arabic} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
      )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between gap-3 mt-6">
        <button
          onClick={() => go(stage - 1)}
          disabled={stage === 0}
          data-testid="button-prev-stage"
          className="flex items-center gap-2 rounded-full border border-border bg-card px-5 min-h-12 text-sm font-medium disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          {isAr ? "السابق" : "Back"}
        </button>
        {stage < STAGES.length - 1 ? (
          <button
            onClick={() => go(stage + 1)}
            data-testid="button-next-stage"
            className="flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold"
          >
            {isAr ? STAGES[stage + 1].nAr : STAGES[stage + 1].nEn}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        ) : (
          <button
            onClick={() => nav("/progress")}
            data-testid="button-see-progress"
            className="flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold"
          >
            {isAr ? "اعرض تقدّمك" : "See progress"}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        )}
      </div>
    </div>
  );
}
