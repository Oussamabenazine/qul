import { lazy, Suspense, useState } from 'react';
import { Recorder } from '../../components/recorder';
import type { Letter } from '../../components/articulation-guide';
import { Button } from '../../components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';

const Articulation3D = lazy(() =>
  import('../../components/articulation-3d').then(({ Articulation3D }) => ({
    default: Articulation3D,
  })),
);

function DemoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl border bg-card p-5 text-card-foreground sm:p-6">
      <h2 className="mb-4 text-sm font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function Chunk04Demo() {
  const [show3d, setShow3d] = useState(false);
  const [letter, setLetter] = useState<Letter>('qaf');
  const [recorded, setRecorded] = useState(false);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Articulation3D · optional source component">
        <div className="space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">
            Load the original WebGL specimen only when requested. It is an
            optional lesson aid, not the curriculum structure.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant={letter === 'qaf' ? 'default' : 'outline'} onClick={() => setLetter('qaf')}>ق example</Button>
            <Button size="sm" variant={letter === 'kaf' ? 'default' : 'outline'} onClick={() => setLetter('kaf')}>ك example</Button>
            <Button size="sm" variant="outline" onClick={() => setShow3d((value) => !value)}>{show3d ? 'Hide 3D' : 'Load 3D'}</Button>
          </div>
          {show3d ? (
            <div className="min-h-64 rounded-xl border bg-background p-3">
              <Suspense fallback={<p className="grid min-h-56 place-items-center text-sm text-muted-foreground">Loading 3D illustration…</p>}>
                <Articulation3D letter={letter} />
              </Suspense>
            </div>
          ) : (
            <div className="grid min-h-40 place-items-center rounded-xl border border-dashed bg-background px-4 text-center text-sm text-muted-foreground">
              3D preview stays unloaded until selected.
            </div>
          )}
        </div>
      </DemoSection>
      <DemoSection title="Recorder · permission on intent">
        <div className="space-y-3">
          <p className="text-sm leading-6 text-muted-foreground">
            The microphone is requested only after the learner starts recording.
            The story does not auto-request permission.
          </p>
          <Recorder resetKey="design-system-recorder" onRecorded={setRecorded} />
          <p className="text-xs text-muted-foreground" role="status">
            {recorded ? 'A local recording is ready to review.' : 'No recording is stored by this design-system preview.'}
          </p>
        </div>
      </DemoSection>
      <DemoSection title="Alert · contextual feedback">
        <Alert>
          <AlertTitle>Good progress</AlertTitle>
          <AlertDescription>Keep practice feedback specific to the current chapter.</AlertDescription>
        </Alert>
      </DemoSection>
      <DemoSection title="Badge · compact status">
        <div className="flex flex-wrap gap-2">
          <Badge>In progress</Badge>
          <Badge variant="secondary">3 topics</Badge>
          <Badge variant="outline">Chapter 01</Badge>
          <Badge variant="destructive">Needs review</Badge>
        </div>
      </DemoSection>
      <DemoSection title="Progress · labeled completion">
        <div className="max-w-md space-y-2">
          <div className="flex justify-between text-sm">
            <span>Chapter 01 topics</span>
            <span className="text-muted-foreground">2 of 3</span>
          </div>
          <Progress value={67} aria-label="Two of three topics complete" />
        </div>
      </DemoSection>
    </div>
  );
}
