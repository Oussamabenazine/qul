import { useState } from "react";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Checkbox } from "@workspace/qul-design-system/components/ui/checkbox";
import { Label } from "@workspace/qul-design-system/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@workspace/qul-design-system/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/qul-design-system/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@workspace/qul-design-system/components/ui/accordion";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { getTopicId } from "@/lib/learning-progress";
import { formatLocalizedNumber } from "@/lib/i18n";

export type MixedReviewFocus = "random" | "cue" | "example" | "meaning";

export interface MixedReviewSettings {
  topicIds: string[] | null;
  questionCount: number;
  focus: MixedReviewFocus;
  timerSeconds: 0 | 15 | 30;
}

const COPY = {
  en: {
    title: "Mixed review",
    detail: "A short set drawn from across the curriculum. Choose a quick random set or customize it.",
    quickStart: "Start a 5-question mix",
    quickDetail: "Random topics · mixed question focus · no timer",
    customize: "Customize review",
    source: "Choose topics",
    random: "Random mix",
    manual: "Choose topics myself",
    questionCount: "Number of questions",
    count: (value: number) => `${value} questions`,
    all: "All selected topics",
    focus: "Question focus",
    focusRandom: "Mixed focus",
    focusCue: "Remember the rule cue",
    focusExample: "Recognize the example",
    focusMeaning: "Understand the rule",
    focusNote: "This chooses the question style. The current draft set has no teacher-reviewed easy or hard ratings.",
    timer: "Time per question",
    untimed: "No timer",
    seconds: (value: number) => `${value} seconds`,
    chooseAtLeastOne: "Select at least one topic to start.",
    startCustom: "Start this review",
    selectAll: "Select all",
    clear: "Clear",
    chapterTopics: (count: number) => `${count} topics`,
    pending: "Draft questions are awaiting qualified teacher review.",
    topicCount: (count: number) => `${count} topics selected`,
  },
  ar: {
    title: "مراجعة متنوعة",
    detail: "مجموعة قصيرة من المنهج. ابدأ باختيار عشوائي أو خصّص المراجعة.",
    quickStart: "ابدأ ٥ أسئلة متنوعة",
    quickDetail: "موضوعات عشوائية · أنواع أسئلة متنوعة · بلا مؤقّت",
    customize: "خصّص المراجعة",
    source: "اختيار الموضوعات",
    random: "اختيار عشوائي",
    manual: "أختار الموضوعات",
    questionCount: "عدد الأسئلة",
    count: (value: number) => `${formatLocalizedNumber(value, "ar")} أسئلة`,
    all: "كل الموضوعات المختارة",
    focus: "محور السؤال",
    focusRandom: "محاور متنوعة",
    focusCue: "تذكّر إشارة الحكم",
    focusExample: "تعرّف على المثال",
    focusMeaning: "افهم الحكم",
    focusNote: "يختار هذا نوع السؤال؛ ولا تتوفر للأسئلة المسودة درجات صعوبة مراجَعة من معلّم بعد.",
    timer: "الوقت لكل سؤال",
    untimed: "بلا مؤقّت",
    seconds: (value: number) => `${formatLocalizedNumber(value, "ar")} ثانية`,
    chooseAtLeastOne: "اختر موضوعًا واحدًا على الأقل للبدء.",
    startCustom: "ابدأ هذه المراجعة",
    selectAll: "اختيار الكل",
    clear: "مسح",
    chapterTopics: (count: number) => `${formatLocalizedNumber(count, "ar")} موضوع`,
    pending: "الأسئلة مسودة وبانتظار مراجعة معلّم مؤهل.",
    topicCount: (count: number) => `${formatLocalizedNumber(count, "ar")} موضوعات مختارة`,
  },
} as const;

