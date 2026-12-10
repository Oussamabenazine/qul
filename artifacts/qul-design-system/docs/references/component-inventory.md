# QUL Design System — Component Inventory

## Source and scope

The component source is the readable QUL workspace app at artifacts/qul/. Its local UI library contains 55 modules; toast.tsx and toaster.tsx form one Toast family. Four reusable QUL-specific families are included: AudioButton, ArticulationGuide, Articulation3D, and Recorder. This yields 58 catalogued families. shell.tsx is excluded as an app-specific router/layout composition; error-boundary.tsx is runtime infrastructure; rating.tsx is an API-coupled practice workflow rather than a reusable design-system component. No component story or test files were found in the source app.

The approved visual basis is the QUL Tajweed Field Guide board: solid green Q badge with centered white Q and two yellow dots, no outline, #F9FBFB base, English-only horizontal QUL wordmark, Space Grotesk / IBM Plex Sans Arabic / Amiri specimens, a restrained action-icon family, lesson-specific teaching diagrams, and Stage 05-informed UI details. The logo/lockup and broad direction are confirmed; specific palette roles, type families, icons, and illustration details will be reviewed with the component pilot.

## Source runtime notes

- React + Vite with Tailwind CSS v4, tw-animate-css, and @tailwindcss/typography; token variables are registered through @theme inline in artifacts/qul/src/index.css.
- The app defines :root and .dark, but their color values are identical; the design-system dark palette must be marked as derived.
- Source fonts currently load Outfit, Fraunces, and Amiri from Google Fonts. The approved board proposes Space Grotesk, IBM Plex Sans Arabic, and Amiri; these Google Fonts candidates are loadable.
- Shared runtime includes cn from src/lib/utils and useLang from src/lib/i18n; language-aware components must preserve Arabic RTL and English behavior.
- Each implemented family needs a preview story; no source stories/tests were found.

## Families

