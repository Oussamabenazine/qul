import { lazy, type ComponentType } from 'react';

function lazyPage(load: () => Promise<ComponentType>) {
  return lazy(async () => ({ default: await load() }));
}

const OverviewPage = lazyPage(() =>
  import('./foundations').then(({ OverviewPage }) => OverviewPage),
);
const BrandPage = lazyPage(() =>
  import('./foundations').then(({ BrandPage }) => BrandPage),
);
const ColorsPage = lazyPage(() =>
  import('./foundations').then(({ ColorsPage }) => ColorsPage),
);
const FontsPage = lazyPage(() =>
  import('./foundations').then(({ FontsPage }) => FontsPage),
);
const LayoutPage = lazyPage(() =>
  import('./foundations').then(({ LayoutPage }) => LayoutPage),
);
const ChapterMapPage = lazyPage(() =>
  import('./content-guides').then(({ ChapterMapPage }) => ChapterMapPage),
);
const ContentGuidelinesPage = lazyPage(() =>
  import('./content-guides').then(
    ({ ContentGuidelinesPage }) => ContentGuidelinesPage,
  ),
);
const TeachingAtlasPage = lazyPage(() =>
  import('./content-guides').then(({ TeachingAtlasPage }) => TeachingAtlasPage),
);
const ChapterPatternsPage = lazyPage(() =>
  import('./content-guides').then(({ ChapterPatternsPage }) => ChapterPatternsPage),
);
const ButtonDemo = lazyPage(() =>
  import('./demos/button').then(({ ButtonDemo }) => ButtonDemo),
);
const InputDemo = lazyPage(() =>
  import('./demos/input').then(({ InputDemo }) => InputDemo),
);
const SeparatorDemo = lazyPage(() =>
  import('./demos/separator').then(({ SeparatorDemo }) => SeparatorDemo),
);
const AudioButtonDemo = lazyPage(() =>
  import('./demos/audio-button').then(({ AudioButtonDemo }) => AudioButtonDemo),
);
const ArticulationGuideDemo = lazyPage(() =>
  import('./demos/articulation-guide').then(
    ({ ArticulationGuideDemo }) => ArticulationGuideDemo,
  ),
);
const Chunk02Demo = lazyPage(() =>
  import('./demos/chunk-02-04').then(({ Chunk02Demo }) => Chunk02Demo),
);
const Chunk03Demo = lazyPage(() =>
  import('./demos/chunk-02-04').then(({ Chunk03Demo }) => Chunk03Demo),
);
const Chunk04Demo = lazyPage(() =>
  import('./demos/chunk-04').then(({ Chunk04Demo }) => Chunk04Demo),
);
const Chunk05Demo = lazyPage(() =>
  import('./demos/chunk-05-07').then(({ Chunk05Demo }) => Chunk05Demo),
);
const Chunk06Demo = lazyPage(() =>
  import('./demos/chunk-05-07').then(({ Chunk06Demo }) => Chunk06Demo),
);
const Chunk07Demo = lazyPage(() =>
  import('./demos/chunk-05-07').then(({ Chunk07Demo }) => Chunk07Demo),
);
const Chunk08Demo = lazyPage(() =>
  import('./demos/chunk-08-10').then(({ Chunk08Demo }) => Chunk08Demo),
);
const Chunk09Demo = lazyPage(() =>
  import('./demos/chunk-08-10').then(({ Chunk09Demo }) => Chunk09Demo),
);
const Chunk10Demo = lazyPage(() =>
  import('./demos/chunk-08-10').then(({ Chunk10Demo }) => Chunk10Demo),
);
const Chunk11Demo = lazyPage(() =>
  import('./demos/chunk-11-12').then(({ Chunk11Demo }) => Chunk11Demo),
);
const Chunk12Demo = lazyPage(() =>
  import('./demos/chunk-11-12').then(({ Chunk12Demo }) => Chunk12Demo),
);

export type PreviewEntry = {
  id: string;
  name: string;
  description: string;
  Page: ComponentType;
};

export type NavGroup = {
  name: string;
  entries: PreviewEntry[];
};

export const DESIGN_SYSTEM = {
  title: 'QUL Design System',
  description:
    'A chapter-first visual system for learning, listening, Guided Practice, and quizzes across QUL’s nine-chapter Tajweed curriculum.',
} as const;

export const OVERVIEW_ENTRY: PreviewEntry = {
  id: 'overview',
  name: 'Overview',
  description: 'The visual foundations and principles that shape QUL.',
  Page: OverviewPage,
};

