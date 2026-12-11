import type { ChapterProgressSummary } from "@workspace/api-zod";

export const HAFS_UNIT_IDS = [
  "makharij",
  "sifat",
  "nun-sakinah",
  "mim-sakinah",
  "ghunnah",
  "mudud",
  "tafkhim",
  "qalqalah",
  "waqf",
] as const satisfies readonly ChapterProgressSummary["unitId"][];

export type ChapterProgressAttempt = {
  id: number;
  itemKey: string;
  rating: string;
  createdAt: Date;
};

export function buildChapterProgress(
  attempts: readonly ChapterProgressAttempt[],
): ChapterProgressSummary[] {
  return HAFS_UNIT_IDS.map((unitId) => {
    const matching = attempts.filter((attempt) =>
      attempt.itemKey.startsWith(`${unitId}-rule-`),
    );
    const latest = matching.reduce<ChapterProgressAttempt | null>((current, attempt) => {
      if (!current) return attempt;
      const timeDifference = attempt.createdAt.getTime() - current.createdAt.getTime();
      return timeDifference > 0 || (timeDifference === 0 && attempt.id > current.id)
        ? attempt
        : current;
    }, null);

    return {
      unitId,
      attemptsCount: matching.length,
      closeCount: matching.filter((attempt) => attempt.rating === "close").length,
      needMorePracticeCount: matching.filter(
        (attempt) => attempt.rating === "need_more_practice",
      ).length,
      lastRating: latest?.rating ?? null,
      lastPracticedAt: latest?.createdAt.toISOString() ?? null,
    };
  });
}
