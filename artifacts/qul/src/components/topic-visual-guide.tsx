import { useState } from "react";
import {
  ArrowLeftRight,
  ArrowUp,
  AudioLines,
  CircleDot,
  Layers,
  Pause,
  Repeat2,
  Timer,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { cn } from "@workspace/qul-design-system/lib/utils";
import type { TopicVisualKind } from "@/data/topic-visual-guides";
import { TOPIC_VISUAL_GUIDES } from "@/data/topic-visual-guides";
import { TopicSpatialScene, type TopicSpatialKind } from "@/components/topic-spatial-scene";
import { formatLocalizedNumber, useLang } from "@/lib/i18n";

type VisualFamily = "place" | "air" | "flow" | "join" | "conceal" | "nasal" | "timing" | "quality" | "release" | "pause";

const VISUAL_META: Record<TopicVisualKind, { en: string; ar: string; family: VisualFamily }> = {
  "vowel-space": { en: "Al-Jawf · oral cavity", ar: "الجوف · التجويف الفموي", family: "place" },
  throat: { en: "Throat positions", ar: "مواضع الحلق", family: "place" },
  tongue: { en: "Tongue positions", ar: "مواضع اللسان", family: "place" },
  "lips-nasal": { en: "Lips and nasal passage", ar: "الشفتان والخيشوم", family: "place" },
  breath: { en: "Breath and voice", ar: "النفس والصوت", family: "air" },
  "sound-flow": { en: "Sound flow", ar: "جريان الصوت", family: "flow" },
  elevation: { en: "Tongue elevation", ar: "ارتفاع اللسان", family: "place" },
  clear: { en: "Clear separation", ar: "وضوح الصوت", family: "flow" },
  merge: { en: "Joining sounds", ar: "إدغام الصوتين", family: "join" },
  convert: { en: "Sound conversion", ar: "قلب الصوت", family: "join" },
  conceal: { en: "Concealed articulation", ar: "إخفاء الصوت", family: "conceal" },
  "conceal-lips": { en: "Lip concealment", ar: "إخفاء شفوي", family: "conceal" },
  "merge-lips": { en: "Joining at the lips", ar: "إدغام شفوي", family: "join" },
  "clear-lips": { en: "Clear lip articulation", ar: "إظهار شفوي", family: "flow" },
  nasal: { en: "Nasal resonance", ar: "الغنّة والخيشوم", family: "nasal" },
  "duration-base": { en: "Natural duration", ar: "مقدار المد الطبيعي", family: "timing" },
  "duration-connected": { en: "Connected duration", ar: "المد المتصل", family: "timing" },
  "duration-separated": { en: "Separated duration", ar: "المد المنفصل", family: "timing" },
  "duration-stop": { en: "Duration at a stop", ar: "المد عند الوقف", family: "timing" },
  heavy: { en: "Full resonance", ar: "قوة التفخيم", family: "quality" },
  variable: { en: "Context-dependent quality", ar: "التفخيم بحسب السياق", family: "quality" },
  light: { en: "Light articulation", ar: "الترقيق", family: "quality" },
  "bounce-mid": { en: "Vowelled release", ar: "القلقلة في الوصل", family: "release" },
  "bounce-stop": { en: "Stopped release", ar: "القلقلة عند الوقف", family: "release" },
  "pause-clear": { en: "Pause boundary", ar: "موضع الوقف", family: "pause" },
  "pause-meaning": { en: "Meaning and pause", ar: "الوقف والمعنى", family: "pause" },
};

const FAMILY_ICON: Record<VisualFamily, LucideIcon> = {
  place: Layers,
  air: Wind,
  flow: AudioLines,
  join: ArrowLeftRight,
  conceal: CircleDot,
  nasal: Wind,
  timing: Timer,
  quality: ArrowUp,
  release: Repeat2,
  pause: Pause,
};

const SPATIAL_KINDS = new Set<TopicVisualKind>([
  "vowel-space",
  "throat",
  "tongue",
  "lips-nasal",
  "elevation",
]);

const SPATIAL_2D_LABELS: Record<TopicSpatialKind, { en: string[]; ar: string[] }> = {
  "vowel-space": { en: ["Alif", "Waw", "Ya"], ar: ["ا", "و", "ي"] },
  throat: { en: ["Deep", "Middle", "Upper"], ar: ["أقصى", "وسط", "أدنى"] },
  tongue: { en: ["Back", "Middle", "Edge", "Tip"], ar: ["أقصى", "وسط", "الحافة", "الطرف"] },
  "lips-nasal": { en: ["Lips", "Mouth", "Nasal"], ar: ["الشفتان", "الفم", "الخيشوم"] },
  elevation: { en: ["Low", "Middle", "Raised"], ar: ["منخفض", "متوسط", "مرتفع"] },
};

export function TopicVisualGuide({
  topicId,
  title,
  formula,
  example,
  description,
}: {
  topicId: string;
  title: string;
  formula?: string;
  example: string;
  description?: { en: string; ar: string };
}) {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const [view, setView] = useState<"2d" | "3d">("2d");
  const [activeStep, setActiveStep] = useState(0);
  const kind = TOPIC_VISUAL_GUIDES[topicId] ?? "sound-flow";
  const meta = VISUAL_META[kind];
  const spatialKind = SPATIAL_KINDS.has(kind) ? kind as TopicSpatialKind : undefined;
  const spatialLabels = spatialKind ? SPATIAL_2D_LABELS[spatialKind][lang] : [];
  const Icon = FAMILY_ICON[meta.family];
  const labels = isAr ? ["الإشارة", "الحكم", "المثال"] : ["Cue", "Rule", "Example"];
  const stepValue = activeStep === 0
    ? formula || example
    : activeStep === 1
      ? description?.[lang] ?? title
      : example;
  const stepHelper = isAr
    ? [
        "ابدأ بملاحظة هذه الإشارة قبل تطبيق الحكم.",
        "اقرأ معنى الحكم ثم لاحظ موضعه في المثال.",
        "اقرأ المثال بهدوء وطبّق الحكم الذي تعلّمته.",
      ][activeStep]
    : [
        "Notice this cue before applying the rule.",
        "Read the rule meaning, then notice it in the example.",
        "Read the example slowly and apply the rule you just reviewed.",
      ][activeStep];
  const diagramLabel = spatialLabels.length
    ? `${isAr ? meta.ar : meta.en}: ${spatialLabels.join(isAr ? "، " : ", ")}`
    : isAr ? meta.ar : meta.en;
  const strokeFor = (step: number) => activeStep === step ? "stroke-primary" : "stroke-muted-foreground";
  const fillFor = (step: number) => activeStep === step ? "fill-primary" : "fill-secondary";

  return (
    <section
      aria-label={isAr ? "دليل بصري تفاعلي" : "Interactive visual guide"}
      data-testid={`topic-visual-guide-${topicId}`}
      data-visual-kind={kind}
      data-view={view}
      className="rounded-2xl border border-border bg-card p-4"
    >
      <header className="mb-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
            <Icon aria-hidden="true" className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold">{isAr ? meta.ar : meta.en}</h3>
            <p className="text-xs text-muted-foreground">
              {view === "3d"
                ? (isAr ? "نموذج تفاعلي توضيحي" : "Interactive concept model")
                : (isAr ? "شرح بصري ثنائي الأبعاد" : "Flat 2D explanation")}
            </p>
          </div>
        </div>
        <div role="group" aria-label={isAr ? "طريقة العرض" : "View mode"} className="flex shrink-0 rounded-lg border border-border bg-background p-1">
          {(spatialKind ? (["2d", "3d"] as const) : (["2d"] as const)).map((mode) => (
            <Button
              key={mode}
              type="button"
              size="sm"
              variant={view === mode ? "secondary" : "ghost"}
              aria-label={isAr ? `عرض ${mode.toUpperCase()}` : `${mode.toUpperCase()} view`}
              aria-pressed={view === mode}
              data-testid={`button-topic-guide-${mode}`}
              onClick={() => setView(mode)}
              className="h-8 min-w-10 px-2 text-xs"
            >
              {mode.toUpperCase()}
            </Button>
          ))}
        </div>
      </header>

      {spatialKind && view === "3d" ? (
        <TopicSpatialScene
          kind={spatialKind}
          lang={lang}
          title={{ en: meta.en, ar: meta.ar }}
          className="mb-3 border-0 bg-transparent p-0 shadow-none"
        />
      ) : (
      <div className="mb-3 grid h-24 place-items-center overflow-hidden rounded-xl bg-secondary/50">
        <svg
          viewBox="0 0 320 88"
          role="img"
          aria-label={diagramLabel}
          className="h-full w-full max-w-sm text-primary"
          data-testid="topic-visual-diagram"
        >
          {meta.family === "place" && (
            <>
              {kind === "vowel-space" && (
                <>
                  <path d="M34 44C62 10 258 10 286 44 258 78 62 78 34 44Z" className="fill-background stroke-primary" strokeWidth="3" />
                  <path d="M56 44H264" className="stroke-muted-foreground" strokeWidth="3" strokeLinecap="round" />
                  {[0, 1, 2].map((index) => {
                    const x = 78 + index * 82;
                    return (
                      <g key={index}>
                        <circle cx={x} cy="44" r="11" className="fill-secondary stroke-primary" strokeWidth="2" />
                        <text x={x} y="70" textAnchor="middle" className="fill-foreground" fontSize="11">{spatialLabels[index]}</text>
                      </g>
                    );
                  })}
                </>
              )}
              {kind === "throat" && (
                <>
                  <path d="M160 10V78" className="stroke-muted-foreground" strokeWidth="8" strokeLinecap="round" />
                  {[0, 1, 2].map((index) => {
                    const y = 18 + index * 26;
                    return (
                      <g key={index}>
                        <circle cx="160" cy={y} r="8" className="fill-secondary stroke-primary" strokeWidth="2" />
                        <text x="132" y={y + 4} textAnchor="end" className="fill-foreground" fontSize="10">{spatialLabels[index]}</text>
                      </g>
                    );
                  })}
                </>
              )}
              {kind === "tongue" && (
                <>
                  <path d="M24 68Q95 31 165 44T296 31" className="fill-none stroke-muted-foreground" strokeWidth="9" strokeLinecap="round" />
                  {[0, 1, 2, 3].map((index) => {
                    const x = 47 + index * 75;
                    const y = [57, 47, 43, 34][index];
                    return (
                      <g key={index}>
                        <circle cx={x} cy={y} r="7" className="fill-secondary stroke-primary" strokeWidth="2" />
                        <text x={x} y="80" textAnchor="middle" className="fill-foreground" fontSize="9">{spatialLabels[index]}</text>
                      </g>
                    );
                  })}
                </>
              )}
              {kind === "lips-nasal" && (
                <>
                  <circle cx="52" cy="44" r="15" className="fill-secondary stroke-primary" strokeWidth="3" />
                  <path d="M68 44H146m0 0Q194 44 216 19h55m-125 25q48 0 70 25h55" className="fill-none stroke-muted-foreground" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="271" cy="19" r="7" className="fill-secondary stroke-primary" strokeWidth="2" />
                  <circle cx="271" cy="69" r="7" className="fill-secondary stroke-primary" strokeWidth="2" />
                  <text x="52" y="78" textAnchor="middle" className="fill-foreground" fontSize="9">{spatialLabels[0]}</text>
                  <text x="164" y="16" textAnchor="middle" className="fill-foreground" fontSize="9">{spatialLabels[1]}</text>
                  <text x="270" y="47" textAnchor="middle" className="fill-foreground" fontSize="9">{spatialLabels[2]}</text>
                </>
              )}
              {kind === "elevation" && (
                <>
                  <path d="M34 75H286" className="stroke-muted-foreground" strokeWidth="3" strokeLinecap="round" />
                  {[0, 1, 2].map((index) => {
                    const height = 18 + index * 18;
                    const x = 72 + index * 88;
                    return (
                      <g key={index}>
                        <rect x={x - 9} y={75 - height} width="18" height={height} rx="9" className="fill-secondary stroke-primary" strokeWidth="2" />
                        <text x={x} y={69 - height} textAnchor="middle" className="fill-foreground" fontSize="10">{spatialLabels[index]}</text>
                      </g>
                    );
                  })}
                </>
              )}
            </>
          )}
          {(meta.family === "air" || meta.family === "flow") && (
            <>
              <path d="M24 44C48 14 70 74 96 44S144 14 168 44s48 30 72 0 34-24 56 0" className="stroke-muted-foreground" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d={activeStep === 0 ? "M24 44C48 14 70 74 96 44" : activeStep === 1 ? "M96 44C120 14 144 14 168 44" : "M168 44s48 30 72 0 34-24 56 0"} className="stroke-primary" strokeWidth="5" fill="none" strokeLinecap="round" />
              {[42, 130, 218].map((cx, step) => <circle key={cx} cx={cx} cy="44" r="8" className={cn(fillFor(step), strokeFor(step))} strokeWidth="3" />)}
            </>
          )}
          {(meta.family === "join" || meta.family === "conceal") && (
            <>
              <path d="M40 44H280" className="stroke-muted-foreground" strokeWidth="4" strokeLinecap="round" />
              <circle cx="66" cy="44" r="17" className={cn(fillFor(0), strokeFor(0))} strokeWidth="3" />
              <circle cx="160" cy="44" r="19" className={cn(fillFor(1), strokeFor(1))} strokeWidth="3" />
              <circle cx="254" cy="44" r="17" className={cn(fillFor(2), strokeFor(2))} strokeWidth="3" />
              {meta.family === "join" && <path d="m119 38 25 6-25 6m82-12-25 6 25 6" className="stroke-primary" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
              {meta.family === "conceal" && <rect x="136" y="18" width="48" height="52" rx="18" className="fill-background/70 stroke-primary" strokeWidth="2" />}
            </>
          )}
          {meta.family === "nasal" && (
            <>
              <circle cx="72" cy="44" r="15" className={cn(fillFor(0), strokeFor(0))} strokeWidth="3" />
              <path d="M87 44h42m0 0c44 0 38-25 78-25h42m-120 25c44 0 38 25 78 25h42" className="stroke-muted-foreground" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d={activeStep === 0 ? "M87 44h42" : activeStep === 1 ? "M129 44c44 0 38-25 78-25h42" : "M129 44c44 0 38 25 78 25h42"} className="stroke-primary" strokeWidth="5" fill="none" strokeLinecap="round" />
              <circle cx="270" cy="19" r="9" className={cn(fillFor(1), strokeFor(1))} strokeWidth="3" />
              <circle cx="270" cy="69" r="9" className={cn(fillFor(2), strokeFor(2))} strokeWidth="3" />
            </>
          )}
          {meta.family === "timing" && (
            <>
              {[0, 1, 2].map((step) => (
                <g key={step}>
                  <rect x={32 + step * 94} y={activeStep === step ? 24 : 34} width={66} height={activeStep === step ? 40 : 20} rx="10" className={cn(fillFor(step), strokeFor(step))} strokeWidth="3" />
                  <path d={`M${42 + step * 94} 44h${46}`} className={activeStep === step ? "stroke-primary-foreground" : "stroke-muted-foreground"} strokeWidth="2" strokeLinecap="round" />
                </g>
              ))}
            </>
          )}
          {meta.family === "quality" && (
            <>
              <path d="M38 68H282" className="stroke-muted-foreground" strokeWidth="3" strokeLinecap="round" />
              {[0, 1, 2].map((step) => {
                const height = step === 0 ? 18 : step === 1 ? 34 : 50;
                return <rect key={step} x={54 + step * 92} y={68 - height} width="48" height={height} rx="10" className={cn(fillFor(step), strokeFor(step))} strokeWidth="3" />;
              })}
              <path d="m270 61 10 7-10 7" className="stroke-primary" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
          {meta.family === "release" && (
            <>
              <path d="M40 64H280" className="stroke-muted-foreground" strokeWidth="4" strokeLinecap="round" />
              {[0, 1, 2].map((step) => (
                <g key={step}>
                  <circle cx={72 + step * 88} cy="48" r={activeStep === step ? 23 : 16} className={cn(fillFor(step), strokeFor(step))} strokeWidth="3" />
                  <path d={`M${64 + step * 88} 48h16m-8-8v16`} className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              ))}
            </>
          )}
          {meta.family === "pause" && (
            <>
              <path d="M28 44h100m64 0h100" className="stroke-muted-foreground" strokeWidth="5" strokeLinecap="round" />
              <path d={activeStep === 0 ? "M28 44h100" : activeStep === 1 ? "M128 44h64" : "M192 44h100"} className="stroke-primary" strokeWidth="6" strokeLinecap="round" />
              <path d="M144 28v32m32-32v32" className={activeStep === 1 ? "stroke-primary" : "stroke-muted-foreground"} strokeWidth="4" strokeLinecap="round" />
              <circle cx="144" cy="44" r="4" className="fill-background" />
              <circle cx="176" cy="44" r="4" className="fill-background" />
            </>
          )}
        </svg>
      </div>
      )}
      <div role="group" aria-label={isAr ? "مراحل الدليل" : "Guide steps"} className="grid grid-cols-3 gap-1.5">
        {labels.map((label, index) => (
          <Button
            key={`${topicId}-${label}`}
            type="button"
            size="sm"
            variant={activeStep === index ? "secondary" : "ghost"}
            aria-pressed={activeStep === index}
            aria-label={isAr
              ? `الخطوة ${formatLocalizedNumber(index + 1, lang)}: ${label}`
              : `Step ${index + 1}: ${label}`}
            data-testid={`button-topic-guide-step-${index + 1}`}
            onClick={() => setActiveStep(index)}
            className="min-w-0 justify-start gap-1 px-2 text-xs"
          >
            <span className="text-muted-foreground">{formatLocalizedNumber(index + 1, lang)}</span>
            <span className="truncate">{labels[index]}</span>
          </Button>
        ))}
      </div>
      <div
        className="rounded-xl border border-border bg-background p-3"
        data-testid="topic-guide-step-content"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
          <span>{isAr
            ? `الخطوة ${formatLocalizedNumber(activeStep + 1, lang)} من ${formatLocalizedNumber(3, lang)}`
            : `Step ${activeStep + 1} of 3`}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-primary">{labels[activeStep]}</span>
        </div>
        <p
          dir={/[\u0600-\u06ff]/.test(stepValue) ? "rtl" : "ltr"}
          lang={/[\u0600-\u06ff]/.test(stepValue) ? "ar" : "en"}
          data-testid="topic-guide-step-value"
          className={cn(
            "text-sm font-medium leading-relaxed",
            /[\u0600-\u06ff]/.test(stepValue) && "font-arabic",
            activeStep !== 1 && "text-center text-lg",
          )}
        >
          {stepValue}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{stepHelper}</p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground" role="note">
        {isAr
          ? "استخدم الخطوات لربط الإشارة بالحكم والمثال؛ الرسم تقريبي وليس نموذجًا تشريحيًا."
          : "Use the steps to connect cue, rule, and example. The drawing is a simplified guide, not exact anatomy."}
      </p>
    </section>
  );
}
