import { useState } from "react";
import type { DrillType } from "@workspace/api-client-react";
import { Recorder, type RecorderStatus } from "@workspace/qul-design-system/components/recorder";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { RatingBar } from "@/components/rating";
import { useLang } from "@/lib/i18n";

const COPY = {
  en: {
    title: "Record and review",
    instruction: "Say the example once, then play your recording. Compare it with the reviewed model above when one is available.",
    limitation: "QUL does not automatically listen to or score your pronunciation.",
    noRecording: "I recited without recording",
    reflect: "How did your attempt feel?",
  },
  ar: {
    title: "سجّل وراجع",
    instruction: "انطق المثال مرة واحدة ثم استمع إلى تسجيلك. قارنه بالنموذج المُراجع أعلاه عند توفره.",
    limitation: "لا يستمع QUL إلى نطقك تلقائيًا ولا يقيّمه.",
    noRecording: "نطقتُ دون تسجيل",
    reflect: "كيف كانت محاولتك؟",
  },
} as const;

export function RecitationPractice({
  resetKey,
  sessionId,
  drillType,
  itemKey,
  arabicText,
  hasModelAudio,
}: {
  resetKey: string;
  sessionId: string;
  drillType: DrillType;
  itemKey: string;
  arabicText: string;
  hasModelAudio: boolean;
}) {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const copy = isAr ? COPY.ar : COPY.en;
  const [status, setStatus] = useState<RecorderStatus>("idle");
  const [canReflect, setCanReflect] = useState(false);

  return (
    <section
      aria-labelledby={`recitation-practice-title-${itemKey}`}
      data-testid="recitation-practice"
      className="space-y-3 rounded-2xl border border-border bg-card p-4"
    >
      <div>
        <h3 id={`recitation-practice-title-${itemKey}`} className="text-sm font-semibold">{copy.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{copy.instruction}</p>
      </div>

      <Recorder
        resetKey={resetKey}
        onRecorded={(hasRecording) => setCanReflect(hasRecording)}
        onStateChange={(nextStatus) => {
          setStatus(nextStatus);
          if (nextStatus === "recording") setCanReflect(false);
        }}
        className="border-0 bg-transparent p-0"
      />

      {!canReflect && status !== "recording" && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setCanReflect(true)}
          data-testid="button-mark-self-recited"
        >
          {copy.noRecording}
        </Button>
      )}

      {canReflect && (
        <div className="space-y-2 border-t border-border/70 pt-3" data-testid="recitation-reflection">
          <p className="text-xs text-muted-foreground">{copy.reflect}</p>
          <RatingBar
            sessionId={sessionId}
            drillType={drillType}
            itemKey={itemKey}
            arabicText={arabicText}
            hasModelAudio={hasModelAudio}
          />
        </div>
      )}

      <p role="note" className="text-xs leading-relaxed text-muted-foreground">
        {copy.limitation}
      </p>
    </section>
  );
}
