import { useState } from 'react';
import { Button } from '../components/ui/button';
import { AudioButton } from '../components/audio-button';
import { ArticulationGuide, type Letter } from '../components/articulation-guide';
import { Guidelines } from './parts';
import {
  ActionIcon,
  ArticulationRegionMap,
  ChapterLearningPath,
  ElongationCountCue,
  type QulActionIconName,
} from './visuals';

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
];

export function ChapterMapPage() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
      <section className="rounded-2xl border bg-card p-6 text-card-foreground">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Hafs ‘an ‘Asim
            </p>
            <h2 className="mt-2 text-xl font-semibold">The nine-chapter journey</h2>
          </div>
          <span className="font-mono text-sm text-muted-foreground">01—09</span>
        </div>
        <ol className="mt-5 divide-y">
          {CHAPTERS.map((chapter, index) => (
            <li key={chapter} className="flex items-center gap-3 py-3">
              <span
                className={
                  'grid h-8 w-8 shrink-0 place-items-center rounded-lg font-mono text-xs ' +
                  (index === 0
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground')
                }
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-sm font-medium">{chapter}</span>
              {index === 0 ? (
                <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide text-primary">
                  Start
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col justify-between gap-6 rounded-2xl border bg-muted/50 p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Same structure in each chapter
          </p>
          <h2 className="mt-2 text-xl font-semibold">
            Learn · practice · check
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Detailed learning, Guided Practice, and the quiz stay organized
            around the same chapter. Optional letter contrasts appear only where
            they support the lesson.
          </p>
        </div>
        <ChapterLearningPath />
      </section>
    </div>
  );
}

export function ContentGuidelinesPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border bg-card p-6 text-card-foreground">
        <h2 className="font-semibold">Keep the curriculum in front</h2>
        <div className="mt-5">
          <Guidelines
            items={[
              {
                kind: 'do',
                text: 'Group detailed learning, Guided Practice, and the quiz under the same Tajweed chapter.',
              },
              {
                kind: 'do',
                text: 'Keep Arabic Quran content right-to-left, whether the interface language is English or Arabic.',
              },
              {
                kind: 'do',
                text: 'Use ق / ك and other letter contrasts as contextual examples inside relevant lessons.',
              },
              {
                kind: 'dont',
                text: 'Make a letter pair the primary product story or brand identity.',
              },
              {
                kind: 'dont',
                text: 'Create an Arabic QUL brand wordmark or apply English letter spacing to Arabic content.',
              },
              {
                kind: 'dont',
                text: 'Imply that one elongation count applies across all rules; keep timing cues lesson-specific.',
              },
            ]}
          />
        </div>
      </section>
      <section className="rounded-2xl border bg-background p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Interface Arabic · RTL
            </p>
            <p className="mt-3 text-2xl leading-relaxed" lang="ar" dir="rtl" style={{ fontFamily: '"IBM Plex Sans Arabic", sans-serif' }}>
              استمع، ثم تدرّب
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Quranic text · RTL
            </p>
            <p className="mt-3 text-2xl leading-relaxed" lang="ar" dir="rtl" style={{ fontFamily: 'Amiri, Georgia, serif' }}>
              وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Al-Muzzammil 73:4</p>
          </div>
        </div>
      </section>
    </div>
  );
}

const ICONS: Array<{ name: QulActionIconName; label: string }> = [
  { name: 'listen', label: 'Listen' },
  { name: 'replay', label: 'Replay' },
  { name: 'record', label: 'Record' },
  { name: 'chapter', label: 'Chapter' },
  { name: 'practice', label: 'Practice' },
  { name: 'quiz', label: 'Quiz' },
  { name: 'progress', label: 'Progress' },
];

export function TeachingAtlasPage() {
  const [letter, setLetter] = useState<Letter>('qaf');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border bg-card p-6 text-card-foreground">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Action icons · candidate
            </p>
            <h2 className="mt-2 text-xl font-semibold">Small tools with clear jobs</h2>
          </div>
          <span className="rounded-full bg-muted px-3 py-1.5 font-mono text-xs text-muted-foreground">
            24 px · 1.7 px stroke
          </span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {ICONS.map((icon) => (
            <div
              key={icon.name}
              className="flex flex-col items-center gap-3 rounded-xl border bg-background p-4"
            >
              <ActionIcon
                name={icon.name}
                className="h-6 w-6 text-primary"
              />
              <span className="text-xs font-medium">{icon.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          The approved board proposes rounded single-weight outlines. Treat these
          as action controls, not as extra brand marks; icon-only actions need
          accessible names.
        </p>
      </section>

      <section className="rounded-2xl border bg-card p-6 text-card-foreground">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Teaching atlas · candidate
          </p>
          <h2 className="mt-2 text-xl font-semibold">Make the rule visible</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            Use original, annotated teaching aids: broad study maps, lesson-specific
            timing cues, and a consistent learn–try–check path. Avoid generic
            waveforms or decorative generated imagery.
          </p>
        </div>
        <div className="mt-6 grid gap-4 xl:grid-cols-2">
          <article className="rounded-xl border bg-background p-4">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  01 / Makharij
                </p>
                <h3 className="mt-1 font-medium">Map the lesson’s focus</h3>
              </div>
              <span className="text-xs text-muted-foreground">Study aid</span>
            </div>
            <ArticulationRegionMap />
            <p className="mt-2 text-xs text-muted-foreground">
              Broad regions to explore — not an anatomical claim or a statement
              about exact letter placement.
            </p>
          </article>
          <article className="rounded-xl border bg-background p-4">
            <div className="mb-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                02 / Al-Mudud
              </p>
              <h3 className="mt-1 font-medium">Timing notation is lesson-specific</h3>
            </div>
            <ElongationCountCue />
          </article>
        </div>
        <article className="mt-4 rounded-xl border bg-background p-4">
          <div className="mb-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              03 / Chapter rhythm
            </p>
            <h3 className="mt-1 font-medium">Learn · try · check</h3>
          </div>
          <ChapterLearningPath />
        </article>
      </section>

      <section className="rounded-2xl border bg-card p-6 text-card-foreground">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Existing source component
            </p>
            <h2 className="mt-2 text-xl font-semibold">ArticulationGuide</h2>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={letter === 'qaf' ? 'default' : 'outline'}
              onClick={() => setLetter('qaf')}
            >
              ق example
            </Button>
            <Button
              type="button"
              size="sm"
              variant={letter === 'kaf' ? 'default' : 'outline'}
              onClick={() => setLetter('kaf')}
            >
              ك example
            </Button>
          </div>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
          This is one optional, letter-specific study from the current app, not
          the curriculum’s main navigation or brand identity.
        </p>
        <div className="mt-4 rounded-xl border bg-background p-3 sm:p-5">
          <ArticulationGuide letter={letter} compact />
        </div>
      </section>
    </div>
  );
}

export function ChapterPatternsPage() {
  const sampleAudio = import.meta.env.BASE_URL + 'audio-preview.wav';

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-2xl border bg-card p-5 text-card-foreground">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Chapter topic row
        </p>
        <div className="mt-4 flex items-center gap-3 rounded-xl border bg-background p-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 font-mono text-xs font-semibold text-primary">
            01
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">Where articulation begins</p>
            <p className="mt-1 text-xs text-muted-foreground">Topic · 4 min · Makharij</p>
          </div>
          <span aria-hidden="true" className="text-lg text-muted-foreground">›</span>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Numbered · quiet divider · clear next step</p>
      </section>

      <section className="rounded-2xl border bg-card p-5 text-card-foreground">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Guided Practice · UI tone sample only
        </p>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          This short generated tone verifies playback controls; it is not Quran
          recitation or a pronunciation model.
        </p>
        <div className="mt-4">
          <AudioButton
            src={sampleAudio}
            label="UI playback test tone"
            testId="chapter-pattern-audio"
            variant="primary"
            playbackRate={1}
            className="w-full"
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Listen → replay → private voice practice</p>
      </section>

      <section className="rounded-2xl border bg-card p-5 text-card-foreground">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Chapter quiz
          </p>
          <span className="font-mono text-xs text-muted-foreground">02 / 05</span>
        </div>
        <h3 className="mt-4 font-semibold">Which region is this lesson asking you to notice?</h3>
        <button
          type="button"
          className="mt-4 flex min-h-12 w-full items-center justify-between rounded-lg border border-primary bg-primary/5 px-4 text-start text-sm"
        >
          <span lang="ar" dir="rtl" style={{ fontFamily: '"IBM Plex Sans Arabic", sans-serif' }}>
            الحَلْق
          </span>
          <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-full border border-primary text-xs text-primary">✓</span>
        </button>
        <button
          type="button"
          className="mt-2 flex min-h-12 w-full items-center justify-between rounded-lg border px-4 text-start text-sm text-muted-foreground"
        >
          Review the example
          <span aria-hidden="true" className="h-5 w-5 rounded-full border" />
        </button>
        <p className="mt-3 text-xs text-muted-foreground">One question · contextual answer · calm review</p>
      </section>

      <section className="rounded-2xl border bg-card p-5 text-card-foreground">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Chapter progress
        </p>
        <div className="mt-4 rounded-xl border bg-background p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="font-semibold">Your curriculum</p>
            <span className="text-xs text-muted-foreground">Chapter 03 of 09</span>
          </div>
          <div
            className="mt-4 h-2 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-label="Curriculum progress"
            aria-valuemin={0}
            aria-valuemax={9}
            aria-valuenow={3}
          >
            <span className="block h-full w-1/3 rounded-full bg-primary" />
          </div>
          <div className="mt-4 flex items-center gap-3 border-t pt-3">
            <span className="font-mono text-xs text-primary">03</span>
            <span className="flex-1 text-sm font-medium">Nun Sakinah &amp; Tanwin</span>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-primary">In progress</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
            <span>Next · Mim Sakinah</span>
            <span aria-hidden="true">04 →</span>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Progress tied to the full curriculum</p>
      </section>
    </div>
  );
}
