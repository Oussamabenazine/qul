import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { EarTrainingDrill } from "@/components/ear-training-drill";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { getTopicId } from "@/lib/learning-progress";

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe("topic-linked ear training", () => {
  it("states that listening practice is unavailable instead of substituting unrelated audio", () => {
    const unit = {
      ...HAFS_UNITS[0],
      subRules: HAFS_UNITS[0].subRules.map((candidate) => ({ ...candidate, reviewedAudio: undefined })),
    };
    const rule = unit.subRules[0];
    const topicId = getTopicId(unit.id, 0);

    render(
      <LanguageProvider>
        <EarTrainingDrill unit={unit} topicId={topicId} rule={rule} lang="en" />
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByTestId(`button-ear-training-${topicId}`));

    expect(screen.getByTestId(`status-ear-training-unavailable-${topicId}`).textContent)
      .toContain("matching local recording has been reviewed");
    expect(screen.queryByTestId(`button-play-ear-training-${topicId}`)).toBeNull();
  });

  it("uses only the selected topic's reviewed audio and gives non-scored feedback", () => {
    const unit = {
      ...HAFS_UNITS[0],
      subRules: HAFS_UNITS[0].subRules.map((candidate) => ({ ...candidate })),
    };
    const rule = unit.subRules[0];
    const topicId = getTopicId(unit.id, 0);
    rule.reviewedAudio = "reviewed-makharij-topic.mp3";

    render(
      <LanguageProvider>
        <EarTrainingDrill unit={unit} topicId={topicId} rule={rule} lang="en" />
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByTestId(`button-ear-training-${topicId}`));

    expect(screen.getByTestId(`button-play-ear-training-${topicId}`).textContent).toContain("Play reviewed example");
    expect(screen.getByTestId(`ear-training-${topicId}`)).toBeTruthy();
    fireEvent.click(screen.getByTestId(`button-ear-training-choice-${topicId}`));
    expect(screen.getByTestId(`status-ear-training-${topicId}`).textContent).toContain("That is the rule linked");
    expect(screen.getByTestId(`status-ear-training-${topicId}`).textContent).toContain("Replay whenever you like");
    expect(screen.getByText(/This drill does not record a score/)).toBeTruthy();
    expect(window.localStorage.getItem("qul-learning-progress:practice-coverage-session")).toBeNull();
  });

  it("localizes the unavailable state in Arabic", () => {
    const unit = {
      ...HAFS_UNITS[0],
      subRules: HAFS_UNITS[0].subRules.map((candidate) => ({ ...candidate, reviewedAudio: undefined })),
    };
    const rule = unit.subRules[0];
    const topicId = getTopicId(unit.id, 0);

    render(
      <LanguageProvider>
        <EarTrainingDrill unit={unit} topicId={topicId} rule={rule} lang="ar" />
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByTestId(`button-ear-training-${topicId}`));

    expect(screen.getByTestId(`status-ear-training-unavailable-${topicId}`).textContent)
      .toContain("لا يتوفر تدريب الاستماع");
  });
});
