import type { ReactNode } from 'react';

export type QulActionIconName =
  | 'listen'
  | 'replay'
  | 'record'
  | 'chapter'
  | 'practice'
  | 'quiz'
  | 'progress';

const ICON_PATHS: Record<QulActionIconName, ReactNode> = {
  listen: (
    <>
      <path d="M19.2 10.2a7.2 7.2 0 0 0-14.4 0v3.4a2 2 0 0 0 2 2h.8v-5.4a4.4 4.4 0 0 1 8.8 0v5.4h.8a2 2 0 0 0 2-2z" />
      <path d="M15.8 16.4c-.8 1.6-2.1 2.4-4 2.4" />
    </>
  ),
  replay: (
    <>
      <path d="M5 8a7 7 0 1 1-1 6" />
      <path d="M5 4v4h4" />
      <path d="M12 8v4l3 2" />
    </>
  ),
  record: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
    </>
  ),
  chapter: (
    <>
      <path d="M5 5.5c2.6-1 5-.7 7 1v13c-2-1.7-4.4-2-7-1z" />
      <path d="M19 5.5c-2.6-1-5-.7-7 1v13c2-1.7 4.4-2 7-1z" />
    </>
  ),
  practice: (
    <>
      <path d="M5 18.5 18.5 5" />
      <path d="M10 5h8.5v8.5" />
      <path d="M5 5v14h14" />
    </>
  ),
  quiz: (
    <>
      <path d="M8 4h8l4 4v12H4V4z" />
      <path d="m8 13 2.5 2.5L16 10" />
    </>
  ),
  progress: (
    <>
      <path d="M4 19V5M4 19h16" />
      <path d="m7 15 4-4 3 2 5-6" />
      <path d="M16 7h3v3" />
    </>
  ),
};

export function ActionIcon({
  name,
  className = '',
}: {
  name: QulActionIconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

export function ArticulationRegionMap() {
  return (
    <svg
      className="block h-auto w-full"
      viewBox="0 0 620 290"
      role="img"
      aria-label="Simplified learning map naming broad articulation regions, not exact anatomy"
    >
      <title>Simplified articulation learning map</title>
      <path
        d="M74 119 C136 48 243 32 319 58 C389 82 462 79 537 106"
        fill="none"
        stroke="#397A69"
        strokeWidth="2"
      />
      <path
        d="M74 119 C137 194 239 222 319 199 C389 179 466 181 537 106"
        fill="none"
        stroke="#D8E5DF"
        strokeWidth="2"
      />
      <path
        d="M78 119 C145 117 174 117 221 119 M222 119 C285 121 326 122 382 119 M383 119 C433 117 477 112 533 107"
        fill="none"
        stroke="#C2D5CC"
        strokeWidth="1.5"
        strokeDasharray="2 6"
      />
      <circle cx="115" cy="102" r="20" fill="#E8F1EC" stroke="#397A69" />
      <circle cx="299" cy="76" r="20" fill="#F7EDDC" stroke="#D39A4B" />
      <circle cx="486" cy="119" r="20" fill="#E9EBF2" stroke="#69718F" />
      <g
        fill="#203C4A"
        fontFamily="Space Grotesk, sans-serif"
        fontSize="12"
        fontWeight="600"
        textAnchor="middle"
      >
        <text x="115" y="107">01</text>
        <text x="299" y="81">02</text>
        <text x="486" y="124">03</text>
      </g>
      <g
        fill="#536862"
        fontFamily="Space Grotesk, sans-serif"
        fontSize="10"
        fontWeight="600"
        textAnchor="middle"
      >
        <text x="115" y="151">THROAT</text>
        <text x="299" y="119">TONGUE</text>
        <text x="486" y="166">LIPS</text>
      </g>
      <g fill="#73847F" fontFamily="Space Grotesk, sans-serif" fontSize="9">
        <text x="74" y="250">SIMPLIFIED LEARNING MAP</text>
        <text x="538" y="250" textAnchor="end">
          REGIONS TO EXPLORE · NOT AN ANATOMICAL CLAIM
        </text>
      </g>
    </svg>
  );
}

export function ElongationCountCue() {
  return (
    <div
      className="rounded-xl border bg-card p-4 text-card-foreground"
      aria-label="Illustrative lesson-specific count cue for elongation"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
        <span>Al-Mudud / example count cue</span>
        <span className="rounded-full bg-accent/20 px-2 py-1 text-foreground">
          Lesson-specific
        </span>
      </div>
      <div className="py-4 text-center text-4xl text-primary" lang="ar" dir="rtl" style={{ fontFamily: 'Amiri, Georgia, serif' }}>
        مَدّ <span className="text-accent">ـ</span>
      </div>
      <div className="grid grid-cols-6 gap-2">
        {[1, 2, 3, 4, 5, 6].map((number) => (
          <div
            key={number}
            className="flex flex-col items-center gap-2 text-xs text-muted-foreground"
          >
            <i
              className={
                'h-2.5 w-2.5 rounded-full ' +
                (number <= 4 ? 'bg-primary' : 'bg-border')
              }
            />
            <b className="font-mono font-normal">
              {String(number).padStart(2, '0')}
            </b>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap justify-between gap-2 border-t pt-3 text-xs text-muted-foreground">
        <span>Listen for duration</span>
        <span>Count only as taught in this lesson</span>
      </div>
    </div>
  );
}

export function ChapterLearningPath() {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-3 rounded-xl border bg-card p-5 text-card-foreground"
      aria-label="Chapter learning path from lesson to guided practice to chapter quiz"
    >
      {[
        { number: '01', label: 'Learn', detail: 'Topic' },
        { number: '02', label: 'Try', detail: 'Guided practice' },
        { number: '03', label: 'Check', detail: 'Chapter quiz' },
      ].map((step, index) => (
        <div key={step.number} className="flex items-center gap-3">
          {index > 0 ? (
            <span className="hidden h-px w-8 bg-border sm:block" />
          ) : null}
          <div
            className={
              'min-w-28 rounded-lg border p-3 ' +
              (index === 1 ? 'border-primary bg-primary/5' : 'bg-background')
            }
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-primary">{step.number}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                {step.label}
              </span>
            </div>
            <p className="mt-2 text-sm font-medium">{step.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
