import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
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

async function nextStep(step: number) {
  fireEvent.click(screen.getByTestId("button-onboarding-next"));
  await screen.findByTestId(`onboarding-step-${step}`);
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.dir = "ltr";
  routing.navigate.mockClear();
});

afterEach(() => cleanup());

describe("four-step QUL onboarding", () => {
  it("saves learning preferences and proceeds to the optional knowledge check", async () => {
    renderOnboarding();
    expect(screen.getByText("Step 1 of 4")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("1");
    expect(screen.getByTestId("img-onboarding-welcome").getAttribute("src")).toContain("onboarding-welcome.webp");
    await nextStep(1);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("2");
    expect(screen.getByTestId("img-onboarding-goal").getAttribute("src")).toContain("onboarding-goal.webp");
    fireEvent.click(screen.getByTestId("option-goal-strengthen"));
    await nextStep(2);
    expect(screen.getByTestId("img-onboarding-script").getAttribute("src")).toContain("onboarding-script.webp");
    fireEvent.click(screen.getByTestId("option-script-readiness-some"));
    await nextStep(3);
    expect(screen.getByTestId("img-onboarding-daily").getAttribute("src")).toContain("onboarding-daily.webp");
    fireEvent.click(screen.getByTestId("option-daily-goal-2"));
    fireEvent.click(screen.getByTestId("button-onboarding-next"));

    expect(routing.navigate).toHaveBeenCalledWith("/assessment");
    const saved = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
    expect(saved.goal).toBe("strengthen");
    expect(saved.scriptReadiness).toBe("some");
    expect(saved.dailyGoalTopics).toBe(2);
    expect(saved.completed).toBe(false);
  });

  it("lets the learner skip setup without marking the guest session complete", () => {
    renderOnboarding();
    fireEvent.click(screen.getByTestId("button-onboarding-skip"));
    expect(routing.navigate).toHaveBeenCalledWith("/assessment?skipped=1");
    expect(JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}").completed).not.toBe(true);
  });

  it("keeps Arabic script comfort optional and follows RTL", async () => {
    window.localStorage.setItem("qul_lang", "ar");
    renderOnboarding();

    expect(screen.getByText("الخطوة 1 من ٤")).toBeTruthy();
    await nextStep(1);
    await nextStep(2);
    expect(screen.getByText("ما مدى ارتياحك لقراءة النص العربي؟")).toBeTruthy();
    fireEvent.click(screen.getByTestId("option-script-readiness-learning"));
    await waitFor(() => expect(document.documentElement.dir).toBe("rtl"));
    expect(JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}").scriptReadiness).toBe("learning");
  });
});
