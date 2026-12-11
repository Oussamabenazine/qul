import { useState } from "react";
import {
  ArrowLeftRight,
  ArrowUp,
  AudioLines,
  CircleCheck,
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
import { useLang } from "@/lib/i18n";

type VisualFamily = "place" | "air" | "flow" | "join" | "conceal" | "nasal" | "timing" | "quality" | "release" | "pause";

const VISUAL_META: Record<TopicVisualKind, { en: string; ar: string; family: VisualFamily }> = {
  "vowel-space": { en: "Vowel space", ar: "حيّز الجوف", family: "place" },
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

export function TopicVisualGuide({
  topicId,
  title,
  formula,
  example,
}: {
  topicId: string;
  title: string;
  formula?: string;
  example: string;
}) {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const [view, setView] = useState<"2d" | "3d">("2d");
  const [activeStep, setActiveStep] = useState(0);
  const kind = TOPIC_VISUAL_GUIDES[topicId] ?? "sound-flow";
  const meta = VISUAL_META[kind];
  const Icon = FAMILY_ICON[meta.family];
  const labels = isAr ? ["الإشارة", "الحكم", "المثال"] : ["Cue", "Rule", "Example"];
  const steps = [formula || example, title, example];

  return (
    <section
      aria-label={isAr ? "دليل بصري تفاعلي" : "Interactive visual guide"}
      data-testid={`topic-visual-guide-${topicId}`}
      data-visual-kind={kind}
      className="rounded-2xl border border-border bg-card p-4"
    >
      <header className="mb-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
            <Icon aria-hidden="true" className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold">{isAr ? meta.ar : meta.en}</h3>
            <p className="text-xs text-muted-foreground">{isAr ? "مخطط مبسّط" : "Simplified study schematic"}</p>
          </div>
        </div>
        <div role="group" aria-label={isAr ? "طريقة العرض" : "View mode"} className="flex shrink-0 rounded-lg border border-border bg-background p-1">
          {(["2d", "3d"] as const).map((mode) => (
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

      <div className={cn("grid grid-cols-3 gap-2", view === "3d" && "perspective-[900px]")}>
        {steps.map((step, index) => (
          <button
            key={`${topicId}-${index}`}
            type="button"
            aria-pressed={activeStep === index}
            data-testid={`button-topic-guide-step-${index + 1}`}
            onClick={() => setActiveStep(index)}
            style={view === "3d" ? {
              transform: `rotateY(${(1 - index) * 9}deg) translateZ(${index === activeStep ? 20 : 0}px)`,
              transformStyle: "preserve-3d",
            } : undefined}
            className={cn(
              "min-h-20 rounded-xl border p-2 text-start transition-transform duration-300",
              activeStep === index
                ? "border-primary/50 bg-primary/10 text-primary"
                : "border-border bg-background text-foreground",
            )}
          >
            <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
              <span>{index + 1}</span>
              {activeStep === index && <CircleCheck aria-hidden="true" className="h-3.5 w-3.5 text-primary" />}
              <span className="truncate">{labels[index]}</span>
            </span>
            <span
              dir={index === 2 || /[\u0600-\u06ff]/.test(step) ? "rtl" : undefined}
              lang={/[\u0600-\u06ff]/.test(step) ? "ar" : undefined}
              className={cn(
                "mt-2 block line-clamp-2 text-xs font-semibold leading-relaxed",
                /[\u0600-\u06ff]/.test(step) && "font-arabic",
              )}
            >
              {step}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground" role="note">
        {isAr
          ? "مخطط تعليمي مبسّط، وليس نموذجًا تشريحيًا دقيقًا."
          : "A simplified learning aid, not a precise anatomical model."}
      </p>
    </section>
  );
}
