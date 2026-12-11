import { type ReactNode, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, Home, Mic, LineChart, Languages, ClipboardCheck, Moon, Sun, Settings, CircleHelp } from "lucide-react";
import { motion } from "framer-motion";
import { QulLogo } from "@workspace/qul-design-system/components/qul-logo";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { hasCompletedOnboarding } from "@/hooks/use-onboarding";
import { useSessionId } from "@/hooks/use-session";
import { rememberLearningPath } from "@/lib/learning-progress";

const NAV = [
  { href: "/", key: "home", en: "Home", ar: "الرئيسية", icon: Home },
  { href: "/lesson", key: "lesson", en: "Lesson", ar: "الدرس", icon: BookOpen },
  { href: "/practice", key: "practice", en: "Practice", ar: "التدريب", icon: Mic },
  { href: "/quiz", key: "quiz", en: "Quiz", ar: "الاختبار", icon: ClipboardCheck },
  { href: "/progress", key: "progress", en: "Progress", ar: "التقدّم", icon: LineChart },
];

export function Shell({ children }: { children: ReactNode }) {
  const [loc] = useLocation();
  const sessionId = useSessionId();
  const { lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const isAr = lang === "ar";
  const isDark = theme === "dark";
  const pathname = loc.split("?")[0];
  const preAccountFlow = ["/onboarding", "/assessment", "/identity"].includes(pathname);
  const hasAccountChoice = hasCompletedOnboarding();
  const hidePrimaryNavigation = preAccountFlow || !hasAccountChoice;

  useEffect(() => {
    rememberLearningPath(sessionId, loc);
  }, [loc, sessionId]);

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className={cn("min-h-[100dvh] flex flex-col", isAr && "font-sans")}>
      <header className="sticky top-0 z-30 backdrop-blur-md bg-background/85 border-b border-border/60">
        <div className="mx-auto max-w-3xl px-5 h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            data-testid="link-logo"
            aria-label="QUL"
            className="flex items-baseline gap-2 shrink-0 min-h-11 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <QulLogo size="small" />
          </Link>

          <div className="flex items-center gap-2">
            <nav aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"} className={cn("hidden md:flex gap-1", hidePrimaryNavigation && "md:hidden")}>
              {NAV.map((n) => {
                const active = n.href === "/" ? loc === "/" : loc.startsWith(n.href);
                const label = isAr ? n.ar : n.en;
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    data-testid={`link-nav-${n.key}`}
                    className={cn(
                      "relative px-4 min-h-11 inline-flex items-center text-sm rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="navpill"
                        className="absolute inset-0 rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Bilingual Language Switcher: العربية (RTL) / EN (LTR) */}
            <div
              role="group"
              aria-label={isAr ? "تبديل اللغة" : "Switch language"}
              className="inline-flex items-center rounded-full bg-muted p-0.5 border border-border/70"
            >
              <button
                type="button"
                onClick={() => setLang("ar")}
                data-testid="button-lang-ar"
                aria-pressed={isAr}
                className={cn(
                  "px-3 min-h-11 sm:min-h-9 rounded-full text-xs font-semibold transition inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                  isAr ? "bg-primary text-primary-foreground shadow-xs" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Languages className="h-3 w-3 opacity-80" aria-hidden="true" />
                <span className="font-arabic text-sm leading-none">العربية</span>
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                data-testid="button-lang-en"
                aria-pressed={!isAr}
                className={cn(
                  "px-3 min-h-11 sm:min-h-9 rounded-full text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                  !isAr ? "bg-primary text-primary-foreground shadow-xs" : "text-muted-foreground hover:text-foreground",
                )}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              aria-label={isAr
                ? (isDark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن")
                : (isDark ? "Switch to light mode" : "Switch to dark mode")}
              aria-pressed={isDark}
              title={isAr ? (isDark ? "الوضع الفاتح" : "الوضع الداكن") : (isDark ? "Light mode" : "Dark mode")}
              className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-muted px-3 min-h-11 sm:min-h-9 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
            >
              {isDark
                ? <Sun className="h-4 w-4" aria-hidden="true" />
                : <Moon className="h-4 w-4" aria-hidden="true" />}
              <span>{isAr ? (isDark ? "فاتح" : "داكن") : (isDark ? "Light" : "Dark")}</span>
            </button>

            <Button asChild variant="outline" size="sm" data-testid="link-settings-header" aria-label={isAr ? "الإعدادات" : "Settings"} className="gap-1.5 px-2 sm:px-3">
              <Link href="/settings" aria-current={loc.startsWith("/settings") ? "page" : undefined}>
                <Settings className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{isAr ? "الإعدادات" : "Settings"}</span>
              </Link>
            </Button>
            {hasAccountChoice && (
              <Button asChild variant="outline" size="sm" data-testid="link-help-header" aria-label={isAr ? "المساعدة والجولة" : "Help and tour"} className="gap-1.5 px-2 sm:px-3">
                <Link href="/help" aria-current={pathname === "/help" ? "page" : undefined}>
                  <CircleHelp className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{isAr ? "المساعدة" : "Help"}</span>
                </Link>
              </Button>
            )}
          </div>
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
      <div className="flex items-end justify-between gap-4 mt-2">
        <h1 className="font-display text-3xl md:text-4xl leading-tight">{title}</h1>
        {arabic && !isRtl && (
          <span dir="rtl" lang="ar" className="font-arabic text-4xl text-primary leading-none">
            {arabic}
          </span>
        )}
      </div>
      {children && <div className="mt-3 text-muted-foreground leading-relaxed">{children}</div>}
    </motion.div>
  );
}
