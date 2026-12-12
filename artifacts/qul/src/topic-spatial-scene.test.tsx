import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TopicSpatialScene } from "@/components/topic-spatial-scene";

const rendererTestState = vi.hoisted(() => ({ fail: false, groupChildCount: 0 }));

vi.mock("three", async (importOriginal) => {
  const actual = await importOriginal<typeof import("three")>();
  class TestRenderer {
    domElement = document.createElement("canvas");
    constructor() {
      if (rendererTestState.fail) throw new Error("WebGL is unavailable in this test.");
    }
    setPixelRatio() {}
    setSize() {}
    render(scene: { children: Array<{ type: string; children: unknown[] }> }) {
      rendererTestState.groupChildCount = scene.children.find((child) => child.type === "Group")?.children.length ?? 0;
    }
    dispose() {}
  }
  return { ...actual, WebGLRenderer: TestRenderer };
});

class TestResizeObserver implements ResizeObserver {
  constructor(_callback: ResizeObserverCallback) {}
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  rendererTestState.fail = false;
  rendererTestState.groupChildCount = 0;
  globalThis.ResizeObserver = TestResizeObserver;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    width: 400,
    height: 240,
    top: 0,
    right: 400,
    bottom: 240,
    left: 0,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("topic-specific Three.js scenes", () => {
  it.each(["vowel-space", "throat", "tongue", "lips-nasal", "elevation"] as const)("builds real Three.js geometry for %s", async (kind) => {
    render(<TopicSpatialScene kind={kind} lang="en" />);
    await waitFor(() => expect(screen.getByTestId(`scene-canvas-${kind}`)).toBeTruthy());
    expect(rendererTestState.groupChildCount).toBeGreaterThan(0);
  });

  it("renders a real topic scene with accessible view controls and reset", async () => {
    render(
      <TopicSpatialScene
        kind="throat"
        lang="en"
        title={{ en: "Throat positions", ar: "مواضع الحلق" }}
        description={{ en: "Three broad depth markers.", ar: "ثلاث علامات عامة للعمق." }}
      />,
    );

    await waitFor(() => expect(screen.getByTestId("scene-canvas-throat")).toBeTruthy());
    const horizontal = screen.getByRole("slider", { name: "Rotate the model left or right" });
    fireEvent.keyDown(horizontal, { key: "ArrowRight" });
    expect(screen.getByText(/Horizontal: 1°/)).toBeTruthy();

    fireEvent.click(screen.getByTestId("button-scene-reset-throat"));
    expect(screen.getByText(/Horizontal: 0°/)).toBeTruthy();
    expect(screen.getByText("Three broad depth markers.")).toBeTruthy();
    expect(screen.getByTestId("scene-key-throat").textContent).toContain("Deep throat");
    expect(screen.getByTestId("scene-control-note").textContent).toContain("numbers match the highlighted points");
  });

  it("localizes scene labels and keeps the Arabic teaching description", async () => {
    render(
      <TopicSpatialScene
        kind="elevation"
        lang="ar"
        title={{ en: "Tongue elevation", ar: "ارتفاع اللسان" }}
        description={{ en: "A low-to-high articulation cue.", ar: "إشارة إلى ارتفاع موضع اللسان." }}
      />,
    );

    await waitFor(() => expect(screen.getByTestId("scene-canvas-elevation")).toBeTruthy());
    expect(screen.getByTestId("topic-spatial-scene-elevation").getAttribute("dir")).toBe("rtl");
    expect(screen.getByRole("slider", { name: "تدوير النموذج يمينًا ويسارًا" })).toBeTruthy();
    expect(screen.getByText("إشارة إلى ارتفاع موضع اللسان.")).toBeTruthy();
  });

  it("falls back to an accessible topic-specific diagram when WebGL is unavailable", async () => {
    rendererTestState.fail = true;
    render(
      <TopicSpatialScene
        kind="tongue"
        lang="en"
        title={{ en: "Tongue positions", ar: "مواضع اللسان" }}
        description={{ en: "Broad contact cues.", ar: "علامات عامة للمواضع." }}
      />,
    );

    await waitFor(() => expect(screen.getByTestId("scene-fallback-tongue")).toBeTruthy());
    expect(screen.getByRole("status").textContent).toContain("Three-dimensional viewing is unavailable");
    expect(screen.getByText("Broad contact cues.")).toBeTruthy();
    expect(screen.queryByTestId("slider-scene-horizontal-tongue")).toBeNull();
  });
});