| Family | Reference | Dependencies / blockers | Usage evidence | Chunk | Status |
|---|---|---|---:|---|---|
| Button | [components/button.md](./components/button.md) | @radix-ui/react-slot, class-variance-authority | 6 consuming files | 01 | implemented · review pending |
| Separator | [components/separator.md](./components/separator.md) | @radix-ui/react-separator | 4 consuming files | 01 | implemented · review pending |
| ArticulationGuide | [components/articulation-guide.md](./components/articulation-guide.md) | framer-motion | 3 consuming files | 01 | implemented · review pending |
| AudioButton | [components/audio-button.md](./components/audio-button.md) | framer-motion, lucide-react | 3 consuming files | 01 | implemented · review pending |
| Toast | [components/toast.md](./components/toast.md) | local:use-toast, @radix-ui/react-toast, class-variance-authority, lucide-react | 3 consuming files | 02 | pending |
| Input | [components/input.md](./components/input.md) | — | 2 consuming files | 01 | implemented · review pending |
| Label | [components/label.md](./components/label.md) | @radix-ui/react-label, class-variance-authority | 2 consuming files | 02 | pending |
| Skeleton | [components/skeleton.md](./components/skeleton.md) | — | 2 consuming files | 02 | pending |
| Tooltip | [components/tooltip.md](./components/tooltip.md) | @radix-ui/react-tooltip | 2 consuming files | 02 | pending |
| Card | [components/card.md](./components/card.md) | — | 1 consuming files | 02 | pending |
| Alert Dialog | [components/alert-dialog.md](./components/alert-dialog.md) | local:button, @radix-ui/react-alert-dialog | 1 consuming files | 03 | pending |
| Dialog | [components/dialog.md](./components/dialog.md) | @radix-ui/react-dialog, lucide-react | 1 consuming files | 03 | pending |
| Sheet | [components/sheet.md](./components/sheet.md) | @radix-ui/react-dialog, class-variance-authority, lucide-react | 1 consuming files | 03 | pending |
| Textarea | [components/textarea.md](./components/textarea.md) | — | 1 consuming files | 03 | pending |
| Articulation3D | [components/articulation-3d.md](./components/articulation-3d.md) | local:articulation, lucide-react, three | 1 consuming files | 04 | pending |
| Recorder | [components/recorder.md](./components/recorder.md) | framer-motion, lucide-react | 1 consuming files | 04 | pending |
| Toggle | [components/toggle.md](./components/toggle.md) | @radix-ui/react-toggle, class-variance-authority | 1 consuming files | 06 | pending |
| Drawer | [components/drawer.md](./components/drawer.md) | vaul | 0 consuming files | 03 | pending |
| Alert | [components/alert.md](./components/alert.md) | class-variance-authority | 0 consuming files | 04 | pending |
| Badge | [components/badge.md](./components/badge.md) | class-variance-authority | 0 consuming files | 04 | pending |
| Progress | [components/progress.md](./components/progress.md) | @radix-ui/react-progress | 0 consuming files | 04 | pending |
| Accordion | [components/accordion.md](./components/accordion.md) | @radix-ui/react-accordion, lucide-react | 0 consuming files | 05 | pending |
| Checkbox | [components/checkbox.md](./components/checkbox.md) | @radix-ui/react-checkbox, lucide-react | 0 consuming files | 05 | pending |
| Collapsible | [components/collapsible.md](./components/collapsible.md) | @radix-ui/react-collapsible | 0 consuming files | 05 | pending |
| Switch | [components/switch.md](./components/switch.md) | @radix-ui/react-switch | 0 consuming files | 05 | pending |
| Tabs | [components/tabs.md](./components/tabs.md) | @radix-ui/react-tabs | 0 consuming files | 05 | pending |
| Hover Card | [components/hover-card.md](./components/hover-card.md) | @radix-ui/react-hover-card | 0 consuming files | 06 | pending |
| Popover | [components/popover.md](./components/popover.md) | @radix-ui/react-popover | 0 consuming files | 06 | pending |
| Select | [components/select.md](./components/select.md) | @radix-ui/react-select, lucide-react | 0 consuming files | 06 | pending |
| Toggle Group | [components/toggle-group.md](./components/toggle-group.md) | local:toggle, @radix-ui/react-toggle-group, class-variance-authority | 0 consuming files | 06 | pending |
| Breadcrumb | [components/breadcrumb.md](./components/breadcrumb.md) | @radix-ui/react-slot, lucide-react | 0 consuming files | 07 | pending |
| Context Menu | [components/context-menu.md](./components/context-menu.md) | @radix-ui/react-context-menu, lucide-react | 0 consuming files | 07 | pending |
| Dropdown Menu | [components/dropdown-menu.md](./components/dropdown-menu.md) | @radix-ui/react-dropdown-menu, lucide-react | 0 consuming files | 07 | pending |
| Menubar | [components/menubar.md](./components/menubar.md) | @radix-ui/react-menubar, lucide-react | 0 consuming files | 07 | pending |
| Navigation Menu | [components/navigation-menu.md](./components/navigation-menu.md) | @radix-ui/react-navigation-menu, class-variance-authority, lucide-react | 0 consuming files | 07 | pending |
| Button Group | [components/button-group.md](./components/button-group.md) | local:separator, @radix-ui/react-slot, class-variance-authority | 0 consuming files | 08 | pending |
| Calendar | [components/calendar.md](./components/calendar.md) | local:button, lucide-react, react-day-picker | 0 consuming files | 08 | pending |
| Carousel | [components/carousel.md](./components/carousel.md) | local:button, embla-carousel-react, lucide-react | 0 consuming files | 08 | pending |
| Input Group | [components/input-group.md](./components/input-group.md) | local:button, local:input, local:textarea, class-variance-authority | 0 consuming files | 08 | pending |
| Pagination | [components/pagination.md](./components/pagination.md) | local:button, lucide-react | 0 consuming files | 08 | pending |
| Avatar | [components/avatar.md](./components/avatar.md) | @radix-ui/react-avatar | 0 consuming files | 09 | pending |
| Command | [components/command.md](./components/command.md) | local:dialog, @radix-ui/react-dialog, cmdk, lucide-react | 0 consuming files | 09 | pending |
| Field | [components/field.md](./components/field.md) | local:label, local:separator, class-variance-authority | 0 consuming files | 09 | pending |
| Form | [components/form.md](./components/form.md) | local:label, @radix-ui/react-label, @radix-ui/react-slot, react-hook-form | 0 consuming files | 09 | pending |
| Item | [components/item.md](./components/item.md) | local:separator, @radix-ui/react-slot, class-variance-authority | 0 consuming files | 09 | pending |
| Aspect Ratio | [components/aspect-ratio.md](./components/aspect-ratio.md) | @radix-ui/react-aspect-ratio | 0 consuming files | 10 | pending |
| Empty | [components/empty.md](./components/empty.md) | class-variance-authority | 0 consuming files | 10 | pending |
| Kbd | [components/kbd.md](./components/kbd.md) | — | 0 consuming files | 10 | pending |
| Scroll Area | [components/scroll-area.md](./components/scroll-area.md) | @radix-ui/react-scroll-area | 0 consuming files | 10 | pending |
| Spinner | [components/spinner.md](./components/spinner.md) | lucide-react | 0 consuming files | 10 | pending |
| Chart | [components/chart.md](./components/chart.md) | recharts | 0 consuming files | 11 | pending |
| Input OTP | [components/input-otp.md](./components/input-otp.md) | input-otp, lucide-react | 0 consuming files | 11 | pending |
| Resizable | [components/resizable.md](./components/resizable.md) | lucide-react, react-resizable-panels | 0 consuming files | 11 | pending |
| Sidebar | [components/sidebar.md](./components/sidebar.md) | local:button, local:input, local:separator, local:sheet, local:skeleton, local:tooltip, @/hooks/use-mobile, @radix-ui/react-slot, class-variance-authority, lucide-react | 0 consuming files | 11 | pending |
| Table | [components/table.md](./components/table.md) | — | 0 consuming files | 11 | pending |
| Radio Group | [components/radio-group.md](./components/radio-group.md) | @radix-ui/react-radio-group, lucide-react | 0 consuming files | 12 | pending |
| Slider | [components/slider.md](./components/slider.md) | @radix-ui/react-slider | 0 consuming files | 12 | pending |
| Sonner | [components/sonner.md](./components/sonner.md) | next-themes, sonner | 0 consuming files | 12 | pending |

