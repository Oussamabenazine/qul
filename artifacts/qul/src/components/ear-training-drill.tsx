import { useState } from "react";
import { AudioButton } from "@workspace/qul-design-system/components/audio-button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@workspace/qul-design-system/components/ui/accordion";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import type { SubRule, TajweedUnit } from "@/data/hafs-curriculum";
import { getTopicId } from "@/lib/learning-progress";
import { audioUrl } from "@/lib/session";

export function EarTrainingDrill({
  unit,
  topicId,
  rule,
  lang,
}: {
  unit: TajweedUnit;
  topicId: string;
  rule: SubRule;
  lang: "en" | "ar";
}) {
  const isAr = lang === "ar";
  const [answerId, setAnswerId] = useState<string | null>(null);
  const sample = rule.reviewedAudio
    ? { id: topicId, rule, audio: rule.reviewedAudio }
    : null;
  const choices = unit.subRules.map((candidate, index) => ({
    id: getTopicId(unit.id, index),
    title: isAr ? candidate.titleAr : candidate.titleEn,
  }));
  const correctTitle = isAr ? rule.titleAr : rule.titleEn;
  const isCorrect = answerId === topicId;

  return (
    <Accordion
      type="single"
      collapsible
      data-testid={`ear-training-${topicId}`}
      className="rounded-xl border border-border bg-card px-4"
    >
      <AccordionItem value={`ear-training-${topicId}`} className="border-0">
        <AccordionTrigger
          data-testid={`button-ear-training-${topicId}`}
          className="min-h-12 py-3 text-start text-sm font-medium hover:no-underline"
        >
          {isAr ? "استمع وحدّد الموضوع" : "Listen and identify"}
        </AccordionTrigger>
        <AccordionContent className="space-y-3 pb-4">
          {sample ? (
            <>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {isAr
                  ? "استمع إلى التسجيل المراجع، ثم اختر الحكم الذي يمثّله. لا تُسجَّل نتيجة."
                  : "Listen to the reviewed recording, then choose the rule it demonstrates. This drill does not record a score."}
              </p>
              <AudioButton
                src={audioUrl(sample.audio)}
                label={isAr ? "تشغيل المثال المراجع" : "Play reviewed example"}
                testId={`button-play-ear-training-${topicId}`}
                className="w-full"
              />
              <div role="group" aria-label={isAr ? "اختر الحكم" : "Choose the rule"} className="grid gap-2 sm:grid-cols-2">
                {choices.map((choice) => (
                  <Button
                    key={choice.id}
                    type="button"
                    variant={answerId === choice.id ? "secondary" : "outline"}
                    aria-pressed={answerId === choice.id}
                    data-testid={`button-ear-training-choice-${choice.id}`}
                    onClick={() => setAnswerId(choice.id)}
                    className="h-auto min-h-11 justify-start whitespace-normal py-2 text-start"
                  >
                    {choice.title}
                  </Button>
                ))}
              </div>
              {answerId && (
                <p role="status" aria-live="polite" aria-atomic="true" className="text-xs leading-relaxed text-foreground" data-testid={`status-ear-training-${topicId}`}>
                  {isCorrect
                    ? (isAr ? "هذا هو الحكم المرتبط بالتسجيل. أعد الاستماع متى شئت." : "That is the rule linked to this recording. Replay whenever you like.")
                    : (isAr ? `يرتبط التسجيل بموضوع ${correctTitle}. أعد الاستماع وقارن بهدوء.` : `This recording is linked to ${correctTitle}. Replay and compare at your own pace.`)}
                </p>
              )}
              {answerId && (
                <Button type="button" variant="ghost" size="sm" onClick={() => setAnswerId(null)} data-testid={`button-ear-training-again-${topicId}`}>
                  {isAr ? "جرّب مرة أخرى" : "Try again"}
                </Button>
              )}
            </>
          ) : (
            <p
              role="status"
              aria-live="polite"
              className="text-xs leading-relaxed text-muted-foreground"
              data-testid={`status-ear-training-unavailable-${topicId}`}
            >
              {isAr
                ? "لا يتوفر تدريب الاستماع لهذا الموضوع بعد؛ سيظهر عند ربط تسجيل محلي راجعه معلّم تجويد."
                : "Listening practice is not available for this topic yet. It will appear when a matching local recording has been reviewed by a Tajweed teacher."}
            </p>
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
