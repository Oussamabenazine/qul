import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { HAFS_UNITS } from "./data/hafs-curriculum";
import { TOPIC_VISUAL_GUIDES } from "./data/topic-visual-guides";
import { getTopicId } from "./lib/learning-progress";
import { TopicVisualGuide } from "./components/topic-visual-guide";

afterEach(cleanup);

const allTopics = HAFS_UNITS.flatMap((unit) =>
  unit.subRules.map((rule, index) => ({
    topicId: getTopicId(unit.id, index),
    title: rule.titleEn,
    formula: rule.formulaAr,
    example: rule.exampleAr,
  })),
);

describe("curriculum-wide visual guides", () => {
  it("maps every curriculum topic to a topic-specific visual model", () => {
    expect(Object.keys(TOPIC_VISUAL_GUIDES).sort()).toEqual(allTopics.map(({ topicId }) => topicId).sort());
    expect(allTopics).toHaveLength(27);
  });

  it.each(allTopics)("supports 2D and 3D views for $topicId", ({ topicId, title, formula, example }) => {
    render(
      <LanguageProvider>
        <TopicVisualGuide topicId={topicId} title={title} formula={formula} example={example} />
      </LanguageProvider>,
    );

    expect(screen.getByTestId(`topic-visual-guide-${topicId}`).getAttribute("data-visual-kind")).toBeTruthy();
    expect(screen.getByTestId("button-topic-guide-2d").getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByTestId("button-topic-guide-3d"));
    expect(screen.getByTestId("button-topic-guide-3d").getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByTestId("button-topic-guide-step-2"));
    expect(screen.getByTestId("button-topic-guide-step-2").getAttribute("aria-pressed")).toBe("true");
  });
});