export function MixedReviewSetup({
  lang,
  onStart,
}: {
  lang: "en" | "ar";
  onStart: (settings: MixedReviewSettings) => void;
}) {
  const isAr = lang === "ar";
  const text = isAr ? COPY.ar : COPY.en;
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [source, setSource] = useState<"random" | "manual">("random");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [count, setCount] = useState("5");
  const [focus, setFocus] = useState<MixedReviewFocus>("random");
  const [timerSeconds, setTimerSeconds] = useState<"0" | "15" | "30">("0");
  const topicCount = source === "random"
    ? HAFS_UNITS.reduce((total, unit) => total + unit.subRules.length, 0)
    : selectedTopics.length;
  const requestedCount = count === "all" ? topicCount : Math.min(Number(count), topicCount);
  const displayCount = count === "all" || Number(count) > topicCount ? "all" : count;
  const canStartCustom = source === "random" || selectedTopics.length > 0;

  const updateTopic = (topicId: string, checked: boolean) => {
    setSelectedTopics((current) => checked
      ? [...new Set([...current, topicId])]
      : current.filter((id) => id !== topicId));
  };

  const toggleChapter = (unitId: string, checked: boolean) => {
    const unit = HAFS_UNITS.find((candidate) => candidate.id === unitId);
    if (!unit) return;
    const chapterTopicIds = unit.subRules.map((_, index) => getTopicId(unit.id, index));
    setSelectedTopics((current) => checked
      ? [...new Set([...current, ...chapterTopicIds])]
      : current.filter((id) => !chapterTopicIds.includes(id)));
  };

  const startCustom = () => {
    if (!canStartCustom || requestedCount < 1) return;
    onStart({
      topicIds: source === "manual" ? selectedTopics : null,
      questionCount: requestedCount,
      focus,
      timerSeconds: Number(timerSeconds) as 0 | 15 | 30,
    });
  };

  return (
    <section
      className="space-y-3"
      data-testid="mixed-review-setup"
      dir={isAr ? "rtl" : "ltr"}
      lang={lang}
      aria-labelledby="mixed-review-title"
    >
      <div className="rounded-2xl border border-border bg-secondary/60 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 id="mixed-review-title" className="font-semibold">{text.title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text.detail}</p>
            <p className="mt-2 text-xs font-medium text-primary">{text.quickDetail}</p>
          </div>
          <Button
            type="button"
            onClick={() => onStart({ topicIds: null, questionCount: 5, focus: "random", timerSeconds: 0 })}
            data-testid="button-start-quick-mixed-review"
            className="shrink-0"
          >
            {text.quickStart}
          </Button>
        </div>
      </div>

      <Accordion
        type="single"
        collapsible
        value={customizeOpen ? "customize" : undefined}
        onValueChange={(value) => setCustomizeOpen(value === "customize")}
      >
        <AccordionItem value="customize" className="rounded-xl border border-border bg-card px-4">
          <AccordionTrigger data-testid="button-customize-mixed-review" className="min-h-12 py-3 text-start font-medium hover:no-underline">
            {text.customize}
          </AccordionTrigger>
          <AccordionContent className="space-y-5 border-t border-border/70 pb-4 pt-4">
            <fieldset className="space-y-2">
              <legend className="mb-2 text-sm font-medium">{text.source}</legend>
              <RadioGroup
                value={source}
                onValueChange={(value) => setSource(value as "random" | "manual")}
                aria-label={text.source}
                className="grid gap-2 sm:grid-cols-2"
              >
                <label htmlFor="mixed-source-random" className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-border p-3">
                  <RadioGroupItem id="mixed-source-random" value="random" />
                  <span className="text-sm">{text.random}</span>
                </label>
                <label htmlFor="mixed-source-manual" className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-border p-3">
                  <RadioGroupItem id="mixed-source-manual" value="manual" />
                  <span className="text-sm">{text.manual}</span>
                </label>
              </RadioGroup>
            </fieldset>

            {source === "manual" && (
              <div className="space-y-3" data-testid="mixed-review-topic-picker">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium">{text.topicCount(selectedTopics.length)}</p>
                  {selectedTopics.length === 0 && <p className="text-xs text-muted-foreground">{text.chooseAtLeastOne}</p>}
                </div>
                <Accordion type="multiple" className="space-y-2">
                  {HAFS_UNITS.map((unit) => {
                    const unitTopicIds = unit.subRules.map((_, index) => getTopicId(unit.id, index));
                    const allSelected = unitTopicIds.every((topicId) => selectedTopics.includes(topicId));
                    return (
                      <AccordionItem key={unit.id} value={unit.id} className="rounded-lg border border-border px-3">
                        <AccordionTrigger className="min-h-12 py-3 text-start text-sm hover:no-underline">
                          <span className="flex min-w-0 flex-1 items-center justify-between gap-3 pe-2">
                            <span className="min-w-0">
                              <span className="block text-xs text-muted-foreground">{formatLocalizedNumber(Number(unit.number), lang, 2)}</span>
                              <span className="block font-medium">{isAr ? unit.titleAr : unit.titleEn}</span>
                            </span>
                            <span className="shrink-0 text-xs text-muted-foreground">{text.chapterTopics(unit.subRules.length)}</span>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 border-t border-border/70 pb-3 pt-3">
                          <Button type="button" variant="ghost" size="sm" onClick={() => toggleChapter(unit.id, !allSelected)}>
                            {allSelected ? text.clear : text.selectAll}
                          </Button>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {unit.subRules.map((rule, index) => {
                              const topicId = getTopicId(unit.id, index);
                              const inputId = `mixed-topic-${topicId}`;
                              return (
                                <li key={topicId}>
                                  <Label htmlFor={inputId} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-border p-2.5 text-sm font-normal">
                                    <Checkbox
                                      id={inputId}
                                      checked={selectedTopics.includes(topicId)}
                                      onCheckedChange={(checked) => updateTopic(topicId, checked === true)}
                                      data-testid={`checkbox-mixed-topic-${topicId}`}
                                    />
                                    <span>{isAr ? rule.titleAr : rule.titleEn}</span>
                                  </Label>
                                </li>
                              );
                            })}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="mixed-review-count">{text.questionCount}</Label>
                <Select value={displayCount} onValueChange={setCount}>
                  <SelectTrigger id="mixed-review-count" data-testid="select-mixed-review-count">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5" disabled={topicCount < 5}>{text.count(5)}</SelectItem>
                    <SelectItem value="10" disabled={topicCount < 10}>{text.count(10)}</SelectItem>
                    <SelectItem value="all">{text.all}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mixed-review-focus">{text.focus}</Label>
                <Select value={focus} onValueChange={(value) => setFocus(value as MixedReviewFocus)}>
                  <SelectTrigger
                    id="mixed-review-focus"
                    aria-describedby="mixed-review-focus-note"
                    data-testid="select-mixed-review-focus"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="random">{text.focusRandom}</SelectItem>
                    <SelectItem value="cue">{text.focusCue}</SelectItem>
                    <SelectItem value="example">{text.focusExample}</SelectItem>
                    <SelectItem value="meaning">{text.focusMeaning}</SelectItem>
                  </SelectContent>
                </Select>
                <p id="mixed-review-focus-note" className="text-xs leading-relaxed text-muted-foreground">{text.focusNote}</p>
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="mb-2 text-sm font-medium">{text.timer}</legend>
              <RadioGroup
                value={timerSeconds}
                onValueChange={(value) => setTimerSeconds(value as "0" | "15" | "30")}
                aria-label={text.timer}
                className="grid gap-2 sm:grid-cols-3"
              >
                {(["0", "15", "30"] as const).map((seconds) => {
                  const inputId = `mixed-timer-${seconds}`;
                  return (
                    <label key={seconds} htmlFor={inputId} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-border p-3 text-sm">
                      <RadioGroupItem id={inputId} value={seconds} />
                      {seconds === "0" ? text.untimed : text.seconds(Number(seconds))}
                    </label>
                  );
                })}
              </RadioGroup>
            </fieldset>

            <p className="text-xs text-muted-foreground">{text.pending}</p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                {isAr ? `سيظهر ${formatLocalizedNumber(requestedCount, "ar")} سؤالًا.` : `${requestedCount} questions in this set.`}
              </p>
              <Button
                type="button"
                disabled={!canStartCustom || requestedCount < 1}
                onClick={startCustom}
                data-testid="button-start-custom-mixed-review"
              >
                {text.startCustom}
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
