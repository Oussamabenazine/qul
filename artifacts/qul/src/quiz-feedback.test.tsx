import type { AnchorHTMLAttributes } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { TOPIC_QUIZ_QUESTIONS } from "./data/topic-quiz-questions";
import QuizPage from "./pages/quiz";

const router = vi.hoisted(() => ({
  search: "?mode=topic&unit=makharij&topic=makharij-topic-1",
  navigate: vi.fn(),
}));

vi.mock("wouter", () => ({
  useSearch: () => router.search,
  useLocation: () => ["/quiz", router.navigate],
  Link: (props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a {...props} />,
}));

vi.mock("@/hooks/use-session", () => ({
  useSessionId: () => "quiz-feedback-session",
}));

afterEach(() => {
  cleanup();
  router.search = "?mode=topic&unit=makharij&topic=makharij-topic-1";
  vi.useRealTimers();
});

function renderQuiz() {
  return render(
    <LanguageProvider>
      <QuizPage />
    </LanguageProvider>,
  );
}

describe("quiz answer feedback", () => {
  const question = TOPIC_QUIZ_QUESTIONS.find(
    (candidate) => candidate.unitId === "makharij" && candidate.topicId === "makharij-topic-1",
  );

  if (!question) throw new Error("Missing articulation topic quiz question.");

  it("shows distinct semantic states and an icon for a wrong answer", () => {
    const wrong = question.options.find((option) => option.id !== question.correctId);
    if (!wrong) throw new Error("Missing quiz distractor.");

    renderQuiz();
    fireEvent.click(screen.getByTestId(`quiz-option-${question.id}-${wrong.id}`));

    const wrongButton = screen.getByTestId(`quiz-option-${question.id}-${wrong.id}`);
    const correctButton = screen.getByTestId(`quiz-option-${question.id}-${question.correctId}`);
    expect(wrongButton.getAttribute("aria-pressed")).toBe("true");
    expect(correctButton.getAttribute("aria-pressed")).toBe("false");
    expect(wrongButton.className).toContain("border-destructive");
    expect(wrongButton.className).toContain("bg-destructive/10");
    expect(wrongButton.querySelector("svg")).toBeTruthy();
    expect(correctButton.className).toContain("border-primary");
    expect(screen.getByTestId("quiz-explanation").className).toContain("border-destructive");
    expect(screen.getByTestId("quiz-explanation").className).toContain("bg-destructive/10");
    expect(screen.getByTestId("quiz-explanation").querySelector("svg")).toBeTruthy();
    expect(screen.getByTestId("quiz-explanation").textContent).toContain("Keep exploring");
    expect(screen.getByTestId("quiz-explanation").getAttribute("aria-live")).toBe("polite");
    expect(screen.getByTestId("quiz-explanation").getAttribute("role")).toBe("status");
    expect(screen.getByTestId("status-quiz-review").textContent).toContain("awaiting qualified teacher review");
    expect(screen.queryByText(/Optional example|Qaf vs. Kaf|ق\s*\/\s*ك/i)).toBeNull();
  });

  it("shows a distinct positive state for a correct answer", () => {
    renderQuiz();
    fireEvent.click(screen.getByTestId(`quiz-option-${question.id}-${question.correctId}`));

    expect(screen.getByTestId(`quiz-option-${question.id}-${question.correctId}`).className).toContain("border-primary");
    expect(screen.getByTestId(`quiz-option-${question.id}-${question.correctId}`).className).toContain("bg-primary/10");
    expect(screen.getByTestId("quiz-explanation").className).toContain("border-primary");
    expect(screen.getByTestId("quiz-explanation").className).toContain("bg-primary/10");
    expect(screen.getByTestId("quiz-explanation").querySelector("svg")).toBeTruthy();
  });

  it.each([
    { focus: "cue", suffix: "formula" },
    { focus: "example", suffix: "example" },
    { focus: "meaning", suffix: "meaning" },
  ])("uses the $focus question focus for a selected topic", ({ focus, suffix }) => {
    router.search = `?mode=mixed&count=1&topics=makharij-topic-1&focus=${focus}&timer=0`;
    renderQuiz();

    expect(screen.getByTestId(`quiz-question-makharij-topic-1-${suffix}`)).toBeTruthy();
    expect(screen.getByText("Question 1 of 1")).toBeTruthy();
  });

  it("starts a newly selected timer without expiring it during setup navigation", () => {
    vi.useFakeTimers();
    router.search = "";
    const view = renderQuiz();

    router.search = "?mode=mixed&count=1&topics=makharij-topic-1&focus=cue&timer=15";
    view.rerender(
      <LanguageProvider>
        <QuizPage />
      </LanguageProvider>,
    );

    expect(screen.getByText("15 seconds left")).toBeTruthy();
    expect(screen.queryByTestId("quiz-time-expired")).toBeNull();
  });

  it("ends an optional timer without pretending the unanswered question was a pronunciation error", async () => {
    router.search = "?mode=mixed&count=1&topics=makharij-topic-1&focus=cue&timer=15";
    vi.useFakeTimers();
    renderQuiz();

    for (let second = 0; second < 15; second += 1) {
      await act(async () => {
        vi.advanceTimersByTime(1000);
      });
    }

    expect(screen.getByTestId("quiz-time-expired").textContent).toContain("This question is unanswered");
    expect(screen.getByTestId("button-quiz-next")).toBeTruthy();
    expect(screen.queryByTestId("quiz-explanation")).toBeNull();
  });
});
