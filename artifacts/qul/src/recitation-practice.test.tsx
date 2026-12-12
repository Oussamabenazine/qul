import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { RecitationPractice } from "@/components/recitation-practice";
import type { RecorderStatus } from "@workspace/qul-design-system/components/recorder";

vi.mock("@workspace/qul-design-system/components/recorder", () => ({
  Recorder: ({
    onRecorded,
    onStateChange,
  }: {
    onRecorded?: (has: boolean) => void;
    onStateChange?: (state: RecorderStatus) => void;
  }) => (
    <div data-testid="mock-recorder">
      <button type="button" data-testid="mock-start-recording" onClick={() => onStateChange?.("recording")}>Start</button>
      <button
        type="button"
        data-testid="mock-finish-recording"
        onClick={() => {
          onStateChange?.("ready");
          onRecorded?.(true);
        }}
      >
        Finish
      </button>
    </div>
  ),
}));

vi.mock("@/components/rating", () => ({
  RatingBar: () => <div data-testid="rating-bar" />,
}));

afterEach(cleanup);

function renderPractice(ui?: ReactNode) {
  return render(
    <LanguageProvider>
      {ui ?? (
        <RecitationPractice
          resetKey="topic-one"
          sessionId="session-one"
          drillType="quran_example"
          itemKey="topic-one"
          arabicText="نُوحِيهَا"
          hasModelAudio={false}
        />
      )}
    </LanguageProvider>,
  );
}

describe("recitation and reflection flow", () => {
  it("keeps recording, self-check instructions, and reflection in one clear component", () => {
    renderPractice();

    expect(screen.getByTestId("recitation-practice")).toBeTruthy();
    expect(screen.getByText(/QUL does not automatically listen to or score your pronunciation/)).toBeTruthy();
    expect(screen.queryByTestId("rating-bar")).toBeNull();

    fireEvent.click(screen.getByTestId("button-mark-self-recited"));
    expect(screen.getByTestId("recitation-reflection")).toBeTruthy();
    expect(screen.getByTestId("rating-bar")).toBeTruthy();
  });

  it("reveals self-reflection after a local recording stops and hides it while recording", () => {
    renderPractice();

    fireEvent.click(screen.getByTestId("mock-start-recording"));
    expect(screen.queryByTestId("button-mark-self-recited")).toBeNull();
    expect(screen.queryByTestId("rating-bar")).toBeNull();

    fireEvent.click(screen.getByTestId("mock-finish-recording"));
    expect(screen.getByTestId("rating-bar")).toBeTruthy();
  });
});
