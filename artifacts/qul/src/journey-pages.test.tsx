import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { QUIZ_QUESTIONS } from "./data/quiz-questions";
import AssessmentPage from "./pages/assessment";
import HelpPage from "./pages/help";
import HomePage from "./pages/home";
import IdentityPage from "./pages/identity";

const router = vi.hoisted(() => ({
  location: "/",
  navigate: vi.fn(),
}));

vi.mock("wouter", async (importOriginal) => {
  const actual = await importOriginal<typeof import("wouter")>();
  return {
    ...actual,
    useLocation: () => [router.location, (path: string) => {
      router.location = path;
      router.navigate(path);
    }],
    Link: (props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a {...props} />,
  };
});

vi.mock("@/hooks/use-session", () => ({
  useSessionId: () => "journey-session",
}));

vi.mock("@workspace/api-client-react", () => ({
  useGetProgress: () => ({ data: { totalAttempts: 0 }, isLoading: false, isError: false }),
  getGetProgressQueryKey: () => ["progress"],
}));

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

function renderPage(page: ReactNode) {
  return render(<LanguageProvider>{page}</LanguageProvider>);
}

beforeEach(() => {
  window.localStorage.clear();
  router.location = "/";
  router.navigate.mockClear();
  document.documentElement.dir = "ltr";
});

afterEach(() => cleanup());

describe("first visit and help journey", () => {
  it("keeps the starter check optional and suggests the first missed chapter", async () => {
    renderPage(<AssessmentPage />);
    const assessmentUnits = ["makharij", "nun-sakinah", "mudud", "tafkhim", "waqf"];

    for (const [index, unitId] of assessmentUnits.entries()) {
      const question = QUIZ_QUESTIONS.find((candidate) => candidate.unitId === unitId && !candidate.audioFile);
      if (!question) throw new Error(`Missing theory question for ${unitId}`);
      const optionId = index === 0
        ? question.options.find((option) => option.id !== question.correctId)?.id
        : question.correctId;
      if (!optionId) throw new Error(`Missing answer option for ${question.id}`);
      fireEvent.click(screen.getByTestId(`button-assessment-${question.id}-${optionId}`));
      fireEvent.click(screen.getByTestId("button-assessment-next"));
    }

    expect(await screen.findByTestId("assessment-result")).toBeTruthy();
    expect(JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}").suggestedChapter).toBe("makharij");
    expect(JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}").completed).toBe(false);
  });

  it("can skip the theory check and reach the guest choice", () => {
    renderPage(<AssessmentPage />);
    fireEvent.click(screen.getByTestId("button-assessment-skip"));
    expect(router.navigate).toHaveBeenCalledWith("/identity?assessment=skipped");
  });

  it("keeps Quran ID visibly planned and guest access functional", () => {
    renderPage(<IdentityPage />);
    expect(screen.getByTestId("button-quran-id-planned").hasAttribute("disabled")).toBe(true);
    fireEvent.click(screen.getByTestId("button-continue-guest"));

    const saved = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
    expect(saved.completed).toBe(true);
    expect(saved.accountChoice).toBe("guest");
    expect(saved.tourPending).toBe(true);
    expect(router.navigate).toHaveBeenCalledWith("/");
  });

  it("shows the first-use tour once and keeps a replay link in Help", async () => {
    window.localStorage.setItem("qul-onboarding", JSON.stringify({
      completed: true,
      goal: "foundations",
      familiarity: "new",
      scriptReadiness: "comfortable",
      dailyGoalTopics: 1,
      selectedChapter: null,
      suggestedChapter: null,
      accountChoice: "guest",
      tourPending: true,
      chapterChecks: {},
    }));
    renderPage(<HomePage />);
    expect(await screen.findByTestId("dialog-guided-tour")).toBeTruthy();
    fireEvent.click(screen.getByTestId("button-tour-skip"));
    await waitFor(() => expect(screen.queryByTestId("dialog-guided-tour")).toBeNull());
    expect(JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}").tourPending).toBe(false);

    cleanup();
    renderPage(<HelpPage />);
    expect(screen.getByTestId("button-replay-tour").getAttribute("href")).toBe("/?tour=1");
    expect(screen.getByText("Frequently asked questions")).toBeTruthy();
  });
});
