import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { HAFS_UNITS } from "./data/hafs-curriculum";
import { QUIZ_QUESTIONS } from "./data/quiz-questions";
import OnboardingPage from "./pages/onboarding";

const routing = vi.hoisted(() => ({ navigate: vi.fn() }));

vi.mock("wouter", async (importOriginal) => {
  const actual = await importOriginal<typeof import("wouter")>();
  return {
    ...actual,
    useLocation: () => ["/onboarding", routing.navigate],
    Link: (props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a {...props} />,
  };
});

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children: ReactNode }) => <>{children}</>,
  useReducedMotion: () => false,
  motion: {
    div: ({
      children,
      initial: _initial,
      animate: _animate,
      exit: _exit,
      transition: _transition,
      ...props
    }: HTMLAttributes<HTMLDivElement> & {
      initial?: unknown;
      animate?: unknown;
      exit?: unknown;
      transition?: unknown;
    }) => <div {...props}>{children}</div>,
  },
}));

function renderOnboarding() {
  return render(
    <LanguageProvider>
      <OnboardingPage />
    </LanguageProvider>,
  );
}

async function nextStep(index: number) {
  fireEvent.click(screen.getByTestId("button-onboarding-next"));
  await screen.findByTestId(`onboarding-step-${index}`);
}

async function goToChapterStep() {
  await nextStep(1);
  fireEvent.click(screen.getByTestId("option-goal-chapter"));
  await nextStep(2);
  fireEvent.click(screen.getByTestId("option-familiarity-some-rules"));
  await nextStep(3);
}

async function chooseMakharij() {
  fireEvent.click(screen.getByTestId("select-onboarding-chapter"));
  fireEvent.click(await screen.findByRole("option", { name: /Articulation Points/ }));
}

async function startSelectedChapterCheck() {
  await goToChapterStep();
  await chooseMakharij();
  fireEvent.click(screen.getByTestId("button-onboarding-next"));
  fireEvent.click(screen.getByTestId("button-placement-selected-chapter"));
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.dir = "ltr";
  HTMLElement.prototype.scrollIntoView = vi.fn();
  routing.navigate.mockClear();
});

afterEach(() => {
  cleanup();
});

