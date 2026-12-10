import { ArrowRight, Check, Loader2, Play } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Row } from '../parts';

export function ButtonDemo() {
  return (
    <div className="space-y-6 rounded-2xl border bg-card p-6 text-card-foreground">
      <Row label="Variants">
        <Button>Continue lesson</Button>
        <Button variant="secondary">Save progress</Button>
        <Button variant="outline">Review example</Button>
        <Button variant="ghost">Skip for now</Button>
        <Button variant="link">View chapter</Button>
        <Button variant="destructive">Reset practice</Button>
      </Row>
      <Row label="Sizes">
        <Button size="sm">Compact</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Start Guided Practice</Button>
        <Button size="icon" aria-label="Play example">
          <Play />
        </Button>
      </Row>
      <Row label="Curriculum actions">
        <Button>
          <Check /> Mark topic complete
        </Button>
        <Button variant="secondary">
          Next chapter <ArrowRight />
        </Button>
        <Button asChild variant="outline">
          <a href="#page=chapter-map">Browse nine chapters</a>
        </Button>
      </Row>
      <Row label="States">
        <Button disabled>Disabled</Button>
        <Button disabled>
          <Loader2 className="motion-safe:animate-spin" /> Loading
        </Button>
      </Row>
      <p className="text-xs leading-5 text-muted-foreground">
        The component keeps the source variants, sizes, focus ring, disabled
        behavior, and minimum mobile touch height.
      </p>
    </div>
  );
}
