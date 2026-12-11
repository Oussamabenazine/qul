import assert from "node:assert/strict";
import { test } from "node:test";
import { buildChapterProgress, HAFS_UNIT_IDS } from "./progress-summary.ts";

const attempt = (id, itemKey, rating, createdAt) => ({
  id,
  itemKey,
  rating,
  createdAt: new Date(createdAt),
});

test("returns all nine chapters with empty progress when there are no attempts", () => {
  const summary = buildChapterProgress([]);

  assert.deepEqual(summary.map((chapter) => chapter.unitId), [...HAFS_UNIT_IDS]);
  assert.equal(summary.length, 9);
  assert.ok(summary.every((chapter) =>
    chapter.attemptsCount === 0 &&
    chapter.closeCount === 0 &&
    chapter.needMorePracticeCount === 0 &&
    chapter.lastRating === null &&
    chapter.lastPracticedAt === null,
  ));
});

test("groups attempts by chapter and uses the newest self-rating", () => {
  const summary = buildChapterProgress([
    attempt(1, "makharij-rule-mouth", "close", "2026-12-11T08:00:00.000Z"),
    attempt(2, "makharij-rule-mouth", "need_more_practice", "2026-12-11T10:00:00.000Z"),
    attempt(3, "makharij-rule-throat", "close", "2026-12-11T09:00:00.000Z"),
    attempt(4, "sifat-rule-hams", "need_more_practice", "2026-12-11T11:00:00.000Z"),
  ]);

  assert.deepEqual(summary.find((chapter) => chapter.unitId === "makharij"), {
    unitId: "makharij",
    attemptsCount: 3,
    closeCount: 2,
    needMorePracticeCount: 1,
    lastRating: "need_more_practice",
    lastPracticedAt: "2026-12-11T10:00:00.000Z",
  });
  assert.deepEqual(summary.find((chapter) => chapter.unitId === "sifat"), {
    unitId: "sifat",
    attemptsCount: 1,
    closeCount: 0,
    needMorePracticeCount: 1,
    lastRating: "need_more_practice",
    lastPracticedAt: "2026-12-11T11:00:00.000Z",
  });
});

test("uses the greater attempt id to break equal-time ties", () => {
  const summary = buildChapterProgress([
    attempt(8, "ghunnah-rule-nasal", "close", "2026-12-11T12:00:00.000Z"),
    attempt(9, "ghunnah-rule-nasal", "need_more_practice", "2026-12-11T12:00:00.000Z"),
  ]);

  const ghunnah = summary.find((chapter) => chapter.unitId === "ghunnah");
  assert.equal(ghunnah?.attemptsCount, 2);
  assert.equal(ghunnah?.lastRating, "need_more_practice");
});

test("keeps legacy non-curriculum practice keys out of chapter totals", () => {
  const legacyKeys = ["legacy-letter", "legacy-slow", "legacy-word", "legacy-example"];
  const summary = buildChapterProgress(
    legacyKeys.map((itemKey, index) =>
      attempt(index + 1, itemKey, "close", `2026-12-11T0${index}:00:00.000Z`),
    ),
  );

  assert.ok(summary.every((chapter) => chapter.attemptsCount === 0));
});