describe("progressive QUL onboarding", () => {
  it("moves one step at a time and keeps preferences when navigating back", async () => {
    renderOnboarding();
    expect(screen.getByTestId("onboarding-step-count").textContent).toBe("Step 1 of 7");
    expect(screen.queryByTestId("option-goal-foundations")).toBeNull();

    await nextStep(1);
    fireEvent.click(screen.getByTestId("option-goal-strengthen"));
    await nextStep(2);
    fireEvent.click(screen.getByTestId("option-familiarity-reviewing"));
    fireEvent.click(screen.getByTestId("option-script-readiness-some"));
    await nextStep(3);
    await chooseMakharij();
    await nextStep(4);
    expect(screen.getByTestId("onboarding-step-count").textContent).toBe("Step 5 of 7");

    fireEvent.click(screen.getByTestId("button-onboarding-back"));
    await screen.findByTestId("onboarding-step-3");
    expect(screen.getByTestId("select-onboarding-chapter").textContent).toContain("Articulation Points");
    fireEvent.click(screen.getByTestId("button-onboarding-back"));
    await screen.findByTestId("onboarding-step-2");
    expect(screen.getByTestId("option-familiarity-reviewing").querySelector('[role="radio"]')?.getAttribute("data-state")).toBe("checked");
    fireEvent.click(screen.getByTestId("button-onboarding-back"));
    await screen.findByTestId("onboarding-step-1");
    expect(screen.getByTestId("option-goal-strengthen").querySelector('[role="radio"]')?.getAttribute("data-state")).toBe("checked");

    const saved = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
    expect(saved.goal).toBe("strengthen");
    expect(saved.familiarity).toBe("reviewing");
    expect(saved.scriptReadiness).toBe("some");
    expect(saved.selectedChapter).toBe("makharij");
    expect(saved.completed).toBe(false);
  });

  it("offers a follow-up only after a correct baseline and saves a local suggestion, not an attempt", async () => {
    renderOnboarding();
    await startSelectedChapterCheck();
    const questions = QUIZ_QUESTIONS.filter(
      (question) => question.unitId === "makharij" && !question.audioFile,
    );
    const [baseline, followUp] = questions;
    if (!baseline || !followUp) throw new Error("Makharij placement questions are required.");

    expect(screen.getByText(baseline.promptEn)).toBeTruthy();
    expect(screen.queryByText(followUp.promptEn)).toBeNull();
    fireEvent.click(screen.getByTestId(`button-placement-${baseline.id}-${baseline.correctId}`));

    expect(screen.getByTestId("button-placement-follow-up")).toBeTruthy();
    expect(screen.queryByText(followUp.promptEn)).toBeNull();
    fireEvent.click(screen.getByTestId("button-placement-follow-up"));
    expect(screen.getByText(followUp.promptEn)).toBeTruthy();

    fireEvent.click(screen.getByTestId(`button-placement-${followUp.id}-${followUp.correctId}`));
    expect(screen.getByTestId("button-placement-finish-selected")).toBeTruthy();
    const saved = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
    expect(saved.chapterChecks.makharij).toEqual({
      baseline: "correct",
      followUp: "correct",
      suggestion: "ready-to-practice",
    });
    expect(window.localStorage.getItem("qul_session_id")).toBeNull();
  });

  it("does not offer a follow-up after an incorrect baseline answer", async () => {
    renderOnboarding();
    await startSelectedChapterCheck();
    const baseline = QUIZ_QUESTIONS.find(
      (question) => question.unitId === "makharij" && !question.audioFile,
    );
    if (!baseline) throw new Error("A Makharij baseline question is required.");
    const incorrectOption = baseline.options.find((option) => option.id !== baseline.correctId);
    if (!incorrectOption) throw new Error("A wrong answer option is required.");
    const followUp = QUIZ_QUESTIONS.find(
      (question) => question.unitId === "makharij" && question.id !== baseline.id && !question.audioFile,
    );
    if (!followUp) throw new Error("A Makharij follow-up question is required.");

    fireEvent.click(screen.getByTestId(`button-placement-${baseline.id}-${incorrectOption.id}`));
    expect(screen.queryByTestId("button-placement-follow-up")).toBeNull();
    expect(screen.queryByText(followUp.promptEn)).toBeNull();
    expect(screen.getByTestId("button-placement-finish-selected")).toBeTruthy();

    const saved = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
    expect(saved.chapterChecks.makharij).toEqual({
      baseline: "needs-review",
      followUp: "not-offered",
      suggestion: "review",
    });
  });

  it("supports a step-by-step check across all nine chapters and summarizes provisional suggestions", async () => {
    renderOnboarding();
    await goToChapterStep();
    await nextStep(4);
    fireEvent.click(screen.getByTestId("button-placement-all-chapters"));

    for (const [index, unit] of HAFS_UNITS.entries()) {
      const baseline = QUIZ_QUESTIONS.find(
        (question) => question.unitId === unit.id && !question.audioFile,
      );
      if (!baseline) throw new Error(`A baseline question is required for ${unit.id}.`);
      const incorrectOption = baseline.options.find((option) => option.id !== baseline.correctId);
      if (!incorrectOption) throw new Error(`A wrong answer is required for ${unit.id}.`);

      expect(screen.getByTestId("placement-chapter-progress").textContent).toContain(
        unit.number,
      );
      fireEvent.click(screen.getByTestId(`button-placement-${baseline.id}-${incorrectOption.id}`));
      fireEvent.click(screen.getByTestId("button-placement-next-chapter"));

      if (index === HAFS_UNITS.length - 1) break;
      expect(screen.getByText(
        QUIZ_QUESTIONS.find((question) => question.unitId === HAFS_UNITS[index + 1].id && !question.audioFile)?.promptEn ?? "",
      )).toBeTruthy();
    }

    expect(screen.getByTestId("onboarding-step-6")).toBeTruthy();
    expect(screen.getByTestId("placement-signal-waqf").textContent).toContain("Review this chapter");
    expect(screen.queryByText(/overall score/i)).toBeNull();
  });

  it("persists completion for both skip and guest continuation", async () => {
    const skipped = renderOnboarding();
    fireEvent.click(screen.getByTestId("button-onboarding-skip"));
    const skipData = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
    expect(skipData.completed).toBe(true);
    expect(routing.navigate).toHaveBeenCalledWith("/");
    skipped.unmount();

    window.localStorage.clear();
    routing.navigate.mockClear();
    renderOnboarding();
    for (let step = 0; step < 4; step += 1) {
      await nextStep(step + 1);
    }
    fireEvent.click(screen.getByTestId("button-placement-skip"));
    expect(screen.getByTestId("link-onboarding-lesson")).toBeTruthy();
    expect(screen.getByTestId("link-onboarding-practice")).toBeTruthy();
    expect(screen.getByTestId("link-onboarding-quiz")).toBeTruthy();
    fireEvent.click(screen.getByTestId("button-onboarding-continue"));

    const continueData = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
    expect(continueData.completed).toBe(true);
    expect(routing.navigate).toHaveBeenCalledWith("/lesson?unit=makharij");
  });

  it("shows Arabic copy and respects right-to-left language state", async () => {
    window.localStorage.setItem("qul_lang", "ar");
    renderOnboarding();

    expect(screen.getByText("اختر نقطة البداية المناسبة")).toBeTruthy();
    await waitFor(() => expect(document.documentElement.dir).toBe("rtl"));
    expect(screen.getByTestId("onboarding-step-count").textContent).toBe("الخطوة 1 من 7");
    await nextStep(1);
    await nextStep(2);
    expect(screen.getByText("ما مدى ارتياحك لقراءة النص العربي؟")).toBeTruthy();
    fireEvent.click(screen.getByTestId("option-script-readiness-learning"));
    expect(screen.getByTestId("script-readiness-note")).toBeTruthy();
  });

  it("does not assume Arabic script literacy and lets learners continue", async () => {
    renderOnboarding();
    await nextStep(1);
    await nextStep(2);

    expect(window.localStorage.getItem("qul-onboarding")).toBeNull();
    fireEvent.click(screen.getByTestId("option-script-readiness-learning"));
    expect(screen.getByTestId("script-readiness-note")).toBeTruthy();
    expect(JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}").scriptReadiness).toBe("learning");

    await nextStep(3);
    expect(screen.getByTestId("onboarding-step-3")).toBeTruthy();
  });
});
