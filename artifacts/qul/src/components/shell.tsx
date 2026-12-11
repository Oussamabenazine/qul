import { type ReactNode, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, Home, Mic, LineChart, Languages, ClipboardCheck, Moon, Sun, Settings, CircleHelp, ArrowLeft, ArrowRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { QulLogo } from "@workspace/qul-design-system/components/qul-logo";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { hasCompletedOnboarding, useOnboarding } from "@/hooks/use-onboarding";
import { useSessionId } from "@/hooks/use-session";
import { rememberLearningPath } from "@/lib/learning-progress";

const NAV = [
  { href: "/", key: "home", en: "Home", ar: "الرئيسية", icon: Home },
  { href: "/lesson", key: "lesson", en: "Learn", ar: "التعلّم", icon: BookOpen },
  { href: "/quiz", key: "quiz", en: "Quiz", ar: "الاختبار", icon: ClipboardCheck },
  { href: "/practice", key: "practice", en: "Practice", ar: "التدريب", icon: Mic },
  { href: "/progress", key: "progress", en: "Progress", ar: "التقدّم", icon: LineChart },
];

const TOUR_STEPS = [
  { route: "/", target: "home-next-step" },
  { route: "/lesson?unit=makharij", target: "lesson-topic-list" },
  { route: "/practice?unit=makharij", target: "practice-topic-selection" },
  { route: "/quiz", target: "quiz-scope" },
  { route: "/progress", target: "chapter-progress-heading" },
];

export function Shell({ children }: { children: ReactNode }) {
  const [loc, setLocation] = useLocation();
  const sessionId = useSessionId();
  const { lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const { preferences, updatePreferences } = useOnboarding();
  const isAr = lang === "ar";
  const isDark = theme === "dark";
  const pathname = loc.split("?")[0];
  const preAccountFlow = ["/onboarding", "/assessment", "/identity"].includes(pathname);
  const hasAccountChoice = hasCompletedOnboarding();
  const hidePrimaryNavigation = preAccountFlow || !hasAccountChoice;
  const [tourStep, setTourStep] = useState<number | null>(null);
  const startedTour = useRef(false);

  useEffect(() => {
    if (tourStep === null) rememberLearningPath(sessionId, loc);
  }, [loc, sessionId, tourStep]);

  useEffect(() => {
    const replay = new URLSearchParams(loc.split("?")[1] ?? "").get("tour") === "1";
    let pendingFromStorage = false;
    try {
      pendingFromStorage = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}").tourPending === true;
    } catch {
      pendingFromStorage = false;
    }
    if (!startedTour.current && hasCompletedOnboarding() && (((preferences.tourPending || pendingFromStorage) && pathname === "/") || replay)) {
      startedTour.current = true;
      setTourStep(0);
    }
  }, [loc, pathname, preferences.completed, preferences.tourPending]);

  useEffect(() => {
    if (tourStep === null) return;
    const targetId = TOUR_STEPS[tourStep]?.target;
    const frame = window.requestAnimationFrame(() => {
      const target = targetId ? document.getElementById(targetId) : null;
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      target?.classList.add("ring-4", "ring-primary", "ring-offset-2", "relative", "z-40");
    });
    return () => {
      window.cancelAnimationFrame(frame);
      if (targetId) document.getElementById(targetId)?.classList.remove("ring-4", "ring-primary", "ring-offset-2", "relative", "z-40");
    };
  }, [loc, tourStep]);

  const finishTour = () => {
    setTourStep(null);
    startedTour.current = false;
    updatePreferences({ tourPending: false });
    if (new URLSearchParams(loc.split("?")[1] ?? "").has("tour")) setLocation("/", { replace: true });
  };

  const moveTour = (direction: -1 | 1) => {
    if (tourStep === null) return;
    const nextStep = tourStep + direction;
    if (nextStep < 0) return;
    if (nextStep >= TOUR_STEPS.length) {
      finishTour();
      return;
    }
    setTourStep(nextStep);
    setLocation(TOUR_STEPS[nextStep].route);
  };

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className={cn("min-h-[100dvh] flex flex-col", isAr && "font-sans")}>
      <header className="sticky top-0 z-30 backdrop-blur-md bg-background/85 border-b border-border/60">
        <div className="mx-auto max-w-3xl px-5 py-2 min-h-16 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <Link
            href="/"
            data-testid="link-logo"
            aria-label="QUL"
            className="flex items-baseline gap-2 shrink-0 min-h-11 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <QulLogo size="small" />
          </Link>

          <div className="order-2 flex items-center gap-1">
            {/* Bilingual Language Switcher: العربية (RTL) / EN (LTR) */}
            <div
              role="group"
              aria-label={isAr ? "تبديل اللغة" : "Switch language"}
              className="inline-flex items-center rounded-full bg-muted p-0.5 border border-border/70"
            >
              <Button
                type="button"
                onClick={() => setLang("ar")}
                data-testid="button-lang-ar"
                aria-pressed={isAr}
                variant={isAr ? "default" : "ghost"}
                size="sm"
                className="min-h-11 rounded-full px-2"
              >
                <Languages className="h-3 w-3 opacity-80" aria-hidden="true" />
                <span className="font-arabic text-sm leading-none">العربية</span>
              </Button>
              <Button
                type="button"
                onClick={() => setLang("en")}
                data-testid="button-lang-en"
                aria-pressed={!isAr}
                variant={!isAr ? "default" : "ghost"}
                size="sm"
                className="min-h-11 rounded-full px-2"
              >
                EN
              </Button>
            </div>

            <Button
              type="button"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              aria-label={isAr
                ? (isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن")
                : (isDark ? "Switch to light mode" : "Switch to dark mode")}
              aria-pressed={isDark}
              title={isAr ? (isDark ? "الوضع الفاتح" : "الوضع الداكن") : (isDark ? "Light mode" : "Dark mode")}
              variant="outline"
              size="sm"
              className="min-h-11 rounded-full px-2"
            >
              {isDark
                ? <Sun className="h-4 w-4" aria-hidden="true" />
                : <Moon className="h-4 w-4" aria-hidden="true" />}
              <span className="sr-only">{isAr ? (isDark ? "فاتح" : "داكن") : (isDark ? "Light" : "Dark")}</span>
            </Button>

            <Button asChild variant="outline" size="sm" data-testid="link-settings-header" aria-label={isAr ? "الإعدادات" : "Settings"} title={isAr ? "الإعدادات" : "Settings"} className="gap-1.5 px-2 sm:px-3">
              <Link href="/settings" aria-current={loc.startsWith("/settings") ? "page" : undefined}>
                <Settings className="h-4 w-4" aria-hidden="true" />
                <span className="hidden lg:inline">{isAr ? "الإعدادات" : "Settings"}</span>
              </Link>
            </Button>
            {hasAccountChoice && (
              <Button asChild variant="outline" size="sm" data-testid="link-help-header" aria-label={isAr ? "المساعدة والجولة" : "Help and tour"} title={isAr ? "المساعدة والجولة" : "Help and tour"} className="gap-1.5 px-2 sm:px-3">
                <Link href="/help" aria-current={pathname === "/help" ? "page" : undefined}>
                  <CircleHelp className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden lg:inline">{isAr ? "المساعدة" : "Help"}</span>
                </Link>
              </Button>
            )}
          </div>
          <nav aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"} className={cn("order-3 hidden w-full justify-center gap-1 border-t border-border/60 pt-2 md:flex", hidePrimaryNavigation && "md:hidden")}>
            {NAV.map((n) => {
              const active = n.href === "/" ? loc === "/" : loc.startsWith(n.href);
              const label = isAr ? n.ar : n.en;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  data-testid={`link-nav-${n.key}`}
                  data-tour={n.key === "lesson" ? "nav-learn" : n.key === "quiz" ? "nav-quiz" : n.key === "practice" ? "nav-practice" : undefined}
                  className={cn(
                    "relative px-4 min-h-11 inline-flex items-center text-sm rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span layoutId="navpill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-3xl px-5 pt-6 pb-28 md:pb-16">
        {children}
        <footer className="mt-12 pt-5 border-t border-border/60 text-center text-xs text-muted-foreground leading-relaxed">
          {isAr
            ? "قُلْ أداة مساعدة للتدريب برواية حفص عن عاصم، ولا تُغني عن التلقّي والمشافهة على يد معلم قرآن متقن."
            : "Qul supports guided pronunciation practice (Hafs ‘an ‘Asim) and does not replace learning with a qualified Quran teacher."}
        </footer>
      </main>

      <nav
        aria-label={isAr ? "التنقل السفلي" : "Bottom navigation"}
        className={cn(
          "md:hidden fixed bottom-0 inset-x-0 z-30 bg-card/95 backdrop-blur border-t border-border pb-[env(safe-area-inset-bottom)]",
          hidePrimaryNavigation && "hidden",
        )}
      >
        <div className="grid grid-cols-5">
          {NAV.map((n) => {
            const active = n.href === "/" ? loc === "/" : loc.startsWith(n.href);
            const Icon = n.icon;
            const label = isAr ? n.ar : n.en;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                data-testid={`link-tab-${n.key}`}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 min-h-14 py-2 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} aria-hidden="true" />
                {label}
                {active && <motion.span layoutId="tabdot" className="h-1 w-1 rounded-full bg-accent" />}
              </Link>
            );
          })}
        </div>
      </nav>
      {tourStep !== null && (
        <section role="dialog" aria-modal="false" aria-labelledby="tour-title" data-testid="dialog-guided-tour" className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-lg rounded-xl border border-primary/40 bg-card p-4 shadow-lg md:bottom-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-primary">{isAr ? `الخطوة ${tourStep + 1} من ${TOUR_STEPS.length}` : `Step ${tourStep + 1} of ${TOUR_STEPS.length}`}</p>
              <h2 id="tour-title" className="mt-1 font-display text-lg">
                {isAr
                  ? ["ابدأ بخطوة واحدة", "استكشف موضوعًا", "جرّب التدريب الموجّه", "تحقّق من الفهم", "تابع ما استكشفته"][tourStep]
                  : ["Start with one step", "Explore a topic", "Try Guided Practice", "Check your understanding", "See what you explored"][tourStep]}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {isAr
                  ? ["تابع التعلّم من هنا أو اختر بابًا من المنهج.", "افتح موضوعًا عند الحاجة؛ التفاصيل لا تظهر إلا عندما تختارها.", "اختر مثالًا مناسبًا وتدرّب بهدوء. لا يلزم اجتياز اختبار للمتابعة.", "اختر اختبار موضوع أو باب أو مراجعة متنوعة. النتيجة تخص هذه المحاولة فقط.", "يعرض التقدّم الاستكشاف والمحاولات، ولا يقيس إتقان التلاوة."][tourStep]
                  : ["Resume here or choose a chapter from the curriculum.", "Open a topic when you are ready; details stay tucked away until selected.", "Choose an example and practise at your pace. No quiz is required to continue.", "Choose a topic, chapter, or mixed check. A result belongs to this attempt only.", "Progress shows exploration and attempts, not recitation mastery."][tourStep]}
              </p>
            </div>
            <Button type="button" variant="ghost" size="icon" aria-label={isAr ? "إغلاق الجولة" : "Close tour"} onClick={finishTour} data-testid="button-tour-close"><X className="h-4 w-4" /></Button>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <Button type="button" variant="ghost" onClick={() => moveTour(-1)} disabled={tourStep === 0} data-testid="button-tour-back"><ArrowLeft className="me-2 h-4 w-4 rtl:rotate-180" />{isAr ? "السابق" : "Back"}</Button>
            <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" onClick={finishTour} data-testid="button-tour-skip">{isAr ? "تخطّ" : "Skip"}</Button>
              <Button type="button" onClick={() => moveTour(1)} data-testid="button-tour-next">
                {tourStep === TOUR_STEPS.length - 1 ? (isAr ? "إنهاء" : "Finish") : (isAr ? "التالي" : "Next")}
                {tourStep < TOUR_STEPS.length - 1 && <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />}
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export function PageTitle({
  eyebrow,
  title,
  arabic,
  children,
}: {
  eyebrow: string;
  title: string;
  arabic?: string;
  children?: ReactNode;
}) {
  const { isRtl } = useLang();
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
      <p className={cn("text-xs text-primary font-semibold", !isRtl && "uppercase tracking-[0.2em]")}>{eyebrow}</p>
      <div className="mt-2 flex flex-col items-start gap-1">
        <h1 className="w-full font-display text-2xl leading-tight sm:text-3xl">{title}</h1>
        {arabic && !isRtl && (
          <span dir="rtl" lang="ar" className="font-arabic text-xl leading-relaxed text-primary sm:text-2xl">
            {arabic}
          </span>
        )}
      </div>
      {children && <div className="mt-3 text-muted-foreground leading-relaxed">{children}</div>}
    </motion.div>
  );
}
