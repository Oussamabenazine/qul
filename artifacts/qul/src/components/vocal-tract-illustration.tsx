import { useId } from "react";
import { cn } from "@workspace/qul-design-system/lib/utils";
import type { TopicSpatialKind, TopicSpatialLanguage } from "@/components/topic-spatial-scene";
import { formatLocalizedNumber } from "@/lib/i18n";

type TractCopy = {
  en: {
    name: string;
    aria: string;
    landmarks: string[];
    focus: string;
  };
  ar: {
    name: string;
    aria: string;
    landmarks: string[];
    focus: string;
  };
};

const TRACT_COPY: Record<TopicSpatialKind, TractCopy> = {
  "vowel-space": {
    en: {
      name: "Open oral cavity",
      aria: "Side cutaway of the nose, palate, open mouth, tongue, and throat. The highlighted path shows airflow through the open oral cavity.",
      landmarks: ["Open oral path"],
      focus: "The highlighted path travels through the open oral cavity.",
    },
    ar: {
      name: "حيّز الفم المفتوح",
      aria: "مقطع جانبي يوضح الأنف والحنك والفم المفتوح واللسان والحلق. يبيّن المسار المميز جريان الهواء في حيّز الفم.",
      landmarks: ["مجرى الفم المفتوح"],
      focus: "يمرّ المسار المميز في حيّز الفم المفتوح.",
    },
  },
  throat: {
    en: {
      name: "Three throat regions",
      aria: "Side cutaway of the nose, mouth, tongue, and throat, with three highlighted regions along the throat.",
      landmarks: ["Upper throat", "Middle throat", "Deep throat"],
      focus: "The three marks distinguish upper, middle, and deep throat regions.",
    },
    ar: {
      name: "مواضع الحلق الثلاثة",
      aria: "مقطع جانبي يوضح الأنف والفم واللسان والحلق، مع تمييز ثلاثة مواضع على امتداد الحلق.",
      landmarks: ["أدنى الحلق", "وسط الحلق", "أقصى الحلق"],
      focus: "تميّز العلامات بين أدنى الحلق ووسطه وأقصاه.",
    },
  },
  tongue: {
    en: {
      name: "Tongue articulation regions",
      aria: "Side cutaway showing the tongue, upper teeth, palate, and throat, with broad tongue articulation regions highlighted.",
      landmarks: ["Tongue back", "Tongue middle", "Tongue edge", "Tongue tip"],
      focus: "The highlighted marks show broad tongue regions; the exact point depends on the letter.",
    },
    ar: {
      name: "مواضع نطق اللسان",
      aria: "مقطع جانبي يوضح اللسان والأسنان العليا والحنك والحلق، مع تمييز مواضع عامة لنطق اللسان.",
      landmarks: ["أقصى اللسان", "وسط اللسان", "حافة اللسان", "طرف اللسان"],
      focus: "توضح العلامات مواضع عامة، ويختلف المخرج الدقيق باختلاف الحرف.",
    },
  },
  "lips-nasal": {
    en: {
      name: "Lip and nasal pathways",
      aria: "Side cutaway showing the lips, mouth, nasal passage, tongue, and throat, with lip and nasal regions highlighted.",
      landmarks: ["Lips", "Nasal passage"],
      focus: "The highlighted areas distinguish lip articulation from nasal resonance.",
    },
    ar: {
      name: "مسارا الشفتين والخيشوم",
      aria: "مقطع جانبي يوضح الشفتين والفم ومجرى الأنف واللسان والحلق، مع تمييز موضع الشفتين والخيشوم.",
      landmarks: ["الشفتان", "مجرى الأنف"],
      focus: "تميّز المواضع المبرزة بين نطق الشفتين ورنين الخيشوم.",
    },
  },
  elevation: {
    en: {
      name: "Tongue height",
      aria: "Side cutaway showing the tongue below the palate, with the back of the tongue raised toward the roof of the mouth.",
      landmarks: ["Raised tongue back"],
      focus: "Compare the raised back of the tongue with the roof of the mouth.",
    },
    ar: {
      name: "ارتفاع اللسان",
      aria: "مقطع جانبي يوضح اللسان أسفل الحنك، مع ارتفاع أقصى اللسان نحو سقف الفم.",
      landmarks: ["ارتفاع أقصى اللسان"],
      focus: "لاحظ اقتراب أقصى اللسان من الحنك عند ارتفاعه.",
    },
  },
};

const ACTIVE_POINTS: Record<TopicSpatialKind, Array<{ x: number; y: number }>> = {
  "vowel-space": [{ x: 153, y: 111 }],
  throat: [{ x: 236, y: 112 }, { x: 239, y: 133 }, { x: 241, y: 153 }],
  tongue: [{ x: 190, y: 120 }, { x: 150, y: 124 }, { x: 120, y: 131 }, { x: 88, y: 119 }],
  "lips-nasal": [{ x: 72, y: 107 }, { x: 106, y: 76 }],
  elevation: [{ x: 180, y: 119 }],
};

