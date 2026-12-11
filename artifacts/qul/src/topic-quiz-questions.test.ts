import { describe, expect, it } from "vitest";
import { HAFS_UNITS } from "./data/hafs-curriculum";
import { TOPIC_QUIZ_QUESTIONS } from "./data/topic-quiz-questions";
import { getTopicId } from "./lib/learning-progress";

describe("topic quiz question coverage", () => {
  it("provides three sourced questions for each curriculum topic", () => {
    for (const unit of HAFS_UNITS) {
      unit.subRules.forEach((_, index) => {
        const topicId = getTopicId(unit.id, index);
        const questions = TOPIC_QUIZ_QUESTIONS.filter((question) => question.topicId === topicId);
        expect(questions).toHaveLength(3);
        expect(questions.every((question) => question.options.some((option) => option.id === question.correctId))).toBe(true);
      });
    }
  });

  it("gives each question a unique id and three choices", () => {
    const ids = TOPIC_QUIZ_QUESTIONS.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(TOPIC_QUIZ_QUESTIONS.every((question) => question.options.length === 3)).toBe(true);
  });
});
