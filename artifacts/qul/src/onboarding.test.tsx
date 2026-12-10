import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { HAFS_UNITS } from "./data/hafs-curriculum";
import { QUIZ_QUESTIONS } from "./data/quiz-questions";
import { ThemeProvider } from "./lib/theme";
import OnboardingPage from "./pages/onboarding";
import SettingsPage from "./pages/settings";

vi.mock("wouter", async (importOriginal) => {
  const actual = await importOriginal<typeof import("wouter")>();
  return {
    ...actual,
    useLocation: () => ["/onboarding", vi.fn()],
  };
});

function renderOnboarding() {
  return render(
    <LanguageProvider>
      <OnboardingPage />
    </LanguageProvider>,
  );
}

function renderSettings() {
  return render(
    <LanguageProvider>
      <ThemeProvider>
        <SettingsPage />
      </ThemeProvider>
    </LanguageProvider>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe("onboarding theory check", () => {
  it("offers an adaptive follow-up after a correct baseline and saves only a provisional local signal", () => {
    renderOnboarding();
    fireEvent.click(screen.getByTestId("button-placement-all-chapters"));

    const questions = QUIZ_QUESTIONS.filter(
      (question) => question.unitId === "makharij" && !question.audioFile,
    );
    const [baseline, followUp] = questions;
    if (!baseline || !followUp) throw new Error("Makharij placement questions are required.");

    fireEvent.click(
      screen.getByTestId(`button-placement-${baseline.id}-${baseline.correctId}`),
    );
    expect(screen.getByText(followUp.promptEn)).toBeTruthy();

    fireEvent.click(
      screen.getByTestId(`button-placement-${followUp.id}-${followUp.correctId}`),
    );
    expect(screen.getByTestId("button-placement-next-chapter")).toBeTruthy();

    const saved = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
    expect(saved.chapterChecks.makharij).toEqual({
      baseline: "correct",
      followUp: "correct",
      suggestion: "ready-to-practice",
    });
    expect(window.localStorage.getItem("qul_session_id")).toBeNull();
  });

  it("does not offer a follow-up after an incorrect baseline answer", () => {
    renderOnboarding();
    fireEvent.click(screen.getByTestId("button-placement-all-chapters"));

    const baseline = QUIZ_QUESTIONS.find(
      (question) => question.unitId === "makharij" && !question.audioFile,
    );
    if (!baseline) throw new Error("A Makharij baseline question is required.");
    const incorrectOption = baseline.options.find(
      (option) => option.id !== baseline.correctId,
    );
    if (!incorrectOption) throw new Error("A wrong answer option is required.");

    fireEvent.click(
      screen.getByTestId(`button-placement-${baseline.id}-${incorrectOption.id}`),
    );
    expect(screen.getByTestId("button-placement-next-chapter")).toBeTruthy();
    const followUp = QUIZ_QUESTIONS.find(
      (question) => question.unitId === "makharij" && question.id !== baseline.id && !question.audioFile,
    );
    if (!followUp) throw new Error("A Makharij follow-up question is required.");
    expect(screen.queryByText(followUp.promptEn)).toBeNull();

    const saved = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
    expect(saved.chapterChecks.makharij.suggestion).toBe("review");
  });

  it("scans all nine chapters and shows chapter suggestions without a grade", () => {
    renderOnboarding();
    fireEvent.click(screen.getByTestId("button-placement-all-chapters"));

    for (const [index, unit] of HAFS_UNITS.entries()) {
      const baseline = QUIZ_QUESTIONS.find(
        (question) => question.unitId === unit.id && !question.audioFile,
      );
      if (!baseline) throw new Error(`A baseline question is required for ${unit.id}.`);
      const incorrectOption = baseline.options.find(
        (option) => option.id !== baseline.correctId,
      );
      if (!incorrectOption) throw new Error(`A wrong answer is required for ${unit.id}.`);

      fireEvent.click(
        screen.getByTestId(`button-placement-${baseline.id}-${incorrectOption.id}`),
      );
      fireEvent.click(screen.getByTestId("button-placement-next-chapter"));
      if (index < HAFS_UNITS.length - 1) {
        expect(screen.getByTestId("placement-chapter-progress").textContent).toContain(
          String(Number(unit.number) + 1),
        );
      }
    }

    expect(screen.getByText("Your chapter suggestions")).toBeTruthy();
    expect(screen.getByText(/Stopping & Starting/)).toBeTruthy();
    expect(screen.queryByText(/overall score/i)).toBeNull();
  });

  it("keeps connection previews in guest mode and switches the settings direction with Arabic", async () => {
    renderSettings();
    fireEvent.click(screen.getByTestId("option-language-ar"));
    await waitFor(() => expect(document.documentElement.dir).toBe("rtl"));
    expect(window.localStorage.getItem("qul_lang")).toBe("ar");

    fireEvent.click(screen.getByTestId("option-theme-dark"));
    expect(window.localStorage.getItem("qul-theme")).toBe("dark");

    fireEvent.click(screen.getByTestId("button-preview-quran-id"));
    expect(screen.getByText("الاتصال بخدمة Quran ID غير متاح بعد.")).toBeTruthy();
    expect(screen.getByRole("dialog").getAttribute("dir")).toBe("rtl");
    expect(screen.getByTestId("status-guest-active")).toBeTruthy();
    expect(window.localStorage.getItem("qul-onboarding")).toBeNull();
  });
});
