import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLocation, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, BookMarked, ExternalLink, Columns2, Square, Mic, Sparkles, Box, ChevronLeft, ChevronRight } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCompleteLesson, getGetProgressQueryKey } from "@workspace/api-client-react";
import { ArticulationGuide, type Letter } from "@workspace/qul-design-system/components/articulation-guide";
import { Articulation3D } from "@workspace/qul-design-system/components/articulation-3d";
import { AudioButton } from "@workspace/qul-design-system/components/audio-button";
import { useToast } from "@workspace/qul-design-system/hooks/use-toast";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { PageTitle } from "@/components/shell";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { useSessionId } from "@/hooks/use-session";
import { useLang, ArabicTerm } from "@/lib/i18n";
import { audioUrl } from "@/lib/session";

const TAFKHIM_LEVELS = [
  { rankEn: "1st", rankAr: "المرتبة ١", labelEn: "Fatha + Alif", labelAr: "مفتوح بعده ألف", ar: "قَالَ", noteEn: "Strongest fullness", noteAr: "أقوى درجات التفخيم" },
  { rankEn: "2nd", rankAr: "المرتبة ٢", labelEn: "Fatha alone", labelAr: "مفتوح ليس بعده ألف", ar: "خَلَقَكُمْ", noteEn: "Clear open heaviness", noteAr: "تفخيم واضح ومفتوح" },
  { rankEn: "3rd", rankAr: "المرتبة ٣", labelEn: "Damma", labelAr: "مضموم", ar: "يَقُولُ", noteEn: "Rounded heaviness", noteAr: "تفخيم مع ضم الشفتين" },
  { rankEn: "4th", rankAr: "المرتبة ٤", labelEn: "Sukun", labelAr: "ساكن", ar: "اقْرَأْ", noteEn: "Heavy with qalqalah", noteAr: "تفخيم مع قلقلة" },
  { rankEn: "5th", rankAr: "المرتبة ٥", labelEn: "Kasra", labelAr: "مكسور", ar: "قِيلَ", noteEn: "Gentlest heavy degree", noteAr: "أخف درجات التفخيم" },
];

