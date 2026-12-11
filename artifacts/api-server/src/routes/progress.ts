import { Router, type IRouter, type Request, type Response } from "express";
import { desc, eq } from "drizzle-orm";
import { db, practiceSessionsTable, practiceAttemptsTable } from "@workspace/db";
import {
  GetProgressQueryParams,
  CompleteLessonBody,
  RecordAttemptBody,
} from "@workspace/api-zod";
import { buildChapterProgress, HAFS_UNIT_IDS } from "./progress-summary";

const router: IRouter = Router();

const ACTIVE_DRILL_TYPES = [
  "slow_drill",
  "alternation_drill",
  "word_drill",
  "quran_example",
] as const;

type DrillTypeValue = (typeof ACTIVE_DRILL_TYPES)[number];

async function ensureSession(sessionId: string) {
  const existing = await db
    .select()
    .from(practiceSessionsTable)
    .where(eq(practiceSessionsTable.sessionId, sessionId))
    .limit(1);

  if (existing.length > 0) {
    return existing[0];
  }

  const [created] = await db
    .insert(practiceSessionsTable)
    .values({ sessionId, lessonCompleted: false })
    .onConflictDoNothing()
    .returning();

  if (created) return created;

  const [refetched] = await db
    .select()
    .from(practiceSessionsTable)
    .where(eq(practiceSessionsTable.sessionId, sessionId))
    .limit(1);

  return refetched;
}

async function buildProgressSummary(sessionId: string) {
  const session = await ensureSession(sessionId);
  const attempts = await db
    .select()
    .from(practiceAttemptsTable)
    .where(eq(practiceAttemptsTable.sessionId, sessionId))
    .orderBy(desc(practiceAttemptsTable.createdAt));

  const topicAttempts = attempts.filter((attempt) =>
    HAFS_UNIT_IDS.some((unitId) => attempt.itemKey.startsWith(`${unitId}-rule-`)),
  );
  const chapterProgress = buildChapterProgress(attempts);

  const drillsCompleted = ACTIVE_DRILL_TYPES.filter((drillType) =>
    topicAttempts.some((attempt) => attempt.drillType === drillType),
  );

  const totalMilestones = 1 + ACTIVE_DRILL_TYPES.length;
  const completedMilestones = (session.lessonCompleted ? 1 : 0) + drillsCompleted.length;
  const completionPercent = Math.round((completedMilestones / totalMilestones) * 100);

  const totalAttempts = topicAttempts.length;
  const closeAttempts = topicAttempts.filter((attempt) => attempt.rating === "close").length;
  const nextRecommendedDrill = {
    drillKey: "topic-practice",
    title: "Continue topic practice",
    arabicPrompt: "",
    reason: "Choose a topic from the curriculum to continue.",
    route: "/practice",
  };

  return {
    sessionId,
    lessonCompleted: session.lessonCompleted,
    soundsPracticed: [],
    wordsPracticed: [],
    drillsCompleted,
    totalAttempts,
    closeAttempts,
    completionPercent,
    nextRecommendedDrill,
    chapterProgress,
    recentAttempts: topicAttempts.slice(0, 12).map((a) => ({
      id: a.id,
      sessionId: a.sessionId,
      drillType: a.drillType as DrillTypeValue,
      itemKey: a.itemKey,
      arabicText: a.arabicText,
      rating: a.rating as "close" | "need_more_practice",
      createdAt: a.createdAt.toISOString(),
    })),
  };
}

router.get("/progress", async (req: Request, res: Response) => {
  const parsed = GetProgressQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Valid sessionId query parameter is required" });
    return;
  }

  try {
    const summary = await buildProgressSummary(parsed.data.sessionId);
    res.json(summary);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch practice progress");
    res.status(500).json({ error: "Failed to load practice progress" });
  }
});

router.post("/progress/lesson", async (req: Request, res: Response) => {
  const parsed = CompleteLessonBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Valid sessionId is required" });
    return;
  }

  try {
    const now = new Date();
    await db
      .insert(practiceSessionsTable)
      .values({
        sessionId: parsed.data.sessionId,
        lessonCompleted: true,
        lessonCompletedAt: now,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: practiceSessionsTable.sessionId,
        set: {
          lessonCompleted: true,
          lessonCompletedAt: now,
          updatedAt: now,
        },
      });

    const summary = await buildProgressSummary(parsed.data.sessionId);
    res.json(summary);
  } catch (err) {
    req.log.error({ err }, "Failed to mark lesson complete");
    res.status(500).json({ error: "Failed to save lesson progress" });
  }
});

router.post("/progress/attempts", async (req: Request, res: Response) => {
  const parsed = RecordAttemptBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid practice attempt payload" });
    return;
  }

  try {
    await ensureSession(parsed.data.sessionId);

    const [created] = await db
      .insert(practiceAttemptsTable)
      .values({
        sessionId: parsed.data.sessionId,
        drillType: parsed.data.drillType,
        itemKey: parsed.data.itemKey,
        arabicText: parsed.data.arabicText,
        rating: parsed.data.rating,
      })
      .returning();

    res.status(201).json({
      id: created.id,
      sessionId: created.sessionId,
      drillType: created.drillType,
      itemKey: created.itemKey,
      arabicText: created.arabicText,
      rating: created.rating,
      createdAt: created.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to record practice attempt");
    res.status(500).json({ error: "Failed to record practice attempt" });
  }
});

export default router;
