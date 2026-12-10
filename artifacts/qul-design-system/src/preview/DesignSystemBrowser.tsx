import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Input } from '../components/ui/input';
import { QulLogo } from '../components/qul-logo';
import { useLang } from '../hooks/use-lang';
import {
  ALL_ENTRIES,
  DESIGN_SYSTEM,
  NAV_GROUPS,
  OVERVIEW_ENTRY,
  type NavGroup,
} from './registry';

function readHashId(): string {
  const id = new URLSearchParams(window.location.hash.slice(1)).get('page');
  if (!id) return OVERVIEW_ENTRY.id;
  return ALL_ENTRIES.some((entry) => entry.id === id)
    ? id
    : OVERVIEW_ENTRY.id;
}

function useSelectedId(): [string, (id: string) => void] {
  const [selected, setSelected] = useState(readHashId);

  useEffect(() => {
    const onHashChange = () => setSelected(readHashId());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const select = (id: string) => {
    setSelected(id);
    window.location.hash = new URLSearchParams({ page: id }).toString();
  };

  return [selected, select];
}

function NavigationItems({
  showOverview,
  groups,
  activeId,
  query,
  select,
}: {
  showOverview: boolean;
  groups: NavGroup[];
  activeId: string;
  query: string;
  select: (id: string) => void;
}) {
  return (
    <nav aria-label="Design system navigation" className="space-y-5 py-2">
      {showOverview ? (
        <button
          type="button"
          onClick={() => select(OVERVIEW_ENTRY.id)}
          aria-current={OVERVIEW_ENTRY.id === activeId}
          className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-muted aria-[current=true]:bg-primary aria-[current=true]:text-primary-foreground"
        >
          {OVERVIEW_ENTRY.name}
        </button>
      ) : null}
      {groups.map((group) => (
        <div key={group.name}>
          <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {group.name}
          </p>
          <div className="mt-2 space-y-1 border-l border-border pl-2">
            {group.entries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => select(entry.id)}
                aria-current={entry.id === activeId}
                className="block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-muted aria-[current=true]:bg-primary aria-[current=true]:text-primary-foreground"
              >
                {entry.name}
              </button>
            ))}
          </div>
        </div>
      ))}
      {!showOverview && groups.length === 0 ? (
        <p className="px-3 py-4 text-sm text-muted-foreground">
          No sections match “{query}”.
        </p>
      ) : null}
    </nav>
  );
}

function AppearanceControls() {
  const [dark, setDark] = useState(() =>
    typeof window !== 'undefined' && window.localStorage.getItem('qul_theme') === 'dark',
  );
  const { lang, toggleLang } = useLang();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    window.localStorage.setItem('qul_theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        aria-pressed={dark}
        onClick={() => setDark((current) => !current)}
        className="rounded-lg border bg-background px-3 py-2 text-xs font-medium transition-colors hover:bg-muted"
      >
        {dark ? 'Dark palette' : 'Light palette'}
      </button>
      <button
        type="button"
        onClick={toggleLang}
        className="rounded-lg border bg-background px-3 py-2 text-xs font-medium transition-colors hover:bg-muted"
        aria-label={lang === 'en' ? 'Switch preview examples to Arabic' : 'Switch preview examples to English'}
      >
        {lang === 'en' ? 'العربية' : 'English'}
      </button>
    </div>
  );
}

export function DesignSystemBrowser() {
  const [selectedId, select] = useSelectedId();
  const [query, setQuery] = useState('');
  const mobileNav = useRef<HTMLDetailsElement>(null);
  const mobileNavSummary = useRef<HTMLElement>(null);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredGroups = useMemo(
    () =>
      NAV_GROUPS.map((group) => ({
        ...group,
        entries: group.name.toLowerCase().includes(normalizedQuery)
          ? group.entries
          : group.entries.filter((entry) =>
              (entry.name + ' ' + entry.description)
                .toLowerCase()
                .includes(normalizedQuery),
            ),
      })).filter((group) => group.entries.length > 0),
    [normalizedQuery],
  );

  const active =
    ALL_ENTRIES.find((entry) => entry.id === selectedId) ?? OVERVIEW_ENTRY;
  const activeGroup = NAV_GROUPS.find((group) =>
    group.entries.some((entry) => entry.id === active.id),
  );
  const ActivePage = active.Page;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [active.id]);

  const showOverview = (OVERVIEW_ENTRY.name + ' ' + OVERVIEW_ENTRY.description)
    .toLowerCase()
    .includes(normalizedQuery);
  const selectPage = (id: string) => {
    select(id);
    if (mobileNav.current?.open) {
      mobileNav.current.removeAttribute('open');
      mobileNavSummary.current?.focus();
    }
  };

  return (
    <div dir="ltr" className="min-h-screen bg-background text-foreground md:grid md:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="border-b bg-muted/20 md:sticky md:top-0 md:flex md:h-screen md:flex-col md:border-b-0 md:border-r">
        <div className="border-b px-5 py-5">
          <QulLogo size="small" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Design system</p>
          <p className="mt-1 text-xs text-muted-foreground">Browse QUL’s visual language</p>
        </div>
        <div className="p-4 pb-2">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search design system"
            placeholder="Search the system…"
          />
        </div>
        <div className="hidden min-h-0 flex-1 overflow-y-auto px-4 pb-4 md:block">
          <NavigationItems
            showOverview={showOverview}
            groups={filteredGroups}
            activeId={active.id}
            query={query}
            select={selectPage}
          />
        </div>
        <details ref={mobileNav} className="border-t px-4 py-3 md:hidden">
          <summary ref={mobileNavSummary} className="cursor-pointer text-sm font-medium">
            Browse sections: <span className="text-muted-foreground">{active.name}</span>
          </summary>
          <div className="mt-3 max-h-64 overflow-y-auto pb-2">
            <NavigationItems
              showOverview={showOverview}
              groups={filteredGroups}
              activeId={active.id}
              query={query}
              select={selectPage}
            />
          </div>
        </details>
        <div className="hidden border-t p-4 md:block">
          <AppearanceControls />
        </div>
      </aside>

      <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-5 flex justify-end md:hidden">
            <AppearanceControls />
          </div>
          <header className="flex flex-wrap items-end justify-between gap-5 border-b pb-7">
            <div>
              {active.id === OVERVIEW_ENTRY.id ? (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">QUL / Tajweed field guide</p>
                  <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{DESIGN_SYSTEM.title}</h1>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{DESIGN_SYSTEM.description}</p>
                </>
              ) : (
                <>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{activeGroup?.name}</p>
                  <h1 className="mt-2 text-2xl font-semibold tracking-tight">{active.name}</h1>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{active.description}</p>
                </>
              )}
            </div>
          </header>

          <div className="pt-7">
            <Suspense
              fallback={
                <div role="status" className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">
                  Loading preview…
                </div>
              }
            >
              <ActivePage />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