export default function LessonPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const search = useSearch();
  const [, nav] = useLocation();
  const unitParam = new URLSearchParams(search).get("unit");

  const [unitId, setUnitId] = useState<string>(() => {
    const found = HAFS_UNITS.find((u) => u.id === unitParam);
    return found ? found.id : HAFS_UNITS[0].id;
  });

  useEffect(() => {
    if (unitParam && HAFS_UNITS.some((u) => u.id === unitParam)) {
      setUnitId(unitParam);
    }
  }, [unitParam]);

  const [letter, setLetter] = useState<Letter>("qaf");
  const [viewMode, setViewMode] = useState<"2d" | "compare" | "3d">("2d");
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [scrollCues, setScrollCues] = useState({ start: false, end: false });
  const sessionId = useSessionId();
  const qc = useQueryClient();
  const { toast } = useToast();
  const complete = useCompleteLesson();

  const unitIdx = HAFS_UNITS.findIndex((u) => u.id === unitId);
  const safeUnitIdx = unitIdx >= 0 ? unitIdx : 0;
  const unit = HAFS_UNITS[safeUnitIdx];
  const nextUnit = HAFS_UNITS[(safeUnitIdx + 1) % HAFS_UNITS.length];

  const updateScrollCues = useCallback(() => {
    const el = tabListRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setScrollCues({ start: false, end: false });
      return;
    }
    const pos = Math.abs(el.scrollLeft);
    setScrollCues({
      start: pos > 6,
      end: pos < maxScroll - 6,
    });
  }, []);

  useEffect(() => {
    updateScrollCues();
    const el = tabListRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateScrollCues);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateScrollCues, lang]);

  const scrollTabsBy = (direction: -1 | 1) => {
    const el = tabListRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delta = direction * 220 * (isAr ? -1 : 1);
    el.scrollBy({ left: delta, behavior: reduced ? "auto" : "smooth" });
  };

  const selectUnit = (id: string, shouldFocus = false) => {
    setUnitId(id);
    nav(`/lesson?unit=${id}`, { replace: true });
    const btn = tabRefs.current[id];
    if (btn) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      btn.scrollIntoView({ behavior: reduced ? "auto" : "smooth", inline: "nearest", block: "nearest" });
      if (shouldFocus) btn.focus();
    }
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const nextKey = isAr ? "ArrowLeft" : "ArrowRight";
    const prevKey = isAr ? "ArrowRight" : "ArrowLeft";
    let targetIdx: number | null = null;

    if (e.key === nextKey) targetIdx = (idx + 1) % HAFS_UNITS.length;
    else if (e.key === prevKey) targetIdx = (idx - 1 + HAFS_UNITS.length) % HAFS_UNITS.length;
    else if (e.key === "Home") targetIdx = 0;
    else if (e.key === "End") targetIdx = HAFS_UNITS.length - 1;

    if (targetIdx !== null) {
      e.preventDefault();
      selectUnit(HAFS_UNITS[targetIdx].id, true);
    }
  };

  const finish = () =>
    complete.mutate(
      { data: { sessionId } },
      {
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: getGetProgressQueryKey({ sessionId }) });
          nav(`/practice?unit=${unit.id}`);
        },
        onError: () =>
          toast({
            title: isAr ? "تعذّر حفظ إتمام الدرس" : "Couldn't mark the lesson complete",
            description: isAr ? "حاول مجددًا بعد لحظة." : "Please try again in a moment.",
          }),
      },
    );

  return (
    <div>
      <PageTitle
        eyebrow={isAr ? `منهج حفص عن عاصم · الوحدة ${unit.number} من ٠٩` : `Hafs ‘an ‘Asim Curriculum · Unit ${unit.number} of 09`}
        title={isAr ? unit.titleAr : unit.titleEn}
        arabic={unit.titleAr}
      >
        {isAr ? unit.summaryAr : unit.summaryEn}
      </PageTitle>

      {/* Complete 9-Unit Hafs Curriculum Switcher */}
      <div className="mb-7">
        <div className="flex items-center justify-between gap-2 mb-1.5 text-xs text-muted-foreground">
          <span>
            {isAr
              ? `الوحدات (١–٩) · اختر وحدة أو استخدم الأسهم`
              : `Units (1–9) · Scroll or use arrow keys`}
          </span>
          {(scrollCues.start || scrollCues.end) && (
            <div className="hidden sm:inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollTabsBy(-1)}
                disabled={!scrollCues.start}
                aria-label={isAr ? "التمرير للوحدات السابقة" : "Scroll to previous units"}
                className="inline-grid place-items-center h-9 w-9 rounded-full border border-border bg-card text-foreground disabled:opacity-35 hover:border-primary/40 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTabsBy(1)}
                disabled={!scrollCues.end}
                aria-label={isAr ? "التمرير للوحدات التالية" : "Scroll to next units"}
                className="inline-grid place-items-center h-9 w-9 rounded-full border border-border bg-card text-foreground disabled:opacity-35 hover:border-primary/40 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          {scrollCues.start && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 start-0 w-10 z-10 bg-gradient-to-e from-background via-background/80 to-transparent"
            />
          )}
          {scrollCues.end && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 end-0 w-10 z-10 bg-gradient-to-s from-background via-background/80 to-transparent"
            />
          )}
          <div
            ref={tabListRef}
            onScroll={updateScrollCues}
            className="-mx-1 px-1 overflow-x-auto pb-2 scroll-smooth"
            role="tablist"
            aria-label={isAr ? "وحدات التجويد" : "Hafs Tajweed Units"}
          >
            <div className="flex gap-2 min-w-max">
              {HAFS_UNITS.map((u, idx) => {
                const active = u.id === unit.id;
                return (
                  <button
                    key={u.id}
                    ref={(el) => {
                      tabRefs.current[u.id] = el;
                    }}
                    id={`tab-unit-${u.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`panel-unit-${u.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => selectUnit(u.id)}
                    onKeyDown={(e) => onTabKeyDown(e, idx)}
                    data-testid={`tab-unit-${u.id}`}
                    className={cn(
                      "rounded-full px-3.5 min-h-11 text-xs font-medium border transition inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      active
                        ? "bg-primary text-primary-foreground border-primary shadow-xs"
                        : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
                    )}
                  >
                    <span className={cn("font-mono text-[10px]", active ? "text-primary-foreground" : "text-muted-foreground")}>{u.number}</span>
                    <span>{isAr ? u.titleAr : u.titleEn.split(" (")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Key Classical Terms Strip */}
      <div className="flex flex-wrap items-center gap-1.5 mb-6">
        <span className="text-xs text-muted-foreground me-1">
          {isAr ? "المصطلحات الأساسية:" : "Key Arabic terms:"}
        </span>
        {unit.keyTerms.map((term) => (
          <ArabicTerm key={term.ar} ar={term.ar} en={term.en} />
        ))}
      </div>

      {/* Unit Sub-Rules Breakdown */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${unit.id}-${lang}`}
          id={`panel-unit-${unit.id}`}
          role="tabpanel"
          aria-labelledby={`tab-unit-${unit.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28 }}
          className="space-y-6"
        >
          <section className="grid md:grid-cols-2 gap-4">
            {unit.subRules.map((rule) => (
              <div key={rule.titleEn} className="rounded-3xl bg-card border border-border p-5 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-display text-lg leading-snug">{isAr ? rule.titleAr : rule.titleEn}</h2>
                      {!isAr && (
                        <p dir="rtl" lang="ar" className="font-arabic text-base text-primary mt-0.5">
                          {rule.titleAr}
                        </p>
                      )}
                    </div>
                    <span dir="rtl" lang="ar" className="font-quran text-2xl text-primary bg-primary/10 px-3 py-1 rounded-xl shrink-0">
                      {rule.exampleAr}
                    </span>
                  </div>
                  {rule.formulaAr && (
                    <p dir="rtl" lang="ar" className="font-arabic text-sm text-primary font-semibold mt-2">
                      {rule.formulaAr}
                    </p>
                  )}
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {isAr ? rule.descAr : rule.descEn}
                  </p>
                </div>
              </div>
            ))}
          </section>

          {/* Practical Voice Coaching Box */}
          <section className="rounded-3xl bg-secondary/60 border border-border p-5">
            <p className="text-xs text-primary font-semibold inline-flex items-center gap-1.5">
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
              {isAr ? "كيف تطبّق ذلك بصوتك؟" : "How to apply this in your recitation"}
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed">
              {(isAr ? unit.voiceTipsAr : unit.voiceTipsEn).map((tip) => (
                <li key={tip} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Interactive 2D Articulation Guide & 5 Levels of Tafkhim (shown in Unit 07 Tafkhim & Unit 01 Makharij) */}
          {(unit.has2DContrast || unit.id === "makharij") && (
            <section className="rounded-[2rem] bg-card border border-border p-5 md:p-7 space-y-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-xs text-primary font-semibold inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {isAr ? "طبقة توضيحية تفاعلية (2D/3D) · مثال ق / ك" : "Interactive 2D/3D Articulation Layer · ق / ك Example"}
                  </p>
                  <h2 className="font-display text-2xl mt-0.5">
                    {isAr ? "أين يخرج الصوت؟ (رسم توضيحي واضح)" : "See the exact tongue shift in 2D & 3D"}
                  </h2>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <div role="tablist" aria-label={isAr ? "طريقة العرض" : "Diagram view"} className="flex rounded-full bg-muted p-1">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "2d"}
                      onClick={() => setViewMode("2d")}
                      data-testid="button-view-single"
                      className={cn(
                        "px-3 min-h-11 sm:min-h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        viewMode === "2d" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground",
                      )}
                    >
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      {isAr ? "رسم 2D" : "2D Guide"}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "compare"}
                      onClick={() => setViewMode("compare")}
                      data-testid="button-view-compare"
                      className={cn(
                        "px-3 min-h-11 sm:min-h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        viewMode === "compare" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground",
                      )}
                    >
                      <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {isAr ? "مقارنة ق / ك" : "Compare ق / ك"}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "3d"}
                      onClick={() => setViewMode("3d")}
                      data-testid="button-view-3d"
                      className={cn(
                        "px-3 min-h-11 sm:min-h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        viewMode === "3d" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground",
                      )}
                    >
                      <Box className="h-3.5 w-3.5" aria-hidden="true" />
                      {isAr ? "نموذج 3D" : "3D Model"}
                    </button>
                  </div>

                  {viewMode !== "compare" && (
                    <div role="tablist" aria-label={isAr ? "اختر الحرف" : "Select letter"} className="relative flex rounded-full bg-muted p-1">
                      {(["qaf", "kaf"] as Letter[]).map((l) => (
                        <button
                          key={l}
                          type="button"
                          role="tab"
                          aria-selected={letter === l}
                          onClick={() => setLetter(l)}
                          data-testid={`button-toggle-${l}`}
                          className={cn(
                            "relative px-4 min-h-11 rounded-full text-sm font-medium flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            letter === l ? "text-primary-foreground" : "text-muted-foreground",
                          )}
                        >
                          {letter === l && (
                            <motion.span
                              layoutId="lettertab"
                              className={cn("absolute inset-0 rounded-full", l === "qaf" ? "bg-primary" : "bg-accent")}
                              transition={{ type: "spring", stiffness: 400, damping: 34 }}
                            />
                          )}
                          <span className={cn("relative font-arabic text-2xl leading-none", letter === l && l === "kaf" && "text-accent-foreground")}>
                            {l === "qaf" ? "ق" : "ك"}
                          </span>
                          <span className={cn("relative", letter === l && l === "kaf" && "text-accent-foreground")}>
                            {l === "qaf" ? (isAr ? "مفخّم" : "Heavy") : (isAr ? "مرقّق" : "Light")}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {viewMode === "compare" ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {(["qaf", "kaf"] as Letter[]).map((l) => (
                    <div key={l} className="rounded-2xl bg-background border border-border/70 p-3.5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg">
                          {l === "qaf"
                            ? isAr ? "حرف القاف — مفخّم" : "Qaf — Heavy (Tafkhim)"
                            : isAr ? "حرف الكاف — مرقّق" : "Kaf — Light (Tarqiq)"}
                        </span>
                        <span dir="rtl" lang="ar" className={cn("font-arabic text-4xl leading-none", l === "qaf" ? "text-primary" : "text-accent-foreground")}>
                          {l === "qaf" ? "قَ" : "كَ"}
                        </span>
                      </div>
                      <ArticulationGuide letter={l} />
                      <AudioButton
                        src={audioUrl(l === "qaf" ? "qaf.mp3" : "kaf.mp3")}
                        label={l === "qaf" ? (isAr ? "استمع إلى قَ" : "Hear قَ") : (isAr ? "استمع إلى كَ" : "Hear كَ")}
                        testId={`button-compare-play-${l}`}
                        variant={l === "qaf" ? "primary" : "soft"}
                        className="w-full"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid md:grid-cols-[1.25fr_1fr] gap-6 items-center">
                  <div className="rounded-2xl bg-background border border-border/60 p-3.5">
                    {viewMode === "3d" ? <Articulation3D letter={letter} /> : <ArticulationGuide letter={letter} />}
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-baseline gap-3">
                      <span dir="rtl" lang="ar" className={cn("font-arabic text-6xl leading-none", letter === "qaf" ? "text-primary" : "text-accent-foreground")}>
                        {letter === "qaf" ? "ق" : "ك"}
                      </span>
                      <div>
                        <span className="font-display text-xl block">
                          {letter === "qaf"
                            ? isAr ? "أقصى اللسان (مفخّم)" : "Back of tongue — Heavy"
                            : isAr ? "أمام القاف قليلًا (مرقّق)" : "Slightly forward — Light"}
                        </span>
                        <span dir="rtl" lang="ar" className="font-arabic text-sm text-muted-foreground block mt-0.5">
                          {letter === "qaf"
                            ? "أَقْصَى اللِّسَانِ مَعَ الحَنَكِ اللَّحْمِيّ"
                            : "أَقْصَى اللِّسَانِ أَسْفَلَ مَخْرَجِ القَافِ قَلِيلًا"}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <AudioButton src={audioUrl("qaf.mp3")} label={isAr ? "استمع قَ" : "Hear قَ"} testId="button-play-lesson-qaf" variant={letter === "qaf" ? "primary" : "soft"} />
                      <AudioButton src={audioUrl("kaf.mp3")} label={isAr ? "استمع كَ" : "Hear كَ"} testId="button-play-lesson-kaf" variant={letter === "kaf" ? "primary" : "soft"} />
                    </div>
                    <AudioButton
                      src={audioUrl(letter === "qaf" ? "qaf-slow.mp3" : "kaf-slow.mp3")}
                      label={isAr ? `استمع ببطء (٠.٥×) لـ ${letter === "qaf" ? "قَ" : "كَ"}` : `Listen slowly (0.5×) — ${letter === "qaf" ? "قَ" : "كَ"}`}
                      testId="button-play-lesson-slow"
                      variant="soft"
                      playbackRate={0.75}
                      className="w-full"
                    />
                  </div>
                </div>
              )}

              {unit.has2DContrast && (
                <div className="pt-4 border-t border-border/60">
                  <p className="text-sm font-semibold mb-3">
                    {isAr ? "مراتب التفخيم الخمس (ابن الجزري)" : "Five Levels of Tafkhim (Ibn al-Jazari)"}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {TAFKHIM_LEVELS.map((lvl) => (
                      <div key={lvl.ar} className="rounded-2xl bg-background border border-border/70 p-3 text-center">
                        <span className="text-[11px] font-semibold text-primary">{isAr ? lvl.rankAr : lvl.rankEn}</span>
                        <p dir="rtl" lang="ar" className="font-quran text-2xl text-primary mt-1">{lvl.ar}</p>
                        <p className="text-xs font-medium mt-1">{isAr ? lvl.labelAr : lvl.labelEn}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Verified Scholarly Sources via Qaf */}
          <section className="rounded-[2rem] bg-card border border-border p-5 md:p-6">
            <p className="text-xs text-primary font-semibold inline-flex items-center gap-1.5 mb-3">
              <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
              {isAr ? "المصادر العلمية الموثّقة لهذه الوحدة عبر قاف (Qaf)" : "Verified Classical Sources for this Unit via Qaf"}
            </p>
            <div className={cn("grid gap-3", unit.citations.length > 1 ? "md:grid-cols-2" : "grid-cols-1")}>
              {unit.citations.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-background border border-border/70 p-4 hover:border-primary/40 transition flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p dir="rtl" lang="ar" className="font-arabic text-base text-primary">{src.bookAr}</p>
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary shrink-0 mt-1" />
                    </div>
                    {!isAr && <p className="text-xs font-medium text-foreground mt-0.5">{src.bookEn}</p>}
                    <p className="text-[11px] text-muted-foreground">
                      {isAr ? `${src.authorAr} · ${src.refAr}` : `${src.authorEn} · ${src.refEn}`}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      {isAr ? src.summaryAr : src.summaryEn}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </motion.div>
      </AnimatePresence>

      {/* Unit Footer Actions */}
      <div className="mt-8 flex items-center justify-between gap-3 flex-wrap">
        <button
          type="button"
          onClick={() => selectUnit(nextUnit.id)}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 min-h-12 text-sm font-medium hover:border-primary/40 transition"
        >
          {isAr ? `الوحدة التالية: ${nextUnit.titleAr}` : `Next Unit: ${nextUnit.titleEn.split(" (")[0]}`}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </button>

        <button
          onClick={finish}
          disabled={complete.isPending || !sessionId}
          data-testid="button-complete-lesson"
          className="inline-flex items-center gap-2.5 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold disabled:opacity-60 active:scale-[0.98] transition"
        >
          <Check className="h-4 w-4" />
          {complete.isPending
            ? isAr ? "جارٍ الحفظ…" : "Saving…"
            : isAr ? "الانتقال إلى التدريب الصوتي" : "Go to Voice Practice"}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
