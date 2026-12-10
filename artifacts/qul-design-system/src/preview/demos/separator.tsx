import { Separator } from '../../components/ui/separator';

export function SeparatorDemo() {
  return (
    <div className="max-w-xl rounded-2xl border bg-card p-6 text-card-foreground">
      <div>
        <p className="font-medium">Chapter 01 · Makharij</p>
        <p className="mt-1 text-sm text-muted-foreground">Explore the lesson before starting Guided Practice.</p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Learn</span>
        <Separator orientation="vertical" />
        <span>Practice</span>
        <Separator orientation="vertical" />
        <span>Quiz</span>
      </div>
      <p className="mt-5 text-xs leading-5 text-muted-foreground">
        The source component keeps Radix orientation and decorative semantics,
        while the visible divider follows the design-system border token.
      </p>
    </div>
  );
}
