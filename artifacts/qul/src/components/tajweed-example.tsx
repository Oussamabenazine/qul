import { useMemo, useState } from "react";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import type { ReviewedTajweedExample } from "@/data/hafs-curriculum";
import { formatLocalizedNumber } from "@/lib/i18n";

export function TajweedExample({
  exampleAr,
  annotation,
  lang,
}: {
  exampleAr: string;
  annotation?: ReviewedTajweedExample;
  lang: "en" | "ar";
}) {
  const isAr = lang === "ar";
  const [view, setView] = useState<"plain" | "highlight">("plain");
  const hasReviewedSource = (sourceUrl: string | undefined) => {
    if (!sourceUrl) return false;
    try {
      return ["http:", "https:"].includes(new URL(sourceUrl).protocol);
    } catch {
      return false;
    }
  };
  const approved = Boolean(
    annotation?.reviewStatus === "teacher-approved"
      && hasReviewedSource(annotation.sourceUrl)
      && annotation.segments.length > 0
      && annotation.segments.every((segment) => segment.text.trim() && segment.ruleKey.trim() && segment.labelEn.trim() && segment.labelAr.trim()),
  );
  const rules = useMemo(() => {
    if (!approved || !annotation) return [];
    const seen = new Set<string>();
    return annotation.segments.filter((segment) => {
      if (seen.has(segment.ruleKey)) return false;
      seen.add(segment.ruleKey);
      return true;
    });
  }, [annotation, approved]);

  const plainLabel = isAr ? "النص العربي فقط" : "Plain Arabic text";
  const highlightLabel = isAr ? "تمييز أحكام التجويد" : "Show Tajweed highlights";

  return (
    <Card data-testid="tajweed-example" className="overflow-hidden">
      <CardHeader className="space-y-2 pb-3">
        <CardTitle className={isAr ? "font-arabic text-base" : "text-base"}>
          {isAr ? "مثال عربي" : "Arabic example"}
        </CardTitle>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {approved
            ? (isAr ? "التمييز مبني على مثال مشروح ومراجع من معلّم تجويد." : "Highlights use an annotated example reviewed by a Tajweed teacher.")
            : (isAr ? "هذا عرض نصّي فقط؛ لا تتوفر علامات تجويد معتمدة لهذا المثال بعد." : "Plain text only; no teacher-approved Tajweed annotations are available for this example yet.")}
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        {approved && (
          <div role="group" aria-label={isAr ? "طريقة عرض المثال" : "Example display mode"} className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              variant={view === "plain" ? "secondary" : "outline"}
              aria-pressed={view === "plain"}
              data-testid="button-tajweed-plain"
              onClick={() => setView("plain")}
            >
              {plainLabel}
            </Button>
            <Button
              type="button"
              size="sm"
              variant={view === "highlight" ? "secondary" : "outline"}
              aria-pressed={view === "highlight"}
              data-testid="button-tajweed-highlights"
              onClick={() => setView("highlight")}
            >
              {highlightLabel}
            </Button>
          </div>
        )}

        <p
          dir="rtl"
          lang="ar"
          className="rounded-lg bg-secondary px-4 py-3 text-center font-quran text-2xl leading-[1.9] text-secondary-foreground"
          data-testid="text-tajweed-example"
        >
          {approved && view === "highlight" && annotation
            ? annotation.segments.map((segment, index) => {
              const ruleIndex = rules.findIndex((rule) => rule.ruleKey === segment.ruleKey);
              const label = isAr ? segment.labelAr : segment.labelEn;
              return (
                <mark
                  key={`${segment.ruleKey}-${index}`}
                  data-rule-key={segment.ruleKey}
                  className="rounded-sm border-b-2 border-primary bg-accent px-0.5 text-accent-foreground"
                >
                  <span className="sr-only">{label}: </span>
                  <span aria-hidden="true">{segment.text}</span>
                  <sup aria-hidden="true" className="ms-0.5 align-super font-sans text-[0.6em] font-semibold">
                    {formatLocalizedNumber(ruleIndex + 1, lang)}
                  </sup>
                </mark>
              );
            })
            : exampleAr}
        </p>

        {approved && view === "highlight" && (
          <div aria-label={isAr ? "مفتاح علامات التجويد" : "Tajweed highlight legend"} data-testid="tajweed-legend">
            <h4 className="mb-2 text-xs font-semibold text-foreground">
              {isAr ? "دليل العلامات" : "Highlight key"}
            </h4>
            <ul className="space-y-1.5 text-xs text-foreground">
              {rules.map((rule, index) => (
                <li key={rule.ruleKey} className="flex items-start gap-2">
                  <span className="shrink-0 rounded-sm border-b-2 border-primary bg-accent px-1 font-semibold text-accent-foreground">
                    {formatLocalizedNumber(index + 1, lang)}
                  </span>
                  <span dir={isAr ? "rtl" : "ltr"} lang={lang}>
                    {isAr ? rule.labelAr : rule.labelEn}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {approved && (
          <a
            href={annotation?.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-xs font-medium text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            data-testid="link-tajweed-reviewed-source"
          >
            {isAr ? "عرض المصدر المراجع" : "View reviewed source"}
          </a>
        )}
      </CardContent>
    </Card>
  );
}
