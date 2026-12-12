import type { AnchorHTMLAttributes } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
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
});
