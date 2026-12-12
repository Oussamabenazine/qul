import type { AnchorHTMLAttributes } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@workspace/qul-design-system/hooks/use-lang";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { getTopicId } from "@/lib/learning-progress";
import LessonPage from "@/pages/lesson";

const router = vi.hoisted(() => ({ search: "", navigate: vi.fn() }));

vi.mock("wouter", () => ({
  useSearch: () => router.search,
  useLocation: () => ["/lesson", router.navigate],
  Link: (props: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => <a {...props} />,
}));

vi.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({ invalidateQueries: vi.fn() }),
}));

vi.mock("@workspace/api-client-react", () => ({
  useCompleteLesson: () => ({ mutate: vi.fn() }),
  getGetProgressQueryKey: () => [],
}));

vi.mock("@workspace/qul-design-system/hooks/use-toast", () => ({
  useToast: () => ({ toast: vi.fn() }),
}));

vi.mock("@/hooks/use-session", () => ({
  useSessionId: () => "lesson-cards-session",
}));

afterEach(() => {
  cleanup();
  router.search = "";
  window.localStorage.clear();
});

const allTopics = HAFS_UNITS.flatMap((unit) =>
  unit.subRules.map((rule, index) => ({
    unitId: unit.id,
    topicId: getTopicId(unit.id, index),
    topicTitle: rule.titleEn,
  })),
);

describe("lesson topic-card integration", () => {
  it.each(allTopics)("shows reveal cards for $topicTitle", ({ unitId, topicId }) => {
    router.search = `?unit=${unitId}`;
    render(
      <LanguageProvider>
        <LessonPage />
      </LanguageProvider>,
    );

    fireEvent.click(screen.getByTestId(`button-expand-topic-${topicId}`));

    expect(screen.getByTestId("topic-learning-cards")).toBeTruthy();
    expect(screen.getByTestId("button-topic-card-reveal")).toBeTruthy();
    expect(screen.getByTestId("button-topic-card-next")).toBeTruthy();
    expect(screen.getByText(/teacher review pending/i)).toBeTruthy();
  });

  it("uses the full chapter selector and places read status at the end of topic actions", () => {
    router.search = "?unit=makharij";
    render(
      <LanguageProvider>
        <LessonPage />
      </LanguageProvider>,
    );

    const chapterSelector = screen.getByLabelText("Choose a Tajweed chapter");
    expect(chapterSelector.className).toContain("w-full");
    expect(chapterSelector.closest("section")?.className).toContain("w-full");
    expect(chapterSelector.closest("section")?.className).not.toContain("max-w-2xl");

    const topicId = getTopicId("makharij", 0);
    fireEvent.click(screen.getByTestId(`button-expand-topic-${topicId}`));
    const actions = screen.getByTestId(`link-quiz-${topicId}`).parentElement;
    expect(actions?.children[0]).toBe(screen.getByTestId(`link-quiz-${topicId}`));
    expect(actions?.children[1]).toBe(screen.getByTestId(`link-practice-${topicId}`));
    expect(actions?.children[2]).toBe(screen.getByTestId(`button-mark-topic-${topicId}`));
    expect(screen.getByTestId(`button-mark-topic-${topicId}`).className).toContain("sm:ms-auto");
  });
});
