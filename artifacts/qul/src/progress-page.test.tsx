import type { AnchorHTMLAttributes } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { markTopicLearned, recordLearningQuizAttempt } from "./lib/learning-progress";
import ProgressPage from "./pages/progress";

vi.mock("wouter", () => ({
  Link: (props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a {...props} />,
}));

vi.mock("@/hooks/use-session", () => ({
  useSessionId: () => "progress-page-session",
}));

vi.mock("@workspace/api-client-react", () => ({
  useGetProgress: () => ({
    data: { totalAttempts: 0, chapterProgress: [] },
    isLoading: false,
    isError: false,
    refetch: vi.fn(),
  }),
  getGetProgressQueryKey: () => ["progress"],
}));

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

describe("Progress page", () => {
  it("keeps learning history while omitting reset and pair-specific controls", () => {
    markTopicLearned("progress-page-session", "makharij", "makharij-topic-1");
    recordLearningQuizAttempt("progress-page-session", {
      mode: "topic",
      unitIds: ["makharij"],
      topicId: "makharij-topic-1",
      score: 2,
      total: 3,
    });

    render(
      <LanguageProvider>
        <ProgressPage />
      </LanguageProvider>,
    );

    expect(screen.getByTestId("card-progress-summary-Topics reviewed").textContent).toContain("1");
    expect(screen.getByText("Recent quiz attempts")).toBeTruthy();
    expect(screen.queryByTestId("button-reset-progress")).toBeNull();
    expect(screen.queryByText(/optional.*practice|ق \/ ك/i)).toBeNull();
  });
});
