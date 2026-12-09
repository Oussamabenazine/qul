import { type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { BookOpen, Home, Mic, LineChart } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home", icon: Home },
  { href: "/lesson", label: "Lesson", icon: BookOpen },
  { href: "/practice", label: "Practice", icon: Mic },
  { href: "/progress", label: "Progress", icon: LineChart },
];

export function Shell({ children }: { children: ReactNode }) {
  const [loc] = useLocation();
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header className="sticky top-0 z-30 backdrop-blur-md bg-background/80 border-b border-border/60">
        <div className="mx-auto max-w-3xl px-5 h-16 flex items-center justify-between">
          <Link href="/" data-testid="link-logo" className="flex items-baseline gap-2">
            <span className="font-arabic text-3xl text-primary leading-none">قُلْ</span>
            <span className="font-display text-lg tracking-tight">Qul</span>
          </Link>
          <nav className="hidden md:flex gap-1">
            {NAV.map((n) => {
              const active = n.href === "/" ? loc === "/" : loc.startsWith(n.href);
              return (
                <Link key={n.href} href={n.href} data-testid={`link-nav-${n.label.toLowerCase()}`}
                  className={cn("relative px-4 py-2 text-sm rounded-full transition-colors", active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
                  {active && <motion.span layoutId="navpill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{n.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="flex-1 mx-auto w-full max-w-3xl px-5 pt-6 pb-28 md:pb-16">{children}</main>
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-card/95 backdrop-blur border-t border-border pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-4">
          {NAV.map((n) => {
            const active = n.href === "/" ? loc === "/" : loc.startsWith(n.href);
            const Icon = n.icon;
            return (
              <Link key={n.href} href={n.href} data-testid={`link-tab-${n.label.toLowerCase()}`}
                className={cn("flex flex-col items-center gap-1 py-3 text-[11px] font-medium transition-colors", active ? "text-primary" : "text-muted-foreground")}>
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} />
                {n.label}
                {active && <motion.span layoutId="tabdot" className="h-1 w-1 rounded-full bg-accent" />}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function PageTitle({ eyebrow, title, arabic, children }: { eyebrow: string; title: string; arabic?: string; children?: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
      <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">{eyebrow}</p>
      <div className="flex items-end justify-between gap-4 mt-2">
        <h1 className="font-display text-3xl md:text-4xl leading-tight">{title}</h1>
        {arabic && <span dir="rtl" lang="ar" className="font-arabic text-4xl text-primary leading-none">{arabic}</span>}
      </div>
      {children && <div className="mt-3 text-muted-foreground leading-relaxed">{children}</div>}
    </motion.div>
  );
}
