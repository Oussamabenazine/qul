import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '../../components/ui/button-group';
import { Calendar } from '../../components/ui/calendar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../../components/ui/carousel';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '../../components/ui/input-group';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../../components/ui/pagination';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '../../components/ui/command';
import { Field, FieldDescription, FieldLabel, FieldSet, FieldTitle } from '../../components/ui/field';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../../components/ui/form';
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from '../../components/ui/item';
import { AspectRatio } from '../../components/ui/aspect-ratio';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from '../../components/ui/empty';
import { Kbd, KbdGroup } from '../../components/ui/kbd';
import { ScrollArea } from '../../components/ui/scroll-area';
import { Spinner } from '../../components/ui/spinner';
import { useForm } from 'react-hook-form';

function DemoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl border bg-card p-5 text-card-foreground sm:p-6">
      <h2 className="mb-4 text-sm font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function Chunk08Demo() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date(2026, 11, 10));
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Button group · related actions">
        <ButtonGroup>
          <Button variant="outline">Previous</Button>
          <ButtonGroupSeparator />
          <Button variant="outline">Next topic</Button>
        </ButtonGroup>
        <div className="mt-4"><ButtonGroup><ButtonGroupText>Playback</ButtonGroupText><Button variant="outline" size="sm">0.75×</Button><Button variant="outline" size="sm">1×</Button></ButtonGroup></div>
      </DemoSection>
      <DemoSection title="Calendar · focused date selection">
        <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="mx-auto w-fit rounded-xl border" />
      </DemoSection>
      <DemoSection title="Carousel · one lesson specimen at a time">
        <div className="px-6">
          <Carousel className="mx-auto max-w-md">
            <CarouselContent>
              {['Learn the topic', 'Try Guided Practice', 'Check understanding'].map((title, index) => (
                <CarouselItem key={title}><div className="rounded-xl border bg-background p-8 text-center"><span className="text-xs font-semibold text-primary">0{index + 1}</span><p className="mt-2 font-semibold">{title}</p></div></CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious /><CarouselNext />
          </Carousel>
        </div>
      </DemoSection>
      <DemoSection title="Input group · joined field and context">
        <InputGroup className="max-w-md">
          <InputGroupAddon><InputGroupText>Topic</InputGroupText></InputGroupAddon>
          <InputGroupInput aria-label="Search topics" placeholder="Search within this chapter…" />
        </InputGroup>
      </DemoSection>
      <DemoSection title="Pagination · bounded lists">
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#page=chapter-map" /></PaginationItem>
            <PaginationItem><PaginationLink href="#page=chapter-map" isActive>1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#page=chapter-map">2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationEllipsis /></PaginationItem>
            <PaginationItem><PaginationNext href="#page=chapter-map" /></PaginationItem>
          </PaginationContent>
        </Pagination>
      </DemoSection>
    </div>
  );
}

export function Chunk09Demo() {
  const form = useForm<{ reminder: string }>({ defaultValues: { reminder: '' } });
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Avatar · learner identity">
        <div className="flex items-center gap-3">
          <Avatar><AvatarFallback>Q</AvatarFallback></Avatar>
          <div><p className="text-sm font-medium">Guest learner</p><p className="text-xs text-muted-foreground">Progress stays on this device.</p></div>
        </div>
      </DemoSection>
      <DemoSection title="Command · quick destination search">
        <Command className="max-w-md rounded-xl border">
          <CommandInput placeholder="Find a chapter or action…" />
          <CommandList>
            <CommandEmpty>No matching chapters.</CommandEmpty>
            <CommandGroup heading="Chapters">
              <CommandItem>Chapter 01 · Makharij</CommandItem>
              <CommandItem>Chapter 02 · Sifat</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Actions"><CommandItem>Start Guided Practice</CommandItem></CommandGroup>
          </CommandList>
        </Command>
      </DemoSection>
      <DemoSection title="Field · structured form information">
        <FieldSet className="max-w-md">
          <FieldTitle>Practice reminder</FieldTitle>
          <FieldDescription>Use clear labels and helper text around a field.</FieldDescription>
          <Field><FieldLabel htmlFor="field-example">Reminder</FieldLabel><input id="field-example" className="h-10 rounded-lg border bg-background px-3 text-sm" defaultValue="Listen for the rule" /></Field>
        </FieldSet>
      </DemoSection>
      <DemoSection title="Form · validation and submission">
        <Form {...form}>
          <form className="max-w-md space-y-4" onSubmit={form.handleSubmit(() => {})}>
            <FormField
              control={form.control}
              name="reminder"
              rules={{ required: 'Add a short reminder.' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>My listening cue</FormLabel>
                  <FormControl><input className="h-10 w-full rounded-lg border bg-background px-3 text-sm" placeholder="A cue for the next attempt" {...field} /></FormControl>
                  <FormDescription>This example keeps input local to the preview.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="sm">Save cue</Button>
          </form>
        </Form>
      </DemoSection>
      <DemoSection title="Item · reusable content row">
        <Item variant="outline" className="max-w-lg">
          <ItemContent><ItemTitle>Chapter 04 · Mim Sakinah</ItemTitle><ItemDescription>Three topics · Guided Practice and quiz</ItemDescription></ItemContent>
          <ItemActions><Button size="sm" variant="outline">Open</Button></ItemActions>
        </Item>
      </DemoSection>
    </div>
  );
}

export function Chunk10Demo() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Aspect ratio · stable media frame">
        <AspectRatio ratio={16 / 9} className="grid place-items-center rounded-xl border bg-muted text-sm text-muted-foreground">Audio or lesson media</AspectRatio>
      </DemoSection>
      <DemoSection title="Empty · helpful next step">
        <Empty className="rounded-xl border bg-background">
          <EmptyHeader><EmptyTitle>No saved topics yet</EmptyTitle><EmptyDescription>Save a lesson note to revisit it here.</EmptyDescription></EmptyHeader>
          <EmptyContent><Button size="sm" variant="outline">Browse chapters</Button></EmptyContent>
        </Empty>
      </DemoSection>
      <DemoSection title="Kbd · compact keyboard hint">
        <p className="text-sm">Open quick search <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup></p>
      </DemoSection>
      <DemoSection title="Scroll area · contained long lists">
        <ScrollArea className="h-36 max-w-md rounded-xl border bg-background p-4">
          <ol className="space-y-3 text-sm">{['Makharij', 'Sifat', 'Nun Sakinah & Tanwin', 'Mim Sakinah', 'Ghunna', 'Al-Mudud', 'Tafkhim & Tarqiq', 'Al-Qalqalah', 'Al-Waqf & Ibtida’'].map((name, index) => <li key={name} className="flex gap-3"><span className="text-xs text-primary">0{index + 1}</span>{name}</li>)}</ol>
        </ScrollArea>
      </DemoSection>
      <DemoSection title="Spinner · short waiting state">
        <div className="flex items-center gap-3"><Spinner aria-label="Loading preview" /><span className="text-sm text-muted-foreground">Loading chapter audio…</span></div>
      </DemoSection>
    </div>
  );
}
