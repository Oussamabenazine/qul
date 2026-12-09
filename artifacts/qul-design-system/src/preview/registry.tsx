import { lazy, type ComponentType } from 'react';
import {
  BrandPage,
  ColorsPage,
  FontsPage,
  LayoutPage,
  OverviewPage,
} from './foundations';
import {
  ChapterMapPage,
  ContentGuidelinesPage,
  TeachingAtlasPage,
  ChapterPatternsPage,
} from './content-guides';

function lazyPage(load: () => Promise<ComponentType>) {
  return lazy(async () => ({ default: await load() }));
}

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
