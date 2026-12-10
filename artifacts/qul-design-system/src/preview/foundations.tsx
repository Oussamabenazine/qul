import tokens from '../generated/tokens';
import { QulLogo, QulMark } from '../components/qul-logo';

const CHAPTERS = [
  'Makharij · Articulation',
  'Sifat · Letter qualities',
  'Nun Sakinah & Tanwin',
  'Mim Sakinah',
  'Ghunnah',
  'Al-Mudud · Elongation',
  'Tafkhim & Tarqiq',
  'Al-Qalqalah',
  'Al-Waqf & Ibtida’',
] as const;

export function OverviewPage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-2xl border bg-card p-6 text-card-foreground sm:grid-cols-[1.1fr_0.9fr] sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">QUL / TAJWEED FIELD GUIDE</p>
          <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Learn the rule. Hear it. Practice it.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
            A reusable visual system for the full nine-chapter Tajweed journey. The curriculum, not a letter pair, organizes the learning experience.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium">
            <span className="rounded-full bg-primary/10 px-3 py-1.5 text-primary">Identity confirmed</span>
            <span className="rounded-full bg-secondary px-3 py-1.5 text-secondary-foreground">Visual direction approved</span>
            <span className="rounded-full bg-accent/20 px-3 py-1.5 text-foreground">58 source families catalogued</span>
          </div>
        </div>
        <div className="flex min-h-56 items-center justify-center rounded-xl border bg-background p-6">
          <QulLogo size="master" />
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        {[
          { number: '01', title: 'Learn', detail: 'Explore each chapter in detail.' },
          { number: '02', title: 'Guided Practice', detail: 'Listen, replay, and practice the chapter rule.' },
          { number: '03', title: 'Chapter quiz', detail: 'Check understanding in the same chapter.' },
        ].map((step) => (
          <article key={step.number} className="rounded-xl border bg-card p-5 text-card-foreground">
            <span className="text-xs font-semibold text-primary">{step.number}</span>
            <h3 className="mt-3 font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-5 text-muted-foreground">{step.detail}</p>
          </article>
        ))}
      </section>

      <section className="rounded-xl border bg-muted/50 p-5">
        <div className="flex items-center gap-3">
          <QulMark size="micro" />
          <div>
            <h3 className="font-semibold">The full source-backed component library</h3>
            <p className="mt-1 text-sm text-muted-foreground">Five pilot families plus 53 additional families grouped into dependency-ordered stories.</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          The pilot gate has passed. Browse Component library to review the remaining source families in chunks 02–12; product screens remain out of scope.
        </p>
      </section>
    </div>
  );
}

export function BrandPage() {
  const sizes = [
    { size: 'master' as const, label: '54 px / master' },
    { size: 'medium' as const, label: '40 px / compact navigation' },
    { size: 'small' as const, label: '32 px / dense interface' },
    { size: 'micro' as const, label: '24 px / smallest check' },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border bg-card p-6 text-card-foreground sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Confirmed identity foundation</span>
          <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">English horizontal master</span>
        </div>
        <div className="mt-8 flex min-h-56 items-center justify-center rounded-xl border bg-background p-6">
          <QulLogo size="master" />
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">The mark</p>
            <p className="mt-2 text-sm leading-6">Solid green badge, centered white Q, two yellow dots, no outer stroke.</p>
          </div>
          <div className="rounded-lg bg-muted p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">The lockup</p>
            <p className="mt-2 text-sm leading-6">Use the English-only horizontal QUL arrangement. Do not make an Arabic brand wordmark.</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border bg-card p-6 text-card-foreground">
        <div>
          <h2 className="font-semibold">Size checks</h2>
          <p className="mt-1 text-sm text-muted-foreground">One arrangement, scaled down from the accepted source study.</p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {sizes.map((entry) => (
            <div key={entry.size} className="flex min-h-28 flex-col items-center justify-center gap-4 rounded-lg border bg-background p-4">
              <QulLogo size={entry.size} />
              <span className="text-center text-xs text-muted-foreground">{entry.label}</span>
            </div>
          ))}
        </div>
      </section>

      <p className="text-sm leading-6 text-muted-foreground">
        The workspace source contains the logo as a React/CSS study, not as a standalone SVG or PNG. This component preserves its measured geometry and optical spacing; it is not presented as an official exported artwork file.
      </p>
    </div>
  );
}

