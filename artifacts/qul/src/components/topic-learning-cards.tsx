import { useId, useState } from "react";
import { ArrowLeft, ArrowRight, Eye, RotateCcw } from "lucide-react";
import { Badge } from "@workspace/qul-design-system/components/ui/badge";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card } from "@workspace/qul-design-system/components/ui/card";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { formatLocalizedNumber } from "@/lib/i18n";

export type TopicLearningLanguage = "en" | "ar";

export interface TopicLearningBilingualText {
  en: string;
  ar: string;
}

export interface TopicLearningCardItem {
  id?: string;
  prompt: TopicLearningBilingualText;
  reveal: TopicLearningBilingualText;
  exampleAr?: string;
  cueAr?: string;
}

export interface TopicLearningCardsProps {
  cards: TopicLearningCardItem[];
  lang: TopicLearningLanguage;
  reviewPendingLabel: TopicLearningBilingualText;
  className?: string;
  ariaLabel?: TopicLearningBilingualText;
}

function textDirection(text: string): "rtl" | "ltr" {
  return /[\u0600-\u06ff]/.test(text) ? "rtl" : "ltr";
}

function textLanguage(text: string): "ar" | "en" {
  return textDirection(text) === "rtl" ? "ar" : "en";
}

/**
 * A compact, caller-content-driven reveal deck. It deliberately contains no
 * bundled questions or curriculum assumptions; the parent owns the topic.
 */
export function TopicLearningCards({
  cards,
  lang,
  reviewPendingLabel,
  className,
  ariaLabel,
}: TopicLearningCardsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const revealRegionId = `topic-learning-card-reveal-${useId()}`;
  const isArabic = lang === "ar";
  const card = cards[activeIndex];
  const labels = isArabic
    ? {
        defaultLabel: "بطاقات مراجعة الموضوع",
        prompt: "السؤال",
        answer: "الإجابة",
        reveal: "أظهر الإجابة",
        hide: "أخفِ الإجابة",
        previous: "البطاقة السابقة",
        next: "البطاقة التالية",
        emptyTitle: "لا توجد بطاقات لهذا الموضوع بعد",
        emptyDescription: "ستظهر هنا بطاقات المراجعة عند إضافتها.",
        position: (current: number, total: number) => `${formatLocalizedNumber(current, "ar")} من ${formatLocalizedNumber(total, "ar")}`,
      }
    : {
        defaultLabel: "Topic review cards",
        prompt: "Prompt",
        answer: "Reveal",
        reveal: "Reveal answer",
        hide: "Hide answer",
        previous: "Previous card",
        next: "Next card",
        emptyTitle: "No cards for this topic yet",
        emptyDescription: "Review cards will appear here when they are added.",
        position: (current: number, total: number) => `${current} of ${total}`,
      };

  const moveTo = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    setIsRevealed(false);
  };

  return (
    <section
      aria-label={ariaLabel?.[lang] ?? labels.defaultLabel}
      dir={isArabic ? "rtl" : "ltr"}
      lang={lang}
      className={cn("space-y-3", className)}
      data-testid="topic-learning-cards"
    >
      {card ? (
        <>
          <Card className="space-y-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground" aria-live="polite">
                {labels.position(activeIndex + 1, cards.length)}
              </span>
              <Badge variant="secondary" className="font-normal">
                {reviewPendingLabel[lang]}
              </Badge>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">{labels.prompt}</p>
              <p
                dir={textDirection(card.prompt[lang])}
                lang={textLanguage(card.prompt[lang])}
                className={cn(
                  "text-base font-medium leading-relaxed text-foreground",
                  textDirection(card.prompt[lang]) === "rtl" && "font-arabic",
                )}
                data-testid={`topic-card-prompt-${card.id ?? activeIndex + 1}`}
              >
                {card.prompt[lang]}
              </p>
            </div>

            <div
              id={revealRegionId}
              hidden={!isRevealed}
              className="space-y-2 border-t border-border pt-3"
              aria-live="polite"
              data-testid={`topic-card-reveal-${card.id ?? activeIndex + 1}`}
            >
              <p className="text-xs font-medium text-muted-foreground">{labels.answer}</p>
              <p
                dir={textDirection(card.reveal[lang])}
                lang={textLanguage(card.reveal[lang])}
                className={cn(
                  "text-sm leading-relaxed text-foreground",
                  textDirection(card.reveal[lang]) === "rtl" && "font-arabic",
                )}
              >
                {card.reveal[lang]}
              </p>
              {(card.cueAr || card.exampleAr) && (
                <div dir="rtl" lang="ar" className="space-y-2 rounded-lg bg-secondary px-3 py-2 text-center font-arabic text-foreground">
                  {card.cueAr && <p data-testid={`topic-card-cue-${card.id ?? activeIndex + 1}`}>{card.cueAr}</p>}
                  {card.exampleAr && <p className="font-quran text-xl leading-relaxed" data-testid={`topic-card-example-${card.id ?? activeIndex + 1}`}>{card.exampleAr}</p>}
                </div>
              )}
            </div>

            <Button
              type="button"
              variant={isRevealed ? "secondary" : "default"}
              size="sm"
              aria-expanded={isRevealed}
              aria-controls={revealRegionId}
              onClick={() => setIsRevealed((revealed) => !revealed)}
              data-testid="button-topic-card-reveal"
            >
              {isRevealed ? <RotateCcw aria-hidden="true" /> : <Eye aria-hidden="true" />}
              {isRevealed ? labels.hide : labels.reveal}
            </Button>
          </Card>
          <div className="flex items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={activeIndex === 0}
              onClick={() => moveTo(Math.max(0, activeIndex - 1))}
              data-testid="button-topic-card-previous"
            >
              {isArabic ? <ArrowRight aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />}
              {labels.previous}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={activeIndex === cards.length - 1}
              onClick={() => moveTo(Math.min(cards.length - 1, activeIndex + 1))}
              data-testid="button-topic-card-next"
            >
              {labels.next}
              {isArabic ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
            </Button>
          </div>
        </>
      ) : (
        <Card className="space-y-1 p-4">
          <h3 className="text-sm font-semibold text-foreground">{labels.emptyTitle}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{labels.emptyDescription}</p>
        </Card>
      )}
    </section>
  );
}
