import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  clearLearningProgress,
  getTodayTopicChecks,
  markTopicLearned,
  readLearningProgress,
  recordLearningQuizAttempt,
  rememberLearningPath,
} from "./lib/learning-progress";

beforeEach(() => window.localStorage.clear());
afterEach(() => window.localStorage.clear());

describe("local learning progress", () => {
  it("keeps topic learning and quiz attempts separate by anonymous session", () => {
    markTopicLearned("session-a", "makharij", "makharij-topic-1");
    recordLearningQuizAttempt("session-a", {
      mode: "topic",
      unitIds: ["makharij"],
      topicId: "makharij-topic-1",
      score: 2,
      total: 3,
    });

    expect(readLearningProgress("session-a").topics["makharij-topic-1"]?.learnedAt).toBeTruthy();
    expect(readLearningProgress("session-a").quizAttempts).toHaveLength(1);
    expect(readLearningProgress("session-b").topics).toEqual({});
  });

  it("counts one daily goal check per distinct topic", () => {
    recordLearningQuizAttempt("session-a", {
      mode: "topic",
      unitIds: ["makharij"],
      topicId: "makharij-topic-1",
      score: 1,
      total: 3,
    });
    recordLearningQuizAttempt("session-a", {
      mode: "topic",
      unitIds: ["makharij"],
      topicId: "makharij-topic-1",
      score: 3,
      total: 3,
    });
    recordLearningQuizAttempt("session-a", {
      mode: "topic",
      unitIds: ["nun-sakinah"],
      topicId: "nun-sakinah-topic-1",
      score: 2,
      total: 3,
    });
    recordLearningQuizAttempt("session-a", {
      mode: "chapter",
      unitIds: ["makharij"],
      score: 3,
      total: 12,
    });

    expect(getTodayTopicChecks(readLearningProgress("session-a"))).toBe(2);
  });

  it("remembers only learning routes and clears local history", () => {
    rememberLearningPath("session-a", "/practice?unit=waqf&topic=waqf-topic-1");
    rememberLearningPath("session-a", "/settings");
    expect(readLearningProgress("session-a").lastLearningPath).toBe("/practice?unit=waqf&topic=waqf-topic-1");

    clearLearningProgress("session-a");
    expect(readLearningProgress("session-a").quizAttempts).toEqual([]);
    expect(readLearningProgress("session-a").topics).toEqual({});
  });
});