type Mode = 'light' | 'dark';
type Role = keyof typeof tokens.color.light;

const CORE_COLORS: Array<{ role: Role; label: string }> = [
  { role: 'primary', label: 'Learning green' },
  { role: 'secondary', label: 'Quiet green tint' },
  { role: 'accent', label: 'Focus amber' },
];

const SUPPORTING_COLORS: Array<{ role: Role; label: string }> = [
  { role: 'background', label: 'Base surface' },
  { role: 'foreground', label: 'Deep ink' },
  { role: 'card', label: 'Card surface' },
  { role: 'cardForeground', label: 'Card text' },
  { role: 'popover', label: 'Popover surface' },
  { role: 'popoverForeground', label: 'Popover text' },
  { role: 'primaryForeground', label: 'Primary text' },
  { role: 'secondaryForeground', label: 'Secondary text' },
  { role: 'accentForeground', label: 'Accent text' },
  { role: 'destructiveForeground', label: 'Feedback text' },
  { role: 'muted', label: 'Muted surface' },
  { role: 'mutedForeground', label: 'Muted text' },
  { role: 'destructive', label: 'Warm feedback' },
  { role: 'border', label: 'Border' },
  { role: 'input', label: 'Input outline' },
  { role: 'ring', label: 'Focus ring' },
  { role: 'chart1', label: 'Chart 1' },
  { role: 'chart2', label: 'Chart 2' },
  { role: 'chart3', label: 'Chart 3' },
  { role: 'chart4', label: 'Chart 4' },
  { role: 'chart5', label: 'Chart 5' },
  { role: 'sidebar', label: 'Sidebar surface' },
  { role: 'sidebarForeground', label: 'Sidebar text' },
  { role: 'sidebarBorder', label: 'Sidebar border' },
  { role: 'sidebarPrimary', label: 'Sidebar primary' },
  { role: 'sidebarPrimaryForeground', label: 'Sidebar primary text' },
  { role: 'sidebarAccent', label: 'Sidebar accent' },
  { role: 'sidebarAccentForeground', label: 'Sidebar accent text' },
  { role: 'sidebarRing', label: 'Sidebar focus ring' },
];

function Swatch({ role, label, mode }: { role: Role; label: string; mode: Mode }) {
  const value = tokens.color[mode][role];
  return (
    <div className="min-w-0 space-y-2">
      <div className="h-12 rounded-lg border" style={{ backgroundColor: value }} />
      <p className="truncate text-xs font-medium">{label}</p>
      <p className="font-mono text-[11px] text-muted-foreground">{value}</p>
    </div>
  );
}

function PalettePanel({ mode }: { mode: Mode }) {
  const surface = tokens.color[mode].background;
  const foreground = tokens.color[mode].foreground;
  return (
    <section className={'space-y-6 rounded-2xl border p-5 sm:p-6' + (mode === 'dark' ? ' dark' : '')} style={{ backgroundColor: surface, color: foreground }}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold">{mode === 'light' ? 'Light palette' : 'Dark palette'}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{mode === 'light' ? 'Approved direction; role assignments are still reviewable.' : 'Derived palette; the current app has no distinct dark values.'}</p>
        </div>
        <span className="rounded-full border px-2.5 py-1 font-mono text-[11px]">{mode}</span>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {CORE_COLORS.map((color) => <Swatch key={color.role} {...color} mode={mode} />)}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
        {SUPPORTING_COLORS.map((color) => <Swatch key={color.role} {...color} mode={mode} />)}
      </div>
    </section>
  );
}

