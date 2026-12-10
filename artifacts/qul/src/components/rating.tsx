import { useState } from "react";
import { Check, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { useRecordAttempt, getGetProgressQueryKey, type DrillType, type SelfRating } from "@workspace/api-client-react";
import { useToast } from "@workspace/qul-design-system/hooks/use-toast";
import { useLang } from "@/lib/i18n";
import { cn } from "@workspace/qul-design-system/lib/utils";

export function RatingBar({ sessionId, drillType, itemKey, arabicText }: { sessionId: string; drillType: DrillType; itemKey: string; arabicText: string }) {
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
      label: isAr ? "قريب من النموذج" : "Close",
      sub: isAr ? "النطق واضح ومطابق تقريبًا" : "Sounded like the model",
      icon: Check,
    },
    {
      r: "need_more_practice",
      label: isAr ? "أحتاج تدريبًا أكثر" : "Try again slowly",
      sub: isAr ? "سأعيد الاستماع والمحاولة بهدوء" : "You are building control",
      icon: RefreshCw,
    },
  ];
  return (
    <div>
      <p className="text-sm font-medium mb-2">{isAr ? "كيف كان نطقك مقارنةً بالنموذج؟" : "How did it compare?"}</p>
      <div className="grid grid-cols-2 gap-3">
        {opts.map(({ r, label, sub, icon: Icon }) => (
          <button
            key={r}
            disabled={record.isPending || !sessionId}
            onClick={() => rate(r)}
            data-testid={`button-rate-${r}-${itemKey}`}
            className={cn(
              "rounded-2xl border p-3 text-start min-h-16 transition active:scale-[0.98] disabled:opacity-60",
              saved === r
                ? (r === "close" ? "bg-primary text-primary-foreground border-primary" : "bg-accent text-accent-foreground border-accent")
                : "bg-card border-border hover:border-primary/40",
            )}
          >
            <span className="flex items-center gap-2 font-medium text-sm"><Icon className="h-4 w-4 shrink-0" />{label}</span>
            <span className="block text-xs opacity-75 mt-0.5">{sub}</span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {saved && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-xs text-muted-foreground mt-2" data-testid="status-rating-saved">
            {isAr
              ? saved === "close"
                ? "تم الحفظ. ما شاء الله — حافظ على هذا المخرج، تقدّم جميل."
                : "تم الحفظ. استمع للنموذج ببطء مرة أخرى ثم جرّب بهدوء — أنت تبني إتقانًا."
              : saved === "close"
                ? "Saved. Nice progress — keep that articulation shape in mind."
                : "Saved. Listen once more, slowly, then try again — you are building control."}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
