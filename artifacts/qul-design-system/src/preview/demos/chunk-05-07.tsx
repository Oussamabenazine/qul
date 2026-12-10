import { Button } from '../../components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';
import { Checkbox } from '../../components/ui/checkbox';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../../components/ui/collapsible';
import { Switch } from '../../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '../../components/ui/hover-card';
import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Toggle } from '../../components/ui/toggle';
import { ToggleGroup, ToggleGroupItem } from '../../components/ui/toggle-group';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../../components/ui/breadcrumb';
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from '../../components/ui/context-menu';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../../components/ui/dropdown-menu';
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from '../../components/ui/menubar';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '../../components/ui/navigation-menu';

function DemoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl border bg-card p-5 text-card-foreground sm:p-6">
      <h2 className="mb-4 text-sm font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function Chunk05Demo() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Accordion · layered explanation">
        <Accordion type="single" collapsible className="max-w-xl">
          <AccordionItem value="topic">
            <AccordionTrigger>Where should I begin?</AccordionTrigger>
            <AccordionContent>Start with the chapter topic, then use Guided Practice to apply it.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="quiz">
            <AccordionTrigger>When should I take the quiz?</AccordionTrigger>
            <AccordionContent>After learning and practicing the same chapter rule.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </DemoSection>
      <DemoSection title="Checkbox · independent selection">
        <div className="flex items-start gap-3">
          <Checkbox id="checkbox-example" defaultChecked />
          <label htmlFor="checkbox-example" className="text-sm leading-5">Mark this lesson note for review</label>
        </div>
      </DemoSection>
      <DemoSection title="Collapsible · optional detail">
        <Collapsible className="max-w-md space-y-3">
          <CollapsibleTrigger asChild><Button variant="outline">Show practice note</Button></CollapsibleTrigger>
          <CollapsibleContent className="rounded-lg bg-muted p-4 text-sm leading-6">Keep one listening cue visible at a time.</CollapsibleContent>
        </Collapsible>
      </DemoSection>
      <DemoSection title="Switch · binary preference">
        <div className="flex items-center gap-3">
          <Switch id="switch-example" defaultChecked />
          <label htmlFor="switch-example" className="text-sm">Show tajweed color hints</label>
        </div>
      </DemoSection>
      <DemoSection title="Tabs · local topic navigation">
        <Tabs defaultValue="learn" className="max-w-lg">
          <TabsList><TabsTrigger value="learn">Learn</TabsTrigger><TabsTrigger value="practice">Practice</TabsTrigger><TabsTrigger value="quiz">Quiz</TabsTrigger></TabsList>
          <TabsContent value="learn" className="pt-3 text-sm text-muted-foreground">Read the rule and inspect its example.</TabsContent>
          <TabsContent value="practice" className="pt-3 text-sm text-muted-foreground">Listen, try, and replay the chapter example.</TabsContent>
          <TabsContent value="quiz" className="pt-3 text-sm text-muted-foreground">Check understanding after practice.</TabsContent>
        </Tabs>
      </DemoSection>
    </div>
  );
}

export function Chunk06Demo() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Hover card · optional preview">
        <HoverCard>
          <HoverCardTrigger asChild><Button variant="link">What is Ghunna?</Button></HoverCardTrigger>
          <HoverCardContent className="text-sm leading-6">A chapter topic with a detailed explanation and listening example.</HoverCardContent>
        </HoverCard>
      </DemoSection>
      <DemoSection title="Popover · contextual help">
        <Popover>
          <PopoverTrigger asChild><Button variant="outline">Open a hint</Button></PopoverTrigger>
          <PopoverContent className="text-sm leading-6">Keep the learner in place while showing one short hint.</PopoverContent>
        </Popover>
      </DemoSection>
      <DemoSection title="Select · choose a chapter">
        <Select defaultValue="chapter-1">
          <SelectTrigger className="max-w-xs"><SelectValue placeholder="Choose a chapter" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="chapter-1">01 · Makharij</SelectItem>
            <SelectItem value="chapter-2">02 · Sifat</SelectItem>
            <SelectItem value="chapter-3">03 · Nun Sakinah & Tanwin</SelectItem>
          </SelectContent>
        </Select>
      </DemoSection>
      <DemoSection title="Toggle · pressed state">
        <Toggle aria-label="Toggle lesson bookmark" variant="outline">Bookmark</Toggle>
      </DemoSection>
      <DemoSection title="Toggle group · one choice">
        <ToggleGroup type="single" defaultValue="steady" aria-label="Practice pace">
          <ToggleGroupItem value="slow" aria-label="Slow pace">Slow</ToggleGroupItem>
          <ToggleGroupItem value="steady" aria-label="Steady pace">Steady</ToggleGroupItem>
          <ToggleGroupItem value="natural" aria-label="Natural pace">Natural</ToggleGroupItem>
        </ToggleGroup>
      </DemoSection>
    </div>
  );
}

export function Chunk07Demo() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Breadcrumb · location in the course">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#page=overview">Curriculum</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink href="#page=chapter-map">Chapter 01</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>Makharij</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </DemoSection>
      <DemoSection title="Context menu · secondary actions">
        <ContextMenu>
          <ContextMenuTrigger className="grid min-h-24 place-items-center rounded-xl border border-dashed bg-background px-5 text-center text-sm text-muted-foreground">Right-click this example area</ContextMenuTrigger>
          <ContextMenuContent><ContextMenuItem>Review topic</ContextMenuItem><ContextMenuItem>Save for later</ContextMenuItem></ContextMenuContent>
        </ContextMenu>
      </DemoSection>
      <DemoSection title="Dropdown menu · chapter actions">
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="outline">Chapter actions</Button></DropdownMenuTrigger>
          <DropdownMenuContent align="start"><DropdownMenuLabel>Chapter 01</DropdownMenuLabel><DropdownMenuSeparator /><DropdownMenuItem>Open lesson</DropdownMenuItem><DropdownMenuItem>View progress</DropdownMenuItem></DropdownMenuContent>
        </DropdownMenu>
      </DemoSection>
      <DemoSection title="Menubar · desktop command set">
        <Menubar>
          <MenubarMenu><MenubarTrigger>Chapter</MenubarTrigger><MenubarContent><MenubarItem>Open lesson</MenubarItem><MenubarItem>Review progress</MenubarItem></MenubarContent></MenubarMenu>
          <MenubarMenu><MenubarTrigger>Practice</MenubarTrigger><MenubarContent><MenubarItem>Start Guided Practice</MenubarItem></MenubarContent></MenubarMenu>
        </Menubar>
      </DemoSection>
      <DemoSection title="Navigation menu · grouped destinations">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Curriculum</NavigationMenuTrigger>
              <NavigationMenuContent className="p-3">
                <NavigationMenuLink href="#page=chapter-map" className="block rounded-md p-3 text-sm hover:bg-muted">Browse all nine chapters</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </DemoSection>
    </div>
  );
}
