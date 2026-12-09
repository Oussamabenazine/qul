import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Mic, LineChart, BookMarked, Sparkles, Lock } from "lucide-react";
import { useGetProgress, getGetProgressQueryKey } from "@workspace/api-client-react";
import { HAFS_UNITS, EXTRA_CONTRASTS } from "@/data/hafs-curriculum";
import { useSessionId } from "@/hooks/use-session";
import { useLang, ArabicTerm } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const sessionId = useSessionId();
  const { data } = useGetProgress(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetProgressQueryKey({ sessionId }) } },
  );
  const pct = Math.round(data?.completionPercent ?? 0);

  return (
    <div className="space-y-10">
      {/* Hero — Complete Hafs 'an 'Asim Mission */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] bg-primary text-primary-foreground p-7 md:p-10"
      >
        <div className="absolute inset-0 girih opacity-60" />
        <div
          className="absolute -left-10 -bottom-16 font-arabic text-[14rem] leading-none text-primary-foreground/[0.07] select-none"
          aria-hidden
        >
          قُلْ
        </div>
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.2em] text-accent-on-dark font-semibold">
            {isAr ? "بسم الله · رواية حفص عن عاصم" : "Bismillah · Hafs ‘an ‘Asim Tajweed"}
          </p>
          <h1 className="font-display text-4xl md:text-5xl leading-[1.12] mt-4 max-w-xl">
            {isAr
              ? "اتقن أحكام التجويد برواية حفص، واقرأ القرآن بثقةٍ وطمأنينة."
              : "Recite with confidence. All Hafs ‘an ‘Asim tajweed rules, guided calmly."}
          </h1>
          <p className="mt-4 text-primary-foreground/85 max-w-xl leading-relaxed">
            {isAr ? (
              <>
                من <ArabicTerm ar="مَخَارِج الحُرُوف" inverted /> و<ArabicTerm ar="النُّون السَّاكِنَة" inverted /> إلى{" "}
                <ArabicTerm ar="أَحْكَام المَدّ" inverted /> و<ArabicTerm ar="القَلْقَلَة" inverted /> و<ArabicTerm ar="الوَقْف" inverted />
                — منهجٌ متكامل موثّق من أمهات كتب التجويد عبر منصة قاف (Qaf).
              </>
            ) : (
              <>
                From <ArabicTerm ar="مَخَارِج الحُرُوف" en="Makharij" inverted /> and{" "}
                <ArabicTerm ar="النُّون السَّاكِنَة" en="Nun Sakinah" inverted /> to{" "}
                <ArabicTerm ar="المُدُود" en="Al-Mudud" inverted />,{" "}
                <ArabicTerm ar="القَلْقَلَة" en="Qalqalah" inverted />, and{" "}
                <ArabicTerm ar="الوَقْف" en="Al-Waqf" inverted /> — a complete curriculum grounded in classical tajweed books via Qaf.
              </>
            )}
          </p>

          <div className="mt-7 flex items-center gap-3 flex-wrap">
            <Link
              href="/lesson?unit=makharij"
              data-testid="button-start-practice"
              className="inline-flex items-center gap-3 rounded-full bg-accent text-accent-foreground ps-6 pe-2 min-h-14 font-semibold active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              {isAr ? "تصفّح أدلة منهج حفص (٩ وحدات)" : "Explore all 9 Hafs study units"}
              <span className="grid place-items-center h-10 w-10 rounded-full bg-primary text-primary-foreground">
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </span>
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground px-5 min-h-14 text-sm font-medium hover:bg-primary-foreground/15 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-on-dark focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              {isAr ? "التدريب الصوتي (ق / ك)" : "Voice Practice (ق / ك)"}
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Quick Navigation Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            href: "/lesson",
            icon: BookOpen,
            t: isAr ? "منهج التجويد" : "Tajweed Curriculum",
            s: isAr ? "٩ أدلة دراسية برواية حفص · موثّقة عبر قاف" : "9 Hafs study guides · Qaf-verified",
            id: "lesson",
          },
          {
            href: "/practice",
            icon: Mic,
            t: isAr ? "التدريب الصوتي" : "Voice Practice",
            s: isAr ? "تدريب تفاعلي لـ (ق / ك) · استمع وسجّل وقارن" : "Interactive ق / ك drills · Listen & record",
            id: "practice",
          },
          {
            href: "/progress",
            icon: LineChart,
            t: isAr ? "التقدّم" : "Progress",
            s: data
              ? isAr ? `${pct}٪ من تدريب (ق / ك) المسجّل` : `${pct}% of ق / ك voice practice logged`
              : isAr ? "سجلّك الشخصي الهادئ" : "Your quiet record",
            id: "progress",
          },
        ].map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }}
          >
            <Link
              href={c.href}
              data-testid={`link-quick-${c.id}`}
              className="flex sm:flex-col items-center sm:items-start gap-4 rounded-2xl bg-card border border-border p-5 min-h-16 hover:border-primary/40 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="grid place-items-center h-11 w-11 rounded-xl bg-secondary text-primary">
                <c.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-lg">{c.t}</span>
                <span className="block text-sm text-muted-foreground">{c.s}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-muted-foreground sm:hidden rtl:rotate-180" aria-hidden="true" />
            </Link>
          </motion.div>
        ))}
      </section>

      {/* Core Curriculum: Complete Hafs 'an 'Asim Tajweed Units (Powered by Qaf) */}
      <section>
        <div className="flex items-end justify-between gap-3 flex-wrap mb-4">
          <div>
            <p className="text-xs text-accent-text font-semibold inline-flex items-center gap-1.5">
              <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
              {isAr ? "موثّق من أمهات كتب التجويد عبر قاف (Qaf)" : "Grounded in classical tajweed books via Qaf"}
            </p>
            <h2 className="font-display text-2xl md:text-3xl mt-1">
              {isAr ? "منهج أحكام التجويد الكامل — حفص عن عاصم" : "Complete Hafs ‘an ‘Asim Tajweed Curriculum"}
            </h2>
          </div>
          <span className="text-xs text-muted-foreground">
            {isAr ? "٩ أدلة دراسية · تدريب صوتي تفاعلي في الوحدة ٠٧" : "9 study guides · Interactive voice practice in Unit 07"}
          </span>
        </div>

        {/* Concise Qaf-Verified Classical Sources Explainer */}
        <div
          data-testid="callout-qaf-explainer"
          className="mb-4 rounded-2xl bg-secondary/50 border border-border/80 px-4 py-3 text-xs text-muted-foreground leading-relaxed flex items-start gap-2.5"
        >
          <BookMarked className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            {isAr ? (
              <>
                <strong className="text-foreground font-semibold">ما معنى «موثّق عبر قاف»؟</strong>{" "}
                كل وحدة في هذا المنهج مربوطة بمواضع محقّقة من أمهات كتب التجويد (مثل المقدمة الجزرية وتحفة الأطفال والنشر) عبر منصة{" "}
                <span className="font-medium text-foreground">قاف (qaf.ai)</span>. جميع الوحدات التسع جاهزة للدراسة والمراجعة اليوم، بينما يبدأ التدريب الصوتي التفاعلي بالوحدة ٠٧ (ق / ك) مع رسم توضيحي ثنائي وثلاثي الأبعاد.
              </>
            ) : (
              <>
                <strong className="text-foreground font-semibold">What “Qaf-verified” means:</strong>{" "}
                every unit links directly to cited passages from classical tajweed manuals (including{" "}
                <em>al-Muqaddima al-Jazariyya</em>, <em>Tuhfat al-Atfal</em>, and <em>al-Nashr</em>) indexed on{" "}
                <span className="font-medium text-foreground">Qaf (qaf.ai)</span>. All 9 units are ready as study guides today, while interactive voice recording and playback start with Unit 07 (ق / ك).
              </>
            )}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {HAFS_UNITS.map((unit) => {
            const hasVoice = Boolean(unit.has2DContrast);
            const hasVisual = unit.id === "makharij";
            const modeLabel = hasVoice
              ? isAr ? "دليل + تدريب صوتي" : "Study + Voice"
              : hasVisual
                ? isAr ? "دليل + رسم 2D/3D" : "Study + 2D/3D"
                : isAr ? "دليل دراسي" : "Study guide";

            return (
              <Link
                key={unit.id}
                href={`/lesson?unit=${unit.id}`}
                data-testid={`card-unit-${unit.id}`}
                className="group rounded-2xl bg-card border border-border p-4.5 hover:border-primary/50 hover:shadow-xs transition flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-accent-text bg-accent/15 px-2 py-0.5 rounded-full shrink-0">
                      {unit.number}
                    </span>
                    {!isAr && (
                      <span dir="rtl" lang="ar" className="font-arabic text-xl text-primary leading-none shrink-0">
                        {unit.titleAr}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg mt-2.5 group-hover:text-primary transition-colors">
                    {isAr ? unit.titleAr : unit.titleEn}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {isAr ? unit.shortAr : unit.shortEn}
                  </p>
                  <div className="mt-2.5">
                    <span
                      className={cn(
                        "text-[11px] font-medium px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 whitespace-nowrap",
                        hasVoice
                          ? "bg-primary/12 text-primary"
                          : hasVisual
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-muted text-muted-foreground",
                      )}
                    >
                      {hasVoice && <Mic className="h-3 w-3" aria-hidden="true" />}
                      {modeLabel}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-border/50 text-[11px] text-muted-foreground">
                  <span>
                    {isAr ? `${unit.subRules.length} محاور · ${unit.citations.length} مصدر قاف` : `${unit.subRules.length} rules · ${unit.citations.length} Qaf source${unit.citations.length > 1 ? "s" : ""}`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-primary rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Extra Targeted Layer: Confusing Letter Contrasts (NOT the core selling point) */}
      <section className="rounded-[2rem] bg-secondary/45 border border-border p-5 md:p-6">
        <div className="flex items-end justify-between gap-3 flex-wrap mb-4">
          <div>
            <p className="text-xs text-accent-text font-semibold inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {isAr ? "طبقة تدريب إضافية · الحروف المتقاربة" : "Extra Practice Layer · Confusing Letter Contrasts"}
            </p>
            <h2 className="font-display text-xl md:text-2xl mt-1">
              {isAr ? "تدريب إضافي على الحروف التي يكثر الخلط بينها" : "Targeted drills for commonly confused sounds"}
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              {isAr
                ? "تمارين مساعدة مركّزة بجانب المنهج الرئيسي، تبدأ بحرفي القاف والكاف (مع رسم توضيحي ثنائي وثلاثي الأبعاد وتدريب صوتي)."
                : "An optional precision layer alongside the full Hafs curriculum—starting with interactive ق / ك voice and 2D/3D tongue drills."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {EXTRA_CONTRASTS.map((c) =>
            c.live ? (
              <Link
                key={c.id}
                href={c.route || "/practice"}
                data-testid={`card-contrast-${c.id}`}
                className="rounded-2xl bg-card border border-primary/35 p-4 hover:border-primary transition flex items-center justify-between gap-2"
              >
                <div>
                  <span dir="rtl" lang="ar" className="font-arabic text-2xl text-primary font-bold block leading-none">
                    {c.pair}
                  </span>
                  <span className="text-xs font-medium mt-1.5 block">{isAr ? c.titleAr : c.titleEn}</span>
                  <span className="text-[10px] text-primary font-semibold">
                    {isAr ? "متاح للتدريب الآن" : "Interactive · Ready"}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-primary shrink-0 rtl:rotate-180" />
              </Link>
            ) : (
              <div
                key={c.id}
                aria-disabled="true"
                className={cn("rounded-2xl border border-dashed border-border bg-background/60 p-4 flex items-center justify-between gap-2 opacity-75")}
              >
                <div>
                  <span dir="rtl" lang="ar" className="font-arabic text-2xl text-muted-foreground block leading-none">
                    {c.pair}
                  </span>
                  <span className="text-xs font-medium text-foreground/75 mt-1.5 block">{isAr ? c.titleAr : c.titleEn}</span>
                  <span className="text-[10px] text-muted-foreground">{isAr ? "قريبًا" : "Soon"}</span>
                </div>
                <Lock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
