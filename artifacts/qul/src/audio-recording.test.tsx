import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { Recorder } from "@workspace/qul-design-system/components/recorder";
import { AudioButton } from "@workspace/qul-design-system/components/audio-button";
import PracticePage from "./pages/practice";
import { HAFS_UNITS } from "./data/hafs-curriculum";

const router = vi.hoisted(() => ({
  search: "?unit=makharij&topic=makharij-topic-1",
  navigate: vi.fn(),
}));

vi.mock("wouter", () => ({
  useSearch: () => router.search,
  useLocation: () => ["/practice", router.navigate],
  Link: (props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a {...props} />,
}));

vi.mock("@/hooks/use-session", () => ({
  useSessionId: () => "audio-test-session",
}));

vi.mock("@/components/rating", () => ({
  RatingBar: () => null,
}));

type MockAudioInstance = {
  src: string;
  playbackRate: number;
  onended: (() => void) | null;
  play: ReturnType<typeof vi.fn>;
  pause: ReturnType<typeof vi.fn>;
  currentTime: number;
};

const audioInstances: MockAudioInstance[] = [];

class MockAudio {
  src: string;
  playbackRate = 1;
  onended: (() => void) | null = null;
  play = vi.fn(() => Promise.resolve());
  pause = vi.fn();
  currentTime = 0;

  constructor(src: string) {
    this.src = src;
    audioInstances.push(this);
  }
}

type MockStream = {
  getTracks: () => Array<{ stop: ReturnType<typeof vi.fn> }>;
};

const trackStop = vi.fn();
const stream: MockStream = {
  getTracks: () => [{ stop: trackStop }],
};

class MockMediaRecorder {
  static instances: MockMediaRecorder[] = [];
  state: RecordingState = "inactive";
  mimeType = "audio/webm";
  ondataavailable: ((event: BlobEvent) => void) | null = null;
  onstop: (() => void) | null = null;
  start = vi.fn(() => {
    this.state = "recording";
  });
  stop = vi.fn(() => {
    this.state = "inactive";
    this.onstop?.();
  });

  constructor(_stream: MediaStream) {
    MockMediaRecorder.instances.push(this);
  }

  addChunk(data: Blob) {
    this.ondataavailable?.({ data } as BlobEvent);
  }
}

const objectUrl = URL as typeof URL & {
  createObjectURL?: (blob: Blob) => string;
  revokeObjectURL?: (url: string) => void;
};
let originalCreateObjectURL: typeof objectUrl.createObjectURL;
let originalRevokeObjectURL: typeof objectUrl.revokeObjectURL;
let getUserMedia: ReturnType<typeof vi.fn>;

function renderWithLanguage(ui: ReactNode) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}

beforeEach(() => {
  window.localStorage.clear();
  audioInstances.length = 0;
  MockMediaRecorder.instances = [];
  trackStop.mockClear();
  router.search = "?unit=makharij&topic=makharij-topic-1";
  router.navigate.mockClear();

  vi.stubGlobal("Audio", MockAudio);
  vi.stubGlobal("MediaRecorder", MockMediaRecorder);

  getUserMedia = vi.fn().mockResolvedValue(stream);
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: { getUserMedia },
  });

  originalCreateObjectURL = objectUrl.createObjectURL;
  originalRevokeObjectURL = objectUrl.revokeObjectURL;
  objectUrl.createObjectURL = vi.fn(() => "blob:local-recording-1");
  objectUrl.revokeObjectURL = vi.fn();
});

afterEach(() => {
  cleanup();
  if (originalCreateObjectURL) objectUrl.createObjectURL = originalCreateObjectURL;
  else Reflect.deleteProperty(URL, "createObjectURL");
  if (originalRevokeObjectURL) objectUrl.revokeObjectURL = originalRevokeObjectURL;
  else Reflect.deleteProperty(URL, "revokeObjectURL");
  vi.unstubAllGlobals();
});

