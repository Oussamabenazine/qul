/* GENERATED FROM tokens.json -- DO NOT EDIT. Run scripts/build-tokens.mjs. */
// Portable design tokens (colors as hex). Web consumes the theme via
// src/index.css; mobile (Expo) and any other platform import this object so the
// whole product shares one source of truth.
export const tokens = {
  "color": {
    "light": {
      "background": "#F9FBFB",
      "foreground": "#203C4A",
      "border": "#D8E3DF",
      "card": "#FFFFFF",
      "cardForeground": "#203C4A",
      "popover": "#FFFFFF",
      "popoverForeground": "#203C4A",
      "primary": "#397A69",
      "primaryForeground": "#FFFFFF",
      "secondary": "#E6F0EB",
      "secondaryForeground": "#203C4A",
      "muted": "#EDF2F0",
      "mutedForeground": "#536862",
      "accent": "#D39A4B",
      "accentForeground": "#203C4A",
      "destructive": "#BC4F46",
      "destructiveForeground": "#FFFFFF",
      "input": "#769189",
      "ring": "#397A69",
      "chart1": "#397A69",
      "chart2": "#D39A4B",
      "chart3": "#D97961",
      "chart4": "#69718F",
      "chart5": "#203C4A",
      "sidebar": "#F1F6F3",
      "sidebarForeground": "#203C4A",
      "sidebarBorder": "#D8E3DF",
      "sidebarPrimary": "#397A69",
      "sidebarPrimaryForeground": "#FFFFFF",
      "sidebarAccent": "#E6F0EB",
      "sidebarAccentForeground": "#203C4A",
      "sidebarRing": "#397A69"
    },
    "dark": {
      "background": "#17201F",
      "foreground": "#EAF2EE",
      "border": "#344541",
      "card": "#1E2C29",
      "cardForeground": "#EAF2EE",
      "popover": "#1E2C29",
      "popoverForeground": "#EAF2EE",
      "primary": "#397A69",
      "primaryForeground": "#FFFFFF",
      "secondary": "#293B37",
      "secondaryForeground": "#E7F0EC",
      "muted": "#243532",
      "mutedForeground": "#B7C8C1",
      "accent": "#E0AC62",
      "accentForeground": "#22322D",
      "destructive": "#D97961",
      "destructiveForeground": "#1F1715",
      "input": "#6F837D",
      "ring": "#E0AC62",
      "chart1": "#7BB6A4",
      "chart2": "#E0AC62",
      "chart3": "#E58B78",
      "chart4": "#A6AFCE",
      "chart5": "#8AB7C4",
      "sidebar": "#182522",
      "sidebarForeground": "#EAF2EE",
      "sidebarBorder": "#344541",
      "sidebarPrimary": "#397A69",
      "sidebarPrimaryForeground": "#FFFFFF",
      "sidebarAccent": "#263A35",
      "sidebarAccentForeground": "#EAF2EE",
      "sidebarRing": "#E0AC62"
    }
  },
  "fontFamily": {
    "sans": [
      "Space Grotesk",
      "IBM Plex Sans Arabic",
      "sans-serif"
    ],
    "serif": [
      "Amiri",
      "Georgia",
      "serif"
    ],
    "arabic": [
      "IBM Plex Sans Arabic",
      "sans-serif"
    ],
    "quran": [
      "Amiri",
      "Georgia",
      "serif"
    ],
    "mono": [
      "IBM Plex Mono",
      "Menlo",
      "monospace"
    ]
  },
  "radius": "0.75rem",
  "spacing": "0.25rem"
} as const;

export type Tokens = typeof tokens;
export default tokens;
