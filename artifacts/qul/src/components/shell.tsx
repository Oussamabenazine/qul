import { type ReactNode, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, Home, Mic, LineChart, Languages, ClipboardCheck, Moon, Sun, Settings, CircleHelp, ArrowLeft, ArrowRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { QulLogo } from "@workspace/qul-design-system/components/qul-logo";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@workspace/qul-design-system/components/ui/tooltip";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { formatLocalizedNumber, useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { hasCompletedOnboarding, useOnboarding } from "@/hooks/use-onboarding";
import { useSessionId } from "@/hooks/use-session";
import { rememberLearningPath } from "@/lib/learning-progress";
import { rememberSettingsReturnPath } from "@/lib/settings-navigation";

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
  const mainRef = useRef<HTMLElement | null>(null);
  const previousPathname = useRef(pathname);
  const focusMainAfterNavigation = useRef(false);
  const resetNavigationIntentTimer = useRef<number | null>(null);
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
      target?.scrollIntoView({
        behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center",
      });
      target?.classList.add("ring-4", "ring-primary", "ring-offset-2", "relative", "z-40");
    });
    return () => {
      window.cancelAnimationFrame(frame);
      if (targetId) document.getElementById(targetId)?.classList.remove("ring-4", "ring-primary", "ring-offset-2", "relative", "z-40");
    };
  }, [loc, tourStep]);

  useEffect(() => {
    const markNavigationIntent = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest("a, button, [role='link'], [role='button']")) return;
      focusMainAfterNavigation.current = true;
      if (resetNavigationIntentTimer.current !== null) {
        window.clearTimeout(resetNavigationIntentTimer.current);
      }
      resetNavigationIntentTimer.current = window.setTimeout(() => {
        focusMainAfterNavigation.current = false;
        resetNavigationIntentTimer.current = null;
      }, 1500);
    };
    document.addEventListener("click", markNavigationIntent, true);
    return () => {
      document.removeEventListener("click", markNavigationIntent, true);
      if (resetNavigationIntentTimer.current !== null) {
        window.clearTimeout(resetNavigationIntentTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    if (!focusMainAfterNavigation.current) return;
    focusMainAfterNavigation.current = false;
    if (resetNavigationIntentTimer.current !== null) {
      window.clearTimeout(resetNavigationIntentTimer.current);
      resetNavigationIntentTimer.current = null;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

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
      <a
        href="#main-content"
        data-testid="link-skip-to-main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:shadow-lg focus:ring-2 focus:ring-ring"
      >
        {isAr ? "تجاوز إلى المحتوى الرئيسي" : "Skip to main content"}
      </a>
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-5xl items-center gap-2 px-3 py-2 sm:gap-4 sm:px-5">
          <Link
            href="/"
            data-testid="link-logo"
            aria-label="QUL"
            className="flex items-baseline gap-2 shrink-0 min-h-11 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <QulLogo size="small" />
          </Link>

          <nav
            aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"}
            className={cn("hidden min-w-0 flex-1 items-center justify-center gap-0.5 md:flex", hidePrimaryNavigation && "md:hidden")}
          >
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
                    "relative inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-3",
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

          <div role="group" aria-label={isAr ? "أدوات التطبيق" : "App controls"} className="ml-auto inline-flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-card p-0.5">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  onClick={() => setLang(isAr ? "en" : "ar")}
                  data-testid="button-language-toggle"
                  aria-label={isAr ? "التبديل إلى الإنجليزية" : "Switch language to Arabic"}
                  variant="ghost"
                  size="icon"
                  className="min-h-11 min-w-11 rounded-full"
                >
                  <Languages aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>{isAr ? "التبديل إلى الإنجليزية" : "Switch to Arabic"}</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  onClick={toggleTheme}
                  data-testid="button-theme-toggle"
                  aria-label={isAr
                    ? (isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن")
                    : (isDark ? "Switch to light mode" : "Switch to dark mode")}
                  aria-pressed={isDark}
                  variant="ghost"
                  size="icon"
                  className="min-h-11 min-w-11 rounded-full"
                >
                  {isDark
                    ? <Sun aria-hidden="true" />
                    : <Moon aria-hidden="true" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {isAr ? (isDark ? "الوضع الفاتح" : "الوضع الداكن") : (isDark ? "Light mode" : "Dark mode")}
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button asChild variant="ghost" size="icon" data-testid="link-settings-header" aria-label={isAr ? "الإعدادات" : "Settings"} className="min-h-11 min-w-11 rounded-full">
                  <Link
                    href="/settings"
                    aria-current={loc.startsWith("/settings") ? "page" : undefined}
                    onClick={() => rememberSettingsReturnPath(loc)}
                  >
                    <Settings aria-hidden="true" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>{isAr ? "الإعدادات" : "Settings"}</TooltipContent>
            </Tooltip>
            {hasAccountChoice && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button asChild variant="ghost" size="icon" data-testid="link-help-header" aria-label={isAr ? "المساعدة والجولة" : "Help and tour"} className="min-h-11 min-w-11 rounded-full">
                    <Link href="/help" aria-current={pathname === "/help" ? "page" : undefined}>
                      <CircleHelp aria-hidden="true" />
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{isAr ? "المساعدة والجولة" : "Help and tour"}</TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
      </header>

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        data-testid="main-content"
        className="mx-auto w-full max-w-5xl flex-1 px-5 pb-28 pt-8 focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:pb-16"
      >
        {children}
        <footer className="mx-auto mt-12 max-w-2xl border-t border-border/60 pt-5 text-center text-xs leading-relaxed text-muted-foreground">
          {isAr
            ? "قُلْ أداة مساعدة للتدريب برواية حفص عن عاصم، ولا تُغني عن التلقّي والمشافهة على يد معلم قرآن متقن."
            : "Qul supports guided pronunciation practice (Hafs ‘an ‘Asim) and does not replace learning with a qualified Quran teacher."}
        </footer>
      </main>

      <nav
        aria-label={isAr ? "التنقل السفلي" : "Bottom navigation"}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden",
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
        <section role="dialog" aria-modal="false" aria-labelledby="tour-title" aria-describedby="tour-description" data-testid="dialog-guided-tour" className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-lg rounded-xl border border-primary/40 bg-card p-4 shadow-lg md:bottom-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-primary">{isAr ? `الخطوة ${formatLocalizedNumber(tourStep + 1, "ar")} من ${formatLocalizedNumber(TOUR_STEPS.length, "ar")}` : `Step ${tourStep + 1} of ${TOUR_STEPS.length}`}</p>
              <h2 id="tour-title" aria-live="polite" className="mt-1 font-display text-lg">
                {isAr
                  ? ["ابدأ بخطوة واحدة", "استكشف موضوعًا", "جرّب التدريب الموجّه", "تحقّق من الفهم", "تابع ما استكشفته"][tourStep]
                  : ["Start with one step", "Explore a topic", "Try Guided Practice", "Check your understanding", "See what you explored"][tourStep]}
              </h2>
              <p id="tour-description" className="mt-1 text-sm leading-relaxed text-muted-foreground">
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
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mb-8">
      <p className={cn("text-xs font-semibold text-primary", !isRtl && "uppercase tracking-widest")}>{eyebrow}</p>
      <div className="mt-2 flex flex-col items-start gap-1">
        <h1 className={cn("w-full text-3xl leading-tight sm:text-4xl", isRtl ? "font-arabic" : "font-display")}>{title}</h1>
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
