import { useState } from 'react';
import { ArticulationGuide, type Letter } from '../../components/articulation-guide';
import { Button } from '../../components/ui/button';
import { useLang } from '../../hooks/use-lang';

export function ArticulationGuideDemo() {
  const [letter, setLetter] = useState<Letter>('qaf');
  const { lang } = useLang();

  return (
    <div className="space-y-5 rounded-2xl border bg-card p-5 text-card-foreground sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Optional lesson example
          </p>
          <h2 className="mt-2 font-semibold">ArticulationGuide</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            A source component for comparing two articulation points. It is one
            contextual teaching example, not the curriculum’s primary structure.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            size="sm"
            variant={letter === 'qaf' ? 'default' : 'outline'}
            aria-pressed={letter === 'qaf'}
            onClick={() => setLetter('qaf')}
          >
            ق example
          </Button>
          <Button
            type="button"
            size="sm"
            variant={letter === 'kaf' ? 'default' : 'outline'}
            aria-pressed={letter === 'kaf'}
            onClick={() => setLetter('kaf')}
          >
            ك example
          </Button>
        </div>
      </div>
      <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="rounded-xl border bg-background p-3 sm:p-5">
        <ArticulationGuide letter={letter} />
      </div>
      <p className="text-xs leading-5 text-muted-foreground">
        The original SVG shapes, labels, transitions, compact mode, and
        aria-labels are kept. Anatomy-specific colors stay local to this
        illustration rather than becoming general brand tokens.
      </p>
    </div>
  );
}
