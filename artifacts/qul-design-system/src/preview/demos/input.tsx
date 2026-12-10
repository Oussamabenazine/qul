import { Input } from '../../components/ui/input';
import { Stack } from '../parts';

export function InputDemo() {
  return (
    <div className="max-w-xl space-y-6 rounded-2xl border bg-card p-6 text-card-foreground">
      <Stack label="Types">
        <label className="grid gap-2 text-sm font-medium">
          Learner name
          <Input placeholder="Enter a name" autoComplete="name" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email for progress updates
          <Input type="email" placeholder="name@example.com" autoComplete="email" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Reference audio file
          <Input type="file" accept="audio/*" />
        </label>
      </Stack>
      <Stack label="States">
        <Input aria-label="Read-only chapter" defaultValue="Chapter 01 · Makharij" readOnly />
        <Input aria-label="Disabled field" placeholder="Disabled" disabled />
        <div className="grid gap-2">
          <Input
            aria-label="Invalid field"
            placeholder="Invalid value"
            aria-invalid="true"
            className="border-destructive focus-visible:ring-destructive"
          />
          <p className="text-xs text-destructive">Review this value before continuing.</p>
        </div>
      </Stack>
      <p className="text-xs leading-5 text-muted-foreground">
        The source input forwards native input attributes and refs, and keeps
        focus, invalid, read-only, and disabled states available.
      </p>
    </div>
  );
}