export const NAV_GROUPS: NavGroup[] = [
  {
    name: 'Brand',
    entries: [
      {
        id: 'identity',
        name: 'Identity',
        description: 'The confirmed QUL mark and horizontal English lockup.',
        Page: BrandPage,
      },
    ],
  },
  {
    name: 'Colors',
    entries: [
      {
        id: 'color-roles',
        name: 'Color roles',
        description: 'Light and derived dark token values.',
        Page: ColorsPage,
      },
    ],
  },
  {
    name: 'Fonts',
    entries: [
      {
        id: 'type-scale',
        name: 'Typography',
        description: 'English, Arabic interface, and Quranic text specimens.',
        Page: FontsPage,
      },
    ],
  },
  {
    name: 'Layout',
    entries: [
      {
        id: 'spacing-radius',
        name: 'Spacing and radius',
        description: 'The spacing rhythm and corner treatments.',
        Page: LayoutPage,
      },
    ],
  },
  {
    name: 'Curriculum',
    entries: [
      {
        id: 'chapter-map',
        name: 'Nine chapters',
        description: 'The shared chapter structure for learning and assessment.',
        Page: ChapterMapPage,
      },
      {
        id: 'content-guidelines',
        name: 'Content guidelines',
        description: 'Chapter organization, optional examples, and Arabic content.',
        Page: ContentGuidelinesPage,
      },
      {
        id: 'teaching-atlas',
        name: 'Teaching atlas',
        description: 'Original action icons and lesson-specific teaching diagrams.',
        Page: TeachingAtlasPage,
      },
    ],
  },
  {
    name: 'Actions',
    entries: [
      {
        id: 'button',
        name: 'Buttons',
        description: 'The source variants, sizes, and interaction states.',
        Page: ButtonDemo,
      },
      {
        id: 'audio-button',
        name: 'Audio button',
        description: 'Listen, pause, replay, and audio error states.',
        Page: AudioButtonDemo,
      },
    ],
  },
  {
    name: 'Forms and structure',
    entries: [
      {
        id: 'input',
        name: 'Input',
        description: 'The source input API and important states.',
        Page: InputDemo,
      },
      {
        id: 'separator',
        name: 'Separator',
        description: 'Horizontal and vertical accessible separators.',
        Page: SeparatorDemo,
      },
    ],
  },
  {
    name: 'Teaching components',
    entries: [
      {
        id: 'articulation-guide',
        name: 'Articulation guide',
        description: 'An optional source example for comparing two articulation points.',
        Page: ArticulationGuideDemo,
      },
    ],
  },
  {
    name: 'Applied examples',
    entries: [
      {
        id: 'chapter-patterns',
        name: 'Chapter patterns',
        description: 'Stage 05-informed learning, practice, quiz, and progress details.',
        Page: ChapterPatternsPage,
      },
    ],
  },
  {
    name: 'Component library',
    entries: [
      {
        id: 'chunk-02',
        name: '02 · Foundations',
        description: 'Toast, label, skeleton, tooltip, and card examples.',
        Page: Chunk02Demo,
      },
      {
        id: 'chunk-03',
        name: '03 · Overlays',
        description: 'Dialogs, sheets, drawers, and supporting text.',
        Page: Chunk03Demo,
      },
      {
        id: 'chunk-04',
        name: '04 · Practice tools',
        description: 'Optional 3D and recorder examples, feedback, status, and progress.',
        Page: Chunk04Demo,
      },
      {
        id: 'chunk-05',
        name: '05 · Disclosure',
        description: 'Accordion, checkbox, collapsible, switch, and tabs.',
        Page: Chunk05Demo,
      },
      {
        id: 'chunk-06',
        name: '06 · Selection',
        description: 'Hover card, popover, select, toggle, and toggle group.',
        Page: Chunk06Demo,
      },
      {
        id: 'chunk-07',
        name: '07 · Navigation',
        description: 'Breadcrumbs, context menus, dropdowns, menubars, and nav menus.',
        Page: Chunk07Demo,
      },
      {
        id: 'chunk-08',
        name: '08 · Collections',
        description: 'Button groups, calendar, carousel, input groups, and pagination.',
        Page: Chunk08Demo,
      },
      {
        id: 'chunk-09',
        name: '09 · Forms and content',
        description: 'Avatar, command, field, form, and item examples.',
        Page: Chunk09Demo,
      },
      {
        id: 'chunk-10',
        name: '10 · Utilities',
        description: 'Aspect ratio, empty state, keyboard hint, scrolling, and spinner.',
        Page: Chunk10Demo,
      },
      {
        id: 'chunk-11',
        name: '11 · Data display',
        description: 'Charts, code input, resizable panels, sidebar, and table.',
        Page: Chunk11Demo,
      },
      {
        id: 'chunk-12',
        name: '12 · Choice and feedback',
        description: 'Radio group, slider, and success toast examples.',
        Page: Chunk12Demo,
      },
    ],
  },
];

export const ALL_ENTRIES: PreviewEntry[] = [
  OVERVIEW_ENTRY,
  ...NAV_GROUPS.flatMap((group) => group.entries),
];

const duplicateIds = ALL_ENTRIES.map((entry) => entry.id).filter(
  (id, index, ids) => ids.indexOf(id) !== index,
);
if (duplicateIds.length > 0) {
  throw new Error(
    'Duplicate preview page id(s): ' + [...new Set(duplicateIds)].join(', '),
  );
}
