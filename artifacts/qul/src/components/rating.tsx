import { useState } from "react";
import { Check, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { useRecordAttempt, getGetProgressQueryKey, type DrillType, type SelfRating } from "@workspace/api-client-react";
import { useToast } from "@workspace/qul-design-system/hooks/use-toast";
import { useLang } from "@/lib/i18n";
import { cn } from "@workspace/qul-design-system/lib/utils";

export function RatingBar({ sessionId, drillType, itemKey, arabicText, hasModelAudio = true }: { sessionId: string; drillType: DrillType; itemKey: string; arabicText: string; hasModelAudio?: boolean }) {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const qc = useQueryClient();
  const { toast } = useToast();
  const record = useRecordAttempt();
  const [saved, setSaved] = useState<SelfRating | null>(null);
  const [lastKey, setLastKey] = useState(itemKey);
  if (lastKey !== itemKey) { setLastKey(itemKey); setSaved(null); }

  const rate = (rating: SelfRating) => {
    record.mutate({ data: { sessionId, drillType, itemKey, arabicText, rating } }, {
      onSuccess: () => { setSaved(rating); qc.invalidateQueries({ queryKey: getGetProgressQueryKey({ sessionId }) }); },
      onError: () => toast({
        title: isAr ? "تعذّر حفظ التقييم" : "Couldn't save that rating",
        description: isAr ? "تحقق من الاتصال وحاول مجددًا." : "Please check your connection and try again.",
      }),
    });
  };
  const opts: { r: SelfRating; label: string; sub: string; icon: typeof Check }[] = [
    {
      r: "close",
      label: isAr ? (hasModelAudio ? "قريب من النموذج" : "واضح ومتقن") : (hasModelAudio ? "Close" : "Clear"),
      sub: isAr ? (hasModelAudio ? "النطق واضح ومطابق تقريبًا" : "طبّقت الحكم بوضوح") : (hasModelAudio ? "Sounded like the model" : "I applied the rule clearly"),
      icon: Check,
    },
    {
      r: "need_more_practice",
      label: isAr ? "أحتاج تدريبًا أكثر" : "Practice again",
      sub: isAr ? "سأعيد المحاولة بهدوء" : "I want to try this again",
      icon: RefreshCw,
    },
  ];
  return (
    <div>
      <p id={`rating-question-${itemKey}`} className="mb-2 text-sm font-medium">
        {isAr
          ? (hasModelAudio ? "كيف كان نطقك مقارنةً بالنموذج؟" : "كيف شعرت بمحاولتك؟")
          : (hasModelAudio ? "How did it compare?" : "How did your recitation feel?")}
      </p>
      <div role="group" aria-labelledby={`rating-question-${itemKey}`} className="grid grid-cols-2 gap-3">
        {opts.map(({ r, label, sub, icon: Icon }) => (
          <button
            key={r}
            type="button"
            disabled={record.isPending || !sessionId}
            onClick={() => rate(r)}
            aria-pressed={saved === r}
            data-testid={`button-rate-${r}-${itemKey}`}
            className={cn(
              "rounded-2xl border p-3 text-start min-h-16 transition active:scale-[0.98] disabled:opacity-60",
              saved === r
                ? (r === "close" ? "bg-primary text-primary-foreground border-primary" : "bg-accent text-accent-foreground border-accent")
                : "bg-card border-border hover:border-primary/40",
            )}
          >
            <span className="flex items-center gap-2 text-sm font-medium"><Icon aria-hidden="true" className="h-4 w-4 shrink-0" />{label}</span>
            <span className={cn("mt-0.5 block text-xs", saved === r ? "text-current" : "text-muted-foreground")}>{sub}</span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {saved && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="mt-2 text-xs text-muted-foreground"
            data-testid="status-rating-saved"
          >
            {isAr
              ? saved === "close"
                ? (hasModelAudio ? "تم الحفظ. ما شاء الله — حافظ على هذا المخرج، تقدّم جميل." : "تم الحفظ. أحسنت في تطبيق الحكم — واصل التدرّب.")
                : (hasModelAudio ? "تم الحفظ. استمع للنموذج ببطء مرة أخرى ثم جرّب بهدوء — أنت تبني إتقانًا." : "تم الحفظ. أعد قراءة المثال بهدوء وركّز على الحكم.")
              : saved === "close"
                ? (hasModelAudio ? "Saved. Nice progress — keep that articulation shape in mind." : "Saved. You applied the rule clearly; keep practicing.")
                : (hasModelAudio ? "Saved. Listen once more, slowly, then try again — you are building control." : "Saved. Read the example again slowly and focus on the rule.")}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
