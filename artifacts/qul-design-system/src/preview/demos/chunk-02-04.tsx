import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { Skeleton } from '../../components/ui/skeleton';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../components/ui/tooltip';
import { useToast } from '../../hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../../components/ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../../components/ui/sheet';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from '../../components/ui/drawer';
import { Textarea } from '../../components/ui/textarea';

function DemoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl border bg-card p-5 text-card-foreground sm:p-6">
      <h2 className="mb-4 text-sm font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function Chunk02Demo() {
  const { toast } = useToast();
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Toast · short confirmation">
        <div className="space-y-3">
          <p className="text-sm leading-6 text-muted-foreground">Use brief, non-blocking feedback after a learner action.</p>
          <Button onClick={() => toast({ title: 'Progress saved', description: 'Your place in this chapter is up to date.' })}>
            Show saved state
          </Button>
        </div>
      </DemoSection>
      <DemoSection title="Label · form context">
        <div className="max-w-sm space-y-2">
          <Label htmlFor="chapter-label-example">Chapter name</Label>
          <input id="chapter-label-example" className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" defaultValue="Makharij · articulation" />
        </div>
      </DemoSection>
      <DemoSection title="Skeleton · loading content">
        <div className="flex max-w-sm items-center gap-4">
          <Skeleton className="size-12 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </div>
      </DemoSection>
      <DemoSection title="Tooltip · compact help">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">What is Guided Practice?</Button>
          </TooltipTrigger>
          <TooltipContent>Listen, try the rule, and review your attempt.</TooltipContent>
        </Tooltip>
      </DemoSection>
      <DemoSection title="Card · chapter summary">
        <Card className="max-w-md shadow-none">
          <CardHeader>
            <CardTitle>Chapter 01 · Makharij</CardTitle>
            <CardDescription>Learn the articulation points before practice.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">Three topics · one shared chapter quiz</CardContent>
          <CardFooter><Button size="sm">Open chapter</Button></CardFooter>
        </Card>
      </DemoSection>
    </div>
  );
}

export function Chunk03Demo() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Alert dialog · confirm a reset">
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="outline">Reset this practice</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Start this practice again?</AlertDialogTitle>
              <AlertDialogDescription>Your saved chapter progress will stay. This attempt will restart.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter><AlertDialogCancel>Keep attempt</AlertDialogCancel><AlertDialogAction>Restart</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DemoSection>
      <DemoSection title="Dialog · focused lesson detail">
        <Dialog>
          <DialogTrigger asChild><Button variant="outline">Open rule note</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Listen for the rule</DialogTitle>
              <DialogDescription>Keep the explanation short, then return the learner to the example.</DialogDescription>
            </DialogHeader>
            <p className="text-sm leading-6">A dialog is for focused supporting content, not the whole chapter lesson.</p>
          </DialogContent>
        </Dialog>
      </DemoSection>
      <DemoSection title="Sheet · chapter outline">
        <Sheet>
          <SheetTrigger asChild><Button variant="outline">View chapter outline</Button></SheetTrigger>
          <SheetContent side="right">
            <SheetHeader><SheetTitle>Chapter 01</SheetTitle><SheetDescription>Makharij · articulation</SheetDescription></SheetHeader>
            <ol className="mt-6 space-y-3 text-sm"><li>01 · Learn the topic</li><li>02 · Guided Practice</li><li>03 · Chapter quiz</li></ol>
          </SheetContent>
        </Sheet>
      </DemoSection>
      <DemoSection title="Drawer · mobile-first detail">
        <Drawer>
          <DrawerTrigger asChild><Button variant="outline">Open a bottom drawer</Button></DrawerTrigger>
          <DrawerContent>
            <DrawerHeader><DrawerTitle>Practice hint</DrawerTitle><DrawerDescription>Offer one useful clue without leaving the activity.</DrawerDescription></DrawerHeader>
            <div className="px-4 pb-6 text-sm">Listen once, then try the example at a comfortable pace.</div>
          </DrawerContent>
        </Drawer>
      </DemoSection>
      <DemoSection title="Textarea · learner reflection">
        <div className="max-w-lg space-y-2">
          <Label htmlFor="reflection-example">What will you listen for?</Label>
          <Textarea id="reflection-example" placeholder="Write a short reminder for your next attempt…" />
        </div>
      </DemoSection>
    </div>
  );
}

