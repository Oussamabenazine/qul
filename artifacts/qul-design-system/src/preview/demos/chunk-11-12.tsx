import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '../../components/ui/chart';
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from '../../components/ui/input-otp';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '../../components/ui/resizable';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from '../../components/ui/sidebar';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { Slider } from '../../components/ui/slider';
import { toast as sonnerToast } from 'sonner';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

function DemoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl border bg-card p-5 text-card-foreground sm:p-6">
      <h2 className="mb-4 text-sm font-semibold">{title}</h2>
      {children}
    </section>
  );
}

const practiceChartConfig = {
  completed: { label: 'Topics completed', color: 'var(--color-chart-1)' },
} satisfies ChartConfig;

const practiceChartData = [
  { day: 'Mon', completed: 2 },
  { day: 'Tue', completed: 3 },
  { day: 'Wed', completed: 1 },
  { day: 'Thu', completed: 4 },
  { day: 'Fri', completed: 3 },
];

export function Chunk11Demo() {
  const [otp, setOtp] = useState('');
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Chart · progress over a short period">
        <ChartContainer config={practiceChartConfig} className="h-56 w-full">
          <BarChart data={practiceChartData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="completed" fill="var(--color-completed)" radius={4} />
          </BarChart>
        </ChartContainer>
      </DemoSection>
      <DemoSection title="Input OTP · short verification code">
        <InputOTP maxLength={6} value={otp} onChange={setOtp} aria-label="Enter six-digit code">
          <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
        </InputOTP>
      </DemoSection>
      <DemoSection title="Resizable · learner-controlled split">
        <ResizablePanelGroup direction="horizontal" className="h-40 min-h-0 rounded-xl border">
          <ResizablePanel defaultSize={50} minSize={25}><div className="grid h-full place-items-center p-4 text-center text-sm">Lesson explanation</div></ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50} minSize={25}><div className="grid h-full place-items-center p-4 text-center text-sm">Practice example</div></ResizablePanel>
        </ResizablePanelGroup>
      </DemoSection>
      <DemoSection title="Sidebar · responsive navigation primitive">
        <SidebarProvider className="min-h-64 rounded-xl border">
          <Sidebar collapsible="none" className="relative">
            <SidebarHeader><span className="px-2 text-sm font-semibold">Chapter</span></SidebarHeader>
            <SidebarContent>
              <SidebarGroup><SidebarGroupLabel>Lessons</SidebarGroupLabel><SidebarGroupContent><SidebarMenu><SidebarMenuItem><SidebarMenuButton isActive>Makharij</SidebarMenuButton></SidebarMenuItem><SidebarMenuItem><SidebarMenuButton>Sifat</SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarGroupContent></SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset className="min-w-0 p-4">
            <SidebarTrigger aria-label="Toggle sidebar" />
            <p className="mt-3 text-sm text-muted-foreground">Page content stays separate from navigation.</p>
          </SidebarInset>
        </SidebarProvider>
      </DemoSection>
      <DemoSection title="Table · compact topic status">
        <Table>
          <TableCaption>Chapter 01 learning status</TableCaption>
          <TableHeader><TableRow><TableHead>Topic</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>
            <TableRow><TableCell>Articulation points</TableCell><TableCell>Complete</TableCell></TableRow>
            <TableRow><TableCell>Letter qualities</TableCell><TableCell>In progress</TableCell></TableRow>
          </TableBody>
        </Table>
      </DemoSection>
    </div>
  );
}

export function Chunk12Demo() {
  const [volume, setVolume] = useState([60]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DemoSection title="Radio group · one answer">
        <RadioGroup defaultValue="rule-a" className="space-y-3">
          <div className="flex items-center gap-2"><RadioGroupItem value="rule-a" id="radio-rule-a" /><label htmlFor="radio-rule-a" className="text-sm">Rule A</label></div>
          <div className="flex items-center gap-2"><RadioGroupItem value="rule-b" id="radio-rule-b" /><label htmlFor="radio-rule-b" className="text-sm">Rule B</label></div>
        </RadioGroup>
      </DemoSection>
      <DemoSection title="Slider · adjust a non-critical preference">
        <div className="max-w-md space-y-3">
          <div className="flex justify-between text-sm"><span>Playback level</span><span className="text-muted-foreground">{volume[0]}%</span></div>
          <Slider value={volume} onValueChange={setVolume} max={100} step={5} aria-label="Playback level" />
        </div>
      </DemoSection>
      <DemoSection title="Sonner · transient success feedback">
        <div className="space-y-3">
          <p className="text-sm leading-6 text-muted-foreground">Use short-lived confirmation for actions that do not require a decision.</p>
          <Button variant="outline" onClick={() => sonnerToast.success('Practice saved', { description: 'Your local preview state is up to date.' })}>Show success toast</Button>
        </div>
      </DemoSection>
    </div>
  );
}