## Chunk plan

### Chunk 01 — main-agent pilot

- Button — components/button.md
- Separator — components/separator.md
- AudioButton — components/audio-button.md
- ArticulationGuide — components/articulation-guide.md
- Input — components/input.md

### Chunk 02

- Label — components/label.md
- Skeleton — components/skeleton.md
- Toast — components/toast.md
- Tooltip — components/tooltip.md
- Card — components/card.md

### Chunk 03

- Alert Dialog — components/alert-dialog.md
- Dialog — components/dialog.md
- Sheet — components/sheet.md
- Drawer — components/drawer.md
- Textarea — components/textarea.md

### Chunk 04

- Progress — components/progress.md
- Recorder — components/recorder.md
- Articulation3D — components/articulation-3d.md
- Badge — components/badge.md
- Alert — components/alert.md

### Chunk 05

- Checkbox — components/checkbox.md
- Accordion — components/accordion.md
- Collapsible — components/collapsible.md
- Tabs — components/tabs.md
- Switch — components/switch.md

### Chunk 06

- Toggle — components/toggle.md
- Toggle Group — components/toggle-group.md
- Select — components/select.md
- Popover — components/popover.md
- Hover Card — components/hover-card.md

### Chunk 07

- Dropdown Menu — components/dropdown-menu.md
- Context Menu — components/context-menu.md
- Menubar — components/menubar.md
- Navigation Menu — components/navigation-menu.md
- Breadcrumb — components/breadcrumb.md

### Chunk 08

- Calendar — components/calendar.md
- Carousel — components/carousel.md
- Pagination — components/pagination.md
- Button Group — components/button-group.md
- Input Group — components/input-group.md

### Chunk 09

- Command — components/command.md
- Field — components/field.md
- Form — components/form.md
- Item — components/item.md
- Avatar — components/avatar.md

### Chunk 10

- Aspect Ratio — components/aspect-ratio.md
- Empty — components/empty.md
- Kbd — components/kbd.md
- Spinner — components/spinner.md
- Scroll Area — components/scroll-area.md

### Chunk 11

- Resizable — components/resizable.md
- Sidebar — components/sidebar.md
- Chart — components/chart.md
- Table — components/table.md
- Input OTP — components/input-otp.md

### Chunk 12

- Slider — components/slider.md
- Sonner — components/sonner.md
- Radio Group — components/radio-group.md

## Excluded source files

- artifacts/qul/src/components/shell.tsx — app-specific route/layout composition, not a reusable component family.
- artifacts/qul/src/components/error-boundary.tsx — runtime infrastructure rather than a visual component family.
- artifacts/qul/src/components/rating.tsx — couples practice rating UI to QUL progress API mutations; keep it in the product app unless a reusable callback-based component is scoped later.