export function ColorsPage() {
  return (
    <div className="space-y-6">
      <PalettePanel mode="light" />
      <PalettePanel mode="dark" />
      <p className="text-sm leading-6 text-muted-foreground">
        Core text and action pairs were checked against WCAG AA contrast. Accent and green brand details in the mark are decorative, not substitutes for text labels.
      </p>
    </div>
  );
}

export function FontsPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border bg-card p-6 text-card-foreground sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">English brand and interface</h2>
          <span className="font-mono text-xs text-muted-foreground">Space Grotesk · candidate</span>
        </div>
        <p className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl" style={{ fontFamily: tokens.fontFamily.sans.join(', ') }}>
          Listen. Learn the rule.
        </p>
        <p className="mt-3 text-sm text-muted-foreground" style={{ fontFamily: tokens.fontFamily.sans.join(', ') }}>
          Aa Bb Cc · Learn / Practice / Review · Chapter 01 of 09
        </p>
      </section>

      <section className="rounded-2xl border bg-card p-6 text-card-foreground sm:p-8" lang="ar" dir="rtl">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">واجهة عربية · من اليمين إلى اليسار</h2>
          <span className="font-mono text-xs text-muted-foreground" dir="ltr">IBM Plex Sans Arabic · candidate</span>
        </div>
        <p className="mt-5 text-3xl font-semibold leading-relaxed font-arabic" style={{ fontFamily: tokens.fontFamily.arabic.join(', ') }}>
          استمع، ثم تدرّب
        </p>
        <p className="mt-2 text-sm text-muted-foreground font-arabic" style={{ fontFamily: tokens.fontFamily.arabic.join(', ') }}>
          تعلّم القاعدة، ثم جرّبها داخل الفصل
        </p>
      </section>

      <section className="rounded-2xl border bg-card p-6 text-card-foreground sm:p-8" lang="ar" dir="rtl">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">Quranic display · RTL</h2>
          <span className="font-mono text-xs text-muted-foreground" dir="ltr">Amiri · candidate</span>
        </div>
        <p className="mt-5 text-4xl leading-[1.8] font-quran" style={{ fontFamily: tokens.fontFamily.quran.join(', ') }}>
          وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
        </p>
        <p className="mt-2 text-xs text-muted-foreground" dir="ltr">Al-Muzzammil 73:4 · specimen retained from the approved visual board</p>
      </section>

      <p className="text-sm leading-6 text-muted-foreground">
        These font roles are candidates from the approved visual direction. Arabic interface labels and Quranic text use separate specimens; never apply the English wordmark treatment to Arabic text.
      </p>
    </div>
  );
}

export function LayoutPage() {
  const spacing = ['1', '2', '3', '4', '6', '8'];
  const radii = [
    { label: 'Small', value: 'calc(var(--radius) - 4px)' },
    { label: 'Medium', value: 'calc(var(--radius) - 2px)' },
    { label: 'Base', value: 'var(--radius)' },
    { label: 'Large', value: 'calc(var(--radius) + 4px)' },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-2xl border bg-card p-6 text-card-foreground">
        <h2 className="font-semibold">Spacing rhythm</h2>
        <p className="mt-1 text-sm text-muted-foreground">Base step: {tokens.spacing} · Tailwind spacing units multiply the base.</p>
        <div className="mt-6 space-y-4">
          {spacing.map((step) => (
            <div key={step} className="flex items-center gap-4">
              <span className="w-10 font-mono text-xs text-muted-foreground">×{step}</span>
              <div className="h-3 rounded-full bg-primary" style={{ width: 'calc(var(--spacing) * ' + step + ')' }} />
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-2xl border bg-card p-6 text-card-foreground">
        <h2 className="font-semibold">Corner rhythm</h2>
        <p className="mt-1 text-sm text-muted-foreground">Base radius: {tokens.radius}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {radii.map((radius) => (
            <div key={radius.label} className="flex h-24 items-end border bg-muted p-3" style={{ borderRadius: radius.value }}>
              <span className="text-xs font-medium">{radius.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
