import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MixedReviewSetup, type MixedReviewSettings } from "@/components/mixed-review-setup";

afterEach(cleanup);

describe("mixed review setup", () => {
  it("starts a short random set without requiring configuration", () => {
    const onStart = vi.fn();
    render(<MixedReviewSetup lang="en" onStart={onStart} />);

    fireEvent.click(screen.getByTestId("button-start-quick-mixed-review"));

    expect(onStart).toHaveBeenCalledWith({
      topicIds: null,
      questionCount: 5,
      focus: "random",
      timerSeconds: 0,
    } satisfies MixedReviewSettings);
  });

  it("lets learners choose a topic set and timer, then starts only that selection", () => {
    const onStart = vi.fn();
    render(<MixedReviewSetup lang="en" onStart={onStart} />);

    fireEvent.click(screen.getByTestId("button-customize-mixed-review"));
    fireEvent.click(screen.getByRole("radio", { name: "Choose topics myself" }));
    fireEvent.click(screen.getByRole("button", { name: /Articulation Points/ }));
    fireEvent.click(screen.getByTestId("checkbox-mixed-topic-makharij-topic-1"));
    fireEvent.click(screen.getByTestId("select-mixed-review-focus"));
    fireEvent.click(screen.getByRole("option", { name: "Recognize the example" }));
    fireEvent.click(screen.getByRole("radio", { name: "15 seconds" }));
    fireEvent.click(screen.getByTestId("button-start-custom-mixed-review"));

    expect(onStart).toHaveBeenCalledWith({
      topicIds: ["makharij-topic-1"],
      questionCount: 1,
      focus: "example",
      timerSeconds: 15,
    });
  });
});
