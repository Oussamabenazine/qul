import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { HAFS_UNITS } from "./data/hafs-curriculum";
import { TOPIC_VISUAL_GUIDES } from "./data/topic-visual-guides";
import { getTopicId } from "./lib/learning-progress";
import { TopicVisualGuide } from "./components/topic-visual-guide";

vi.mock("./components/topic-spatial-scene", () => ({
  TopicSpatialScene: ({ kind }: { kind: string }) => <div data-testid={`topic-spatial-scene-${kind}`} />,
}));

afterEach(cleanup);

const allTopics = HAFS_UNITS.flatMap((unit) =>
  unit.subRules.map((rule, index) => ({
    topicId: getTopicId(unit.id, index),
    title: rule.titleEn,
    formula: rule.formulaAr,
    example: rule.exampleAr,
  })),
);
const spatialKinds = new Set(["vowel-space", "throat", "tongue", "lips-nasal", "elevation"]);

describe("curriculum-wide visual guides", () => {
  it("maps every curriculum topic to a topic-specific visual model", () => {
    expect(Object.keys(TOPIC_VISUAL_GUIDES).sort()).toEqual(allTopics.map(({ topicId }) => topicId).sort());
    expect(allTopics).toHaveLength(27);
  });

  it.each(allTopics)("shows the appropriate 2D or 3D guide for $topicId", ({ topicId, title, formula, example }) => {
    render(
      <LanguageProvider>
        <TopicVisualGuide topicId={topicId} title={title} formula={formula} example={example} />
      </LanguageProvider>,
    );

    const guide = screen.getByTestId(`topic-visual-guide-${topicId}`);
    expect(guide.getAttribute("data-visual-kind")).toBeTruthy();
    expect(screen.getByTestId("button-topic-guide-2d").getAttribute("aria-pressed")).toBe("true");
    if (spatialKinds.has(TOPIC_VISUAL_GUIDES[topicId])) {
      fireEvent.click(screen.getByTestId("button-topic-guide-3d"));
      expect(screen.getByTestId("button-topic-guide-3d").getAttribute("aria-pressed")).toBe("true");
      expect(guide.getAttribute("data-view")).toBe("3d");
      expect(screen.getByTestId(`topic-spatial-scene-${TOPIC_VISUAL_GUIDES[topicId]}`)).toBeTruthy();
      expect(screen.queryByTestId("topic-visual-diagram")).toBeNull();
    } else {
      expect(screen.queryByTestId("button-topic-guide-3d")).toBeNull();
      expect(guide.getAttribute("data-view")).toBe("2d");
      expect(screen.getByTestId("topic-visual-diagram")).toBeTruthy();
    }
    fireEvent.click(screen.getByTestId("button-topic-guide-step-2"));
    expect(screen.getByTestId("button-topic-guide-step-2").getAttribute("aria-pressed")).toBe("true");
  });
});