describe("practice playback", () => {
  it("labels missing chapter audio without playing an unrelated clip", () => {
    router.search = "?unit=makharij&topic=makharij-topic-1";

    renderWithLanguage(<PracticePage />);

    expect(screen.getByTestId("status-model-audio-unavailable-makharij-rule-1").textContent)
      .toContain("No teacher-reviewed recording is available");
    expect(screen.queryByTestId("button-play-model-makharij-rule-1-letter")).toBeNull();
    expect(screen.queryByTestId("button-play-slow-makharij-rule-1-letter")).toBeNull();
    expect(audioInstances).toHaveLength(0);
  });

  it("plays an explicitly linked chapter recording normally and at 0.5×", async () => {
    const subRule = HAFS_UNITS[0].subRules[0];
    const originalAudio = subRule.reviewedAudio;
    subRule.reviewedAudio = "teacher-reviewed-test.mp3";
    router.search = "?unit=makharij&topic=makharij-topic-1";

    try {
      renderWithLanguage(<PracticePage />);
      fireEvent.click(screen.getByTestId("button-play-model-makharij-rule-1-letter"));
      fireEvent.mouseDown(screen.getByTestId("tab-practice-mode-slow"), { button: 0, ctrlKey: false });
      fireEvent.click(await screen.findByTestId("button-play-model-makharij-rule-1-slow"));

      await waitFor(() => expect(audioInstances).toHaveLength(2));
      expect(audioInstances[0].src).toContain("/audio/teacher-reviewed-test.mp3");
      expect(audioInstances[0].playbackRate).toBe(1);
      expect(audioInstances[1].src).toContain("/audio/teacher-reviewed-test.mp3");
      expect(audioInstances[1].playbackRate).toBe(0.5);
      expect(audioInstances[0].play).toHaveBeenCalledOnce();
      expect(audioInstances[1].play).toHaveBeenCalledOnce();
    } finally {
      subRule.reviewedAudio = originalAudio;
    }
  });

  it("opens a focused topic workspace with the five curriculum-wide practice modes", async () => {
    router.search = "?unit=makharij&topic=makharij-topic-1";

    renderWithLanguage(<PracticePage />);

    expect(await screen.findByTestId("tab-practice-mode-letter")).toBeTruthy();
    expect(screen.getByTestId("tab-practice-mode-slow")).toBeTruthy();
    expect(screen.getByTestId("tab-practice-mode-alternation")).toBeTruthy();
    expect(screen.getByTestId("tab-practice-mode-word")).toBeTruthy();
    expect(screen.getByTestId("tab-practice-mode-quranic")).toBeTruthy();
    expect(screen.getByTestId("topic-visual-guide-makharij-topic-1")).toBeTruthy();

    fireEvent.mouseDown(screen.getByTestId("tab-practice-mode-quranic"), { button: 0, ctrlKey: false });
    await waitFor(() => expect(screen.getByTestId("tab-practice-mode-quranic").getAttribute("data-state")).toBe("active"));
    expect((await screen.findByTestId("placeholder-quran-topic")).textContent).toContain("Verse text and source");
    expect(screen.getByTestId("button-back-to-practice-topics")).toBeTruthy();
  });

});

