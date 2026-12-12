import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Route, Router, Switch, useLocation } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { TooltipProvider } from "@workspace/qul-design-system/components/ui/tooltip";
import { Shell } from "@/components/shell";
import { LanguageProvider } from "@/lib/i18n";
import { consumeSettingsReturnPath, rememberSettingsReturnPath } from "@/lib/settings-navigation";
import { ThemeProvider } from "@/lib/theme";
import HomePage from "./home";
import SettingsPage from "./settings";

function CurrentRoute() {
  const [location] = useLocation();
  return <div data-testid="current-route">{location}</div>;
}

function TestRoutes() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/settings" component={SettingsPage} />
      <Route component={CurrentRoute} />
    </Switch>
  );
}

function renderSettings(path = "/settings") {
  const { hook } = memoryLocation({ path });
  return render(
    <Router hook={hook}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Shell><TestRoutes /></Shell>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </Router>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.localStorage.setItem("qul-onboarding", JSON.stringify({
    completed: true,
    tourPending: false,
    dailyGoalTopics: 1,
  }));
  document.documentElement.classList.remove("dark");
  document.documentElement.dir = "ltr";
  document.documentElement.lang = "en";
});

afterEach(() => cleanup());

describe("Settings navigation and shared header controls", () => {
  it("returns to the exact app route that opened Settings", async () => {
    const previousPath = "/lesson";
    renderSettings(previousPath);

    fireEvent.click(screen.getByTestId("link-settings-header"));
    expect(await screen.findByTestId("settings-page")).toBeTruthy();
    expect(screen.getByTestId("link-settings-header").getAttribute("aria-current")).toBe("page");
    fireEvent.click(screen.getByTestId("link-settings-header"));

    fireEvent.click(screen.getByTestId("button-settings-back"));
    await waitFor(() => expect(screen.getByTestId("current-route").textContent).toBe(previousPath));
  });

  it("returns Home to the page that opened Settings from the daily-goal shortcut", async () => {
    renderSettings("/");

    fireEvent.click(screen.getByTestId("link-home-settings"));
    expect(await screen.findByTestId("settings-page")).toBeTruthy();
    fireEvent.click(screen.getByTestId("button-settings-back"));
    expect(await screen.findByTestId("button-home-resume")).toBeTruthy();
  });

  it("preserves a learning destination’s query parameters when preparing Settings navigation", () => {
    const previousPath = "/lesson?unit=makharij&topic=makharij-topic-1";
    rememberSettingsReturnPath(previousPath);
    expect(consumeSettingsReturnPath()).toBe(previousPath);
  });

  it("returns to Home when Settings opens directly without an in-app return path", async () => {
    renderSettings("/settings");

    fireEvent.click(screen.getByTestId("button-settings-back"));
    expect(await screen.findByTestId("button-home-resume")).toBeTruthy();
  });

  it("keeps language, theme, and daily-goal controls synchronized with the header", async () => {
    renderSettings();

    fireEvent.click(screen.getByTestId("option-language-ar"));
    await waitFor(() => expect(screen.getByTestId("settings-page").getAttribute("dir")).toBe("rtl"));
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
    expect(screen.getByTestId("link-settings-header").getAttribute("aria-current")).toBe("page");

    fireEvent.click(screen.getByTestId("option-theme-dark"));
    await waitFor(() => expect(document.documentElement.classList.contains("dark")).toBe(true));
    expect(window.localStorage.getItem("qul-theme")).toBe("dark");
    expect(screen.getByTestId("button-theme-toggle").getAttribute("aria-label")).toBe("التبديل إلى الوضع الفاتح");
    fireEvent.click(screen.getByTestId("button-theme-toggle"));
    await waitFor(() => expect(document.documentElement.classList.contains("dark")).toBe(false));

    fireEvent.click(screen.getByTestId("button-language-toggle"));
    await waitFor(() => expect(screen.getByTestId("settings-page").getAttribute("dir")).toBe("ltr"));

    fireEvent.click(screen.getByTestId("option-settings-goal-3"));
    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem("qul-onboarding") ?? "{}");
      expect(saved.dailyGoalTopics).toBe(3);
    });
  });

  it("keeps header controls accessible and the desktop/mobile navigation structures present", () => {
    renderSettings();

    const controls = [
      "button-language-toggle",
      "button-theme-toggle",
      "link-settings-header",
      "link-help-header",
    ].map((testId) => screen.getByTestId(testId));

    for (const control of controls) {
      expect(control.getAttribute("aria-label")).toBeTruthy();
      expect(control.className).toContain("min-h-11");
      expect(control.className).toContain("min-w-11");
    }

    expect(screen.getByRole("navigation", { name: "Main navigation" }).className).toContain("md:flex");
    expect(screen.getByRole("navigation", { name: "Bottom navigation" }).className).toContain("md:hidden");
    expect(screen.getByRole("group", { name: "App controls" }).className).toContain("rounded-full");
  });

  it("keeps Settings available before account choice without showing learning navigation", () => {
    window.localStorage.setItem("qul-onboarding", JSON.stringify({ completed: false, tourPending: false }));
    renderSettings("/settings");

    expect(screen.getByTestId("settings-page")).toBeTruthy();
    expect(screen.getByTestId("link-settings-header")).toBeTruthy();
    expect(screen.queryByTestId("link-help-header")).toBeNull();
    expect(screen.getByRole("navigation", { name: "Main navigation" }).className).toContain("md:hidden");
    expect(screen.getByRole("navigation", { name: "Bottom navigation" }).className).toContain("hidden");
  });
});
