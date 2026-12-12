import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Router, useLocation } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { TooltipProvider } from "@workspace/qul-design-system/components/ui/tooltip";
import { Shell } from "./shell";
import { LanguageProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

function TourTargets() {
  const [location] = useLocation();
  const path = location.split("?")[0];
  const target = path === "/lesson"
    ? "lesson-topic-list"
    : path === "/practice"
      ? "practice-topic-selection"
      : path === "/quiz"
        ? "quiz-scope"
        : path === "/progress"
          ? "chapter-progress-heading"
          : "home-next-step";
  return <div id={target} data-testid={`tour-target-${target}`}>{path}</div>;
}

function renderShell(path = "/") {
  const { hook } = memoryLocation({ path });
  return render(
    <Router hook={hook}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Shell><TourTargets /></Shell>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </Router>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  window.localStorage.setItem("qul-onboarding", JSON.stringify({
    completed: true,
    tourPending: true,
    dailyGoalTopics: 1,
  }));
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => cleanup());

describe("QUL shell navigation and guided tour", () => {
  it("provides a keyboard skip link and a focusable main landmark", () => {
    renderShell();
    const skipLink = screen.getByTestId("link-skip-to-main");
    const main = screen.getByTestId("main-content");

    expect(skipLink.getAttribute("href")).toBe("#main-content");
    expect(main.id).toBe("main-content");
    expect(main.getAttribute("tabindex")).toBe("-1");
    expect(document.activeElement).not.toBe(main);
  });

  it("keeps learning destinations in Learn, Quiz, Practice order on desktop and mobile", () => {
    renderShell();
    const expected = ["home", "lesson", "quiz", "practice", "progress"];
    expect(expected.map((key) => screen.getByTestId(`link-nav-${key}`).getAttribute("href"))).toEqual([
      "/", "/lesson", "/quiz", "/practice", "/progress",
    ]);
    expect(expected.map((key) => screen.getByTestId(`link-tab-${key}`).getAttribute("href"))).toEqual([
      "/", "/lesson", "/quiz", "/practice", "/progress",
    ]);
    expect(expected.map((key) => screen.getByTestId(`link-nav-${key}`).textContent?.trim())).toEqual([
      "Home", "Learn", "Quiz", "Practice", "Progress",
    ]);
    expect(expected.map((key) => screen.getByTestId(`link-tab-${key}`).textContent?.trim().replace(/\s+/g, " "))).toEqual([
      "Home", "Learn", "Quiz", "Practice", "Progress",
    ]);
    const logo = screen.getByTestId("link-logo");
    const mainNavigation = screen.getByRole("navigation", { name: "Main navigation" });
    const appControls = screen.getByRole("group", { name: "App controls" });
    const header = logo.closest("header");
    expect(header?.contains(mainNavigation)).toBe(true);
    expect(logo.compareDocumentPosition(mainNavigation) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(mainNavigation.compareDocumentPosition(appControls) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(mainNavigation.className).toContain("md:flex");
    expect(mainNavigation.className).toContain("flex-1");
    const headerControls = [
      "button-language-toggle",
      "button-theme-toggle",
      "link-settings-header",
      "link-help-header",
    ].map((testId) => screen.getByTestId(testId));
    expect(new Set(headerControls.map((control) => control.className)).size).toBe(1);
  });

  it("uses one icon-only language control with an accessible action name", () => {
    renderShell();
    const languageToggle = screen.getByTestId("button-language-toggle");
    expect(languageToggle.textContent).toBe("");
    expect(languageToggle.getAttribute("aria-label")).toBe("Switch language to Arabic");

    fireEvent.click(languageToggle);
    expect(screen.getByTestId("button-language-toggle").getAttribute("aria-label")).toBe("التبديل إلى الإنجليزية");
  });

  it("starts once and moves the guided tour across real routes with an identified target", async () => {
    renderShell();
    expect(await screen.findByTestId("dialog-guided-tour")).toBeTruthy();
    expect(screen.getByTestId("tour-target-home-next-step").classList.contains("ring-primary")).toBe(true);

    fireEvent.click(screen.getByTestId("button-tour-next"));
    await waitFor(() => expect(screen.getByTestId("tour-target-lesson-topic-list").textContent).toBe("/lesson"));
    expect(document.activeElement).toBe(screen.getByTestId("main-content"));
    expect(screen.getByTestId("tour-target-lesson-topic-list").classList.contains("ring-primary")).toBe(true);

    fireEvent.click(screen.getByTestId("button-tour-next"));
    await waitFor(() => expect(screen.getByTestId("tour-target-practice-topic-selection").textContent).toBe("/practice"));
    expect(screen.getByText(/No quiz is required/)).toBeTruthy();

    fireEvent.click(screen.getByTestId("button-tour-next"));
    await waitFor(() => expect(screen.getByTestId("tour-target-quiz-scope").textContent).toBe("/quiz"));
    fireEvent.click(screen.getByTestId("button-tour-next"));
    await waitFor(() => expect(screen.getByTestId("tour-target-chapter-progress-heading").textContent).toBe("/progress"));
    fireEvent.click(screen.getByTestId("button-tour-back"));
    await waitFor(() => expect(screen.getByTestId("tour-target-quiz-scope").textContent).toBe("/quiz"));

    fireEvent.click(screen.getByTestId("button-tour-skip"));
    await waitFor(() => expect(screen.queryByTestId("dialog-guided-tour")).toBeNull());
    expect(JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}").tourPending).toBe(false);
  });
});
