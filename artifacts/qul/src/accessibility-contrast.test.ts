import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

type ColorToken = { $value: string };
type Palette = Record<string, ColorToken>;
const designTokens = JSON.parse(
  readFileSync(resolve(process.cwd(), "../qul-design-system/tokens.json"), "utf8"),
) as { color: { light: Palette; dark: Palette } };

function luminance(hex: string) {
  const channels = hex.slice(1).match(/.{2}/g)?.map((value) => parseInt(value, 16) / 255) ?? [];
  const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground: string, background: string) {
  const foregroundLuminance = luminance(foreground);
  const backgroundLuminance = luminance(background);
  return (Math.max(foregroundLuminance, backgroundLuminance) + 0.05)
    / (Math.min(foregroundLuminance, backgroundLuminance) + 0.05);
}

const textPairs = [
  ["foreground", "background"],
  ["mutedForeground", "muted"],
  ["cardForeground", "card"],
  ["popoverForeground", "popover"],
  ["primaryForeground", "primary"],
  ["secondaryForeground", "secondary"],
  ["accentForeground", "accent"],
  ["destructiveForeground", "destructive"],
] as const;

describe("QUL theme text contrast", () => {
  for (const theme of ["light", "dark"] as const) {
    for (const [foregroundToken, backgroundToken] of textPairs) {
      it(`${theme} ${foregroundToken} on ${backgroundToken} meets WCAG AA`, () => {
        const palette = designTokens.color[theme];
        expect(
          contrastRatio(palette[foregroundToken].$value, palette[backgroundToken].$value),
        ).toBeGreaterThanOrEqual(4.5);
      });
    }
  }
});
