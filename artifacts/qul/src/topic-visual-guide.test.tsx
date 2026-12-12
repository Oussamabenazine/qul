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
const activePointCounts: Record<string, number> = {
  "vowel-space": 1,
  throat: 3,
  tongue: 4,
  "lips-nasal": 2,
  elevation: 1,
};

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
    const diagram = screen.getByTestId("topic-visual-diagram");
    if (spatialKinds.has(TOPIC_VISUAL_GUIDES[topicId])) {
      const kind = TOPIC_VISUAL_GUIDES[topicId];
      expect(diagram.getAttribute("data-anatomy-diagram")).toBe(kind);
      expect(diagram.getAttribute("aria-label")).toContain("Side cutaway");
      expect(screen.getAllByTestId(/^active-articulation-point-/)).toHaveLength(activePointCounts[kind]);
      fireEvent.click(screen.getByTestId("button-topic-guide-3d"));
      expect(screen.getByTestId("button-topic-guide-3d").getAttribute("aria-pressed")).toBe("true");
      expect(guide.getAttribute("data-view")).toBe("3d");
      expect(screen.getByTestId(`topic-spatial-scene-${TOPIC_VISUAL_GUIDES[topicId]}`)).toBeTruthy();
      expect(screen.queryByTestId("topic-visual-diagram")).toBeNull();
    } else {
      expect(screen.queryByTestId("button-topic-guide-3d")).toBeNull();
      expect(guide.getAttribute("data-view")).toBe("2d");
      expect(diagram).toBeTruthy();
    }
    fireEvent.click(screen.getByTestId("button-topic-guide-step-2"));
    expect(screen.getByTestId("button-topic-guide-step-2").getAttribute("aria-pressed")).toBe("true");
  });

  it("explains the cue, rule, and example one step at a time", () => {
    render(
      <LanguageProvider>
        <TopicVisualGuide
          topicId="makharij-topic-1"
          title="Al-Jawf"
          formula="ا · و · ي"
          example="نُوحِيهَا"
          description={{ en: "Open vocal space carries the long vowels.", ar: "يحمل الجوف حروف المد." }}
        />
      </LanguageProvider>,
    );

    expect(screen.getByText("Al-Jawf · oral cavity")).toBeTruthy();
    const diagram = screen.getByTestId("topic-visual-diagram");
    const beforeRule = diagram.innerHTML;
    expect(diagram.getAttribute("aria-label")).toContain("Side cutaway");
    expect(diagram.getAttribute("aria-label")).toContain("palate");
    expect(diagram.getAttribute("data-anatomy-diagram")).toBe("vowel-space");
    expect(screen.getByTestId("vocal-tract-focus").textContent).toContain("highlighted path");
    expect(screen.getByTestId("topic-guide-step-value").textContent).toBe("ا · و · ي");
    expect(screen.getByText("Notice this cue before applying the rule.")).toBeTruthy();

    fireEvent.click(screen.getByTestId("button-topic-guide-step-2"));
    expect(screen.getByTestId("topic-guide-step-value").textContent).toBe("Open vocal space carries the long vowels.");
    expect(diagram.innerHTML).toBe(beforeRule);

    fireEvent.click(screen.getByTestId("button-topic-guide-step-3"));
    expect(screen.getByTestId("topic-guide-step-value").textContent).toBe("نُوحِيهَا");
    expect(screen.getByText("Read the example slowly and apply the rule you just reviewed.")).toBeTruthy();
  });
});
