import { LanguageProvider, useLang } from "@workspace/qul-design-system/hooks/use-lang";
import { cn } from "@workspace/qul-design-system/lib/utils";

export { LanguageProvider, useLang };
export type { Lang } from "@workspace/qul-design-system/hooks/use-lang";

export function formatLocalizedNumber(value: number, lang: "en" | "ar", minimumIntegerDigits = 1) {
  const locale = lang === "ar" ? "ar-u-nu-arab" : "en-US";
  return new Intl.NumberFormat(locale, {
    minimumIntegerDigits,
    maximumFractionDigits: 0,
    useGrouping: false,
  }).format(value);
}

/**
 * Highlights a classical Arabic tajweed term cleanly.
 * - In English (LTR): displays both the Arabic term and its transliteration/gloss in a subtle highlighted chip.
 * - In Arabic (RTL): displays the Arabic term with scholarly emphasis and zero English clutter.
 */
export function ArabicTerm({
  ar,
  en,
  inverted = false,
  className,
}: {
  ar: string;
  en?: string;
  inverted?: boolean;
  className?: string;
}) {
  const { lang } = useLang();

  if (lang === "ar") {
    return (
      <span
        dir="rtl"
        lang="ar"
        className={cn(
          "inline-flex items-baseline font-arabic font-bold px-1.5 py-0.5 rounded-md mx-0.5",
          inverted
            ? "bg-primary-foreground/15 text-primary-foreground"
            : "bg-secondary text-secondary-foreground",
          className,
        )}
      >
        {ar}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1 px-1.5 py-0.5 rounded-md align-baseline mx-0.5",
        inverted
          ? "bg-primary-foreground/15 text-primary-foreground"
          : "bg-secondary text-secondary-foreground",
        className,
      )}
    >
      <span dir="rtl" lang="ar" className="font-arabic text-[1.15em] leading-none font-bold">
        {ar}
      </span>
      {en && <span className="text-[0.82em] font-semibold">{en}</span>}
    </span>
  );
}
