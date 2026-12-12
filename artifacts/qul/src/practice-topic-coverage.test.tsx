import type { AnchorHTMLAttributes } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { HAFS_UNITS } from "./data/hafs-curriculum";
import { TOPIC_VISUAL_GUIDES } from "./data/topic-visual-guides";
import { getTopicId } from "./lib/learning-progress";
import PracticePage from "./pages/practice";

const router = vi.hoisted(() => ({
  search: "",
  navigate: vi.fn(),
}));

vi.mock("wouter", () => ({
  useSearch: () => router.search,
  useLocation: () => ["/practice", router.navigate],
  Link: (props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a {...props} />,
}));

vi.mock("@/hooks/use-session", () => ({
  useSessionId: () => "practice-coverage-session",
}));

vi.mock("@/components/rating", () => ({
  RatingBar: () => null,
}));

afterEach(cleanup);

const allTopics = HAFS_UNITS.flatMap((unit) =>
  unit.subRules.map((rule, index) => ({
    unitId: unit.id,
    topicId: getTopicId(unit.id, index),
    topicTitle: rule.titleEn,
  })),
);

describe("topic practice coverage", () => {
  it.each(allTopics)("shows the shared practice modes and visual guide for $topicTitle", ({ unitId, topicId }) => {
    router.search = `?unit=${unitId}&topic=${topicId}`;
    render(
      <LanguageProvider>
        <PracticePage />
      </LanguageProvider>,
    );

    expect(screen.getByTestId(`topic-visual-guide-${topicId}`)).toBeTruthy();
    expect(screen.getByTestId("button-topic-guide-2d")).toBeTruthy();
    const kind = TOPIC_VISUAL_GUIDES[topicId];
    if (["vowel-space", "throat", "tongue", "lips-nasal", "elevation"].includes(kind)) {
      expect(screen.getByTestId("button-topic-guide-3d")).toBeTruthy();
    } else {
      expect(screen.queryByTestId("button-topic-guide-3d")).toBeNull();
    }
    expect(screen.getByTestId(`button-ear-training-${topicId}`)).toBeTruthy();
    expect(screen.getByTestId("tab-practice-mode-letter")).toBeTruthy();
    expect(screen.getByTestId("tab-practice-mode-slow")).toBeTruthy();
    expect(screen.getByTestId("tab-practice-mode-alternation")).toBeTruthy();
    expect(screen.getByTestId("tab-practice-mode-word")).toBeTruthy();
    expect(screen.getByTestId("tab-practice-mode-quranic")).toBeTruthy();
  });
});
