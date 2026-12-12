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
});