describe("local microphone recording", () => {
  it("shows the Quran API placeholder without displaying or fetching verse content", () => {
    router.search = "?unit=makharij&topic=makharij-topic-1";
    renderWithLanguage(<PracticePage />);

    fireEvent.mouseDown(screen.getByTestId("tab-practice-mode-quranic"), { button: 0, ctrlKey: false });
    expect(screen.getByTestId("placeholder-quran-topic").textContent).toContain("Verse text and source");
    expect(screen.queryByTestId("button-play-model-makharij-rule-1-quranic")).toBeNull();
  });

  it("records, stops, replays locally, and replaces the recording without network calls", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const xhrSend = vi.spyOn(XMLHttpRequest.prototype, "send");
    const onStateChange = vi.fn();
    const createObjectURL = objectUrl.createObjectURL as ReturnType<typeof vi.fn>;
    const revokeObjectURL = objectUrl.revokeObjectURL as ReturnType<typeof vi.fn>;
    createObjectURL
      .mockReturnValueOnce("blob:local-recording-1")
      .mockReturnValueOnce("blob:local-recording-2");

    renderWithLanguage(<Recorder resetKey="topic-test" onStateChange={onStateChange} />);

    fireEvent.click(screen.getByTestId("button-start-recording"));
    await waitFor(() => expect(screen.getByTestId("status-recording")).not.toBeNull());
    expect(onStateChange).toHaveBeenCalledWith("recording");
    expect(screen.getByTestId("status-recording").getAttribute("role")).toBe("timer");
    expect(screen.getByTestId("status-recording").getAttribute("aria-live")).toBe("off");
    expect(screen.getByTestId("status-recording-announcement").textContent).toContain("Recording started");
    expect(screen.getByTestId("button-stop-recording").getAttribute("aria-pressed")).toBe("true");
    expect(getUserMedia).toHaveBeenCalledWith({ audio: true });

    const firstRecorder = MockMediaRecorder.instances[0];
    firstRecorder.addChunk(new Blob(["first local take"], { type: "audio/webm" }));
    fireEvent.click(screen.getByTestId("button-stop-recording"));
    await waitFor(() => expect(screen.getByTestId("button-play-recording")).not.toBeNull());
    expect(onStateChange).toHaveBeenCalledWith("ready");
    expect(screen.getByTestId("status-recording-announcement").textContent).toContain("Recording is ready");
    expect(firstRecorder.stop).toHaveBeenCalledOnce();
    expect(trackStop).toHaveBeenCalledOnce();
    expect(createObjectURL).toHaveBeenCalledOnce();
    expect(createObjectURL.mock.calls[0][0]).toBeInstanceOf(Blob);

    fireEvent.click(screen.getByTestId("button-play-recording"));
    await waitFor(() => expect(audioInstances).toHaveLength(1));
    expect(audioInstances[0].src).toBe("blob:local-recording-1");
    expect(audioInstances[0].play).toHaveBeenCalledOnce();

    fireEvent.click(screen.getByTestId("button-rerecord"));
    await waitFor(() => expect(screen.getByTestId("status-recording")).not.toBeNull());
    const secondRecorder = MockMediaRecorder.instances[1];
    secondRecorder.addChunk(new Blob(["replacement local take"], { type: "audio/webm" }));
    fireEvent.click(screen.getByTestId("button-stop-recording"));

    await waitFor(() => expect(createObjectURL).toHaveBeenCalledTimes(2));
    expect(revokeObjectURL).toHaveBeenCalledWith("blob:local-recording-1");
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(xhrSend).not.toHaveBeenCalled();
  });

  it("announces recording state in Arabic without announcing each timer tick", async () => {
    window.localStorage.setItem("qul_lang", "ar");
    renderWithLanguage(<Recorder resetKey="arabic-timer-test" />);

    fireEvent.click(screen.getByTestId("button-start-recording"));

    const timer = await screen.findByTestId("status-recording");
    expect(timer.textContent).toContain("٠:٠٠");
    expect(timer.getAttribute("aria-live")).toBe("off");
    expect(screen.getByTestId("status-recording-announcement").textContent).toContain("بدأ التسجيل");
  });

  it.each([
    {
      name: "permission denied",
      errorName: "NotAllowedError",
      guidance: "Allow microphone access in your browser’s site settings",
    },
    {
      name: "missing microphone",
      errorName: "NotFoundError",
      guidance: "Connect or enable a microphone in your device settings",
    },
  ])("shows recovery guidance for $name", async ({ errorName, guidance }) => {
    getUserMedia.mockRejectedValueOnce(Object.assign(new Error("microphone unavailable"), { name: errorName }));
    renderWithLanguage(<Recorder resetKey="topic-test" />);

    fireEvent.click(screen.getByTestId("button-start-recording"));

    const alert = await screen.findByTestId("status-mic-unavailable");
    expect(alert.textContent).toContain(guidance);
    expect(screen.getByTestId("button-retry-mic").textContent).toContain("Try again");

    fireEvent.click(screen.getByTestId("button-retry-mic"));
    expect(screen.getByTestId("button-start-recording")).not.toBeNull();
  });
});