export function getVocalTractLandmarks(kind: TopicSpatialKind, lang: TopicSpatialLanguage): string[] | undefined {
  return TRACT_COPY[kind]?.[lang]?.landmarks;
}

export function VocalTractIllustration({
  kind,
  lang,
  className,
}: {
  kind: TopicSpatialKind;
  lang: TopicSpatialLanguage;
  className?: string;
}) {
  const id = useId();
  const copy = TRACT_COPY[kind][lang];
  const activePoints = ACTIVE_POINTS[kind];

  return (
    <figure
      className={className}
      data-testid={`vocal-tract-illustration-${kind}`}
      data-active-region={kind}
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <svg
        viewBox="0 0 320 205"
        role="img"
        aria-label={copy.aria}
        className="block h-auto w-full text-primary"
        data-testid="topic-visual-diagram"
        data-anatomy-diagram={kind}
      >
        <defs>
          <marker id={`air-arrow-${id}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0 0 6 3 0 6Z" className="fill-primary" />
          </marker>
        </defs>

        {/* A simplified sagittal cutaway: face at left, throat at right. */}
        <path
          d="M282 193c-4-27-8-44-14-58 3-20-1-48-17-71-17-24-47-37-82-37-36 0-62 13-79 31-12 12-20 18-34 21-17 4-28 12-27 22 1 6 10 9 22 12 9 2 12 8 7 14-7 7-8 13 1 19 8 6 7 14 0 20-4 11 3 22 16 29 20 10 49 10 75 7 28-3 56-2 81 5 17 5 34 9 51 6Z"
          className="fill-secondary/70 stroke-muted-foreground"
          strokeWidth="2"
        />

        {/* Nasal passage and oral cavity are kept open so the routes read clearly. */}
        <path
          d="M56 79c16-13 31-22 53-27 25-6 58-5 82 2 16 5 27 13 35 25-18-4-34-7-53-7-29 0-56 2-79 7-15 3-27 4-38 0Z"
          className="fill-background stroke-muted-foreground"
          strokeWidth="2"
        />
        <path
          d="M71 101c31-11 74-18 121-15 22 1 40 8 54 19v42c-21-11-42-13-63-11-34 4-60 10-82 2-18-6-28-18-30-37Z"
          className="fill-background stroke-muted-foreground"
          strokeWidth="2"
        />

        {/* Palate, teeth, tongue and throat form the landmarks used in practice. */}
        <path d="M74 98c34-14 80-21 121-15 19 3 31 9 42 19" className="fill-none stroke-primary" strokeWidth="8" strokeLinecap="round" />
        <path d="M83 95v12m7-14v13m7-15v13m7-14v12" className="stroke-foreground" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M78 121c16 12 36 17 57 14 29-5 50-17 74-16 15 1 27 7 37 17-17 16-39 25-67 28-32 4-66-1-88-14-11-7-16-17-13-29Z"
          className="fill-primary/70 stroke-primary"
          strokeWidth="2"
        />
        <path d="M237 103c11 13 14 30 12 48l-5 32" className="fill-none stroke-primary" strokeWidth="8" strokeLinecap="round" />
        <path d="M220 149c8 8 12 18 12 31" className="fill-none stroke-muted-foreground" strokeWidth="4" strokeLinecap="round" />

        {/* Airflow is a teaching cue, not a waveform or an audio score. */}
        <path
          d={kind === "lips-nasal"
            ? "M242 168c-9-24-8-41-1-57-22-19-55-21-88-19-34 2-57 7-78 17"
            : "M242 168c-9-24-8-41-1-57-25-18-53-20-84-17-32 3-57 8-83 15"}
          className="fill-none stroke-accent"
          strokeWidth="3"
          strokeDasharray="5 6"
          strokeLinecap="round"
          markerEnd={`url(#air-arrow-${id})`}
        />

        {activePoints.map((point, index) => (
          <g key={`${point.x}-${point.y}`} data-testid={`active-articulation-point-${index + 1}`}>
            <circle cx={point.x} cy={point.y} r="10" className="fill-background stroke-accent" strokeWidth="3" />
            <circle cx={point.x} cy={point.y} r="5" className="fill-primary" />
            <text
              x={point.x}
              y={point.y + 2.5}
              textAnchor="middle"
              className="fill-primary-foreground"
              fontSize="7"
              fontWeight="600"
            >
              {formatLocalizedNumber(index + 1, lang)}
            </text>
          </g>
        ))}
      </svg>

      <figcaption className="mt-2 space-y-2">
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-muted-foreground sm:grid-cols-4">
          {copy.landmarks.map((label, index) => (
            <li key={label} className="flex min-w-0 items-center gap-1.5">
              <span
                aria-hidden="true"
                className={cn("grid h-4 w-4 shrink-0 place-items-center rounded-full border border-accent bg-primary text-[9px] leading-none text-primary-foreground")}
              >
                {formatLocalizedNumber(index + 1, lang)}
              </span>
              <span className="truncate">{label}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed text-muted-foreground" data-testid="vocal-tract-focus">
          {copy.focus}
        </p>
      </figcaption>
    </figure>
  );
}
