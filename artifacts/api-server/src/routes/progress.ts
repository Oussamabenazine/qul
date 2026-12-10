import { Router, type IRouter, type Request, type Response } from "express";
import { desc, eq } from "drizzle-orm";
import { db, practiceSessionsTable, practiceAttemptsTable } from "@workspace/db";
import {
  GetProgressQueryParams,
  ResetProgressQueryParams,
  CompleteLessonBody,
  RecordAttemptBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

const SOUND_CATALOG = [
  { itemKey: "qaf", arabicText: "قَ", label: "Qaf (Tafkhim — Heavy)" },
  { itemKey: "kaf", arabicText: "كَ", label: "Kaf (Tarqiq — Light)" },
];

const WORD_CATALOG = [
  { itemKey: "qalb", arabicText: "قَلْب", label: "Qalb (Heart — Heavy ق)" },
  { itemKey: "kalb", arabicText: "كَلْب", label: "Kalb (Dog — Light ك)" },
];

const ALL_DRILL_TYPES = [
  "letter_qaf",
  "letter_kaf",
  "slow_drill",
  "alternation_drill",
  "word_drill",
  "quran_example",
] as const;

const HAFS_UNIT_IDS = [
  "makharij",
  "sifat",
  "nun-sakinah",
  "mim-sakinah",
  "ghunnah",
  "mudud",
  "tafkhim",
  "qalqalah",
  "waqf",
] as const;

type DrillTypeValue = (typeof ALL_DRILL_TYPES)[number];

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

  const summarizeCatalog = (
    catalog: Array<{ itemKey: string; arabicText: string; label: string }>,
    matchKeys?: Record<string, string[]>,
  ) =>
    catalog.map((item) => {
      const keys = matchKeys?.[item.itemKey] ?? [item.itemKey];
      const matching = attempts.filter((a) => keys.includes(a.itemKey));
      const closeCount = matching.filter((a) => a.rating === "close").length;
      const needMorePracticeCount = matching.filter((a) => a.rating === "need_more_practice").length;
      const latest = matching[0] ?? null;

      return {
        itemKey: item.itemKey,
        arabicText: item.arabicText,
        label: item.label,
        attemptsCount: matching.length,
        closeCount,
        needMorePracticeCount,
        lastRating: latest ? latest.rating : null,
        lastPracticedAt: latest ? latest.createdAt.toISOString() : null,
      };
    });

  const soundsPracticed = summarizeCatalog(SOUND_CATALOG, {
    qaf: ["qaf", "qaf_slow"],
    kaf: ["kaf", "kaf_slow"],
  });

  const wordsPracticed = summarizeCatalog(WORD_CATALOG);
  const chapterProgress = HAFS_UNIT_IDS.map((unitId) => {
    const matching = attempts.filter((attempt) =>
      attempt.itemKey.startsWith(`${unitId}-rule-`),
    );
    const latest = matching[0] ?? null;
    return {
      unitId,
      attemptsCount: matching.length,
      closeCount: matching.filter((attempt) => attempt.rating === "close").length,
      needMorePracticeCount: matching.filter(
        (attempt) => attempt.rating === "need_more_practice",
      ).length,
      lastRating: latest ? latest.rating : null,
      lastPracticedAt: latest ? latest.createdAt.toISOString() : null,
    };
  });

  const drillsCompleted = ALL_DRILL_TYPES.filter((dt) =>
    attempts.some((a) => a.drillType === dt),
  );

  const totalMilestones = 1 + ALL_DRILL_TYPES.length;
  const completedMilestones = (session.lessonCompleted ? 1 : 0) + drillsCompleted.length;
  const completionPercent = Math.round((completedMilestones / totalMilestones) * 100);

  const totalAttempts = attempts.length;
  const closeAttempts = attempts.filter((a) => a.rating === "close").length;

  let nextRecommendedDrill = {
    drillKey: "lesson",
    title: "Lesson: Tafkhim & Tarqiq",
    arabicPrompt: "تَفْخِيم / تَرْقِيق",
    reason: "Start with the short visual guide on heavy and light sounds before practicing.",
    route: "/lesson",
  };

  if (session.lessonCompleted) {
    const qafSummary = soundsPracticed.find((s) => s.itemKey === "qaf");
    const kafSummary = soundsPracticed.find((s) => s.itemKey === "kaf");
    const qalbSummary = wordsPracticed.find((w) => w.itemKey === "qalb");
    const kalbSummary = wordsPracticed.find((w) => w.itemKey === "kalb");

    if (!drillsCompleted.includes("letter_qaf") || qafSummary?.lastRating === "need_more_practice") {
      nextRecommendedDrill = {
        drillKey: "letter_qaf",
        title: "Practice Heavy Qaf",
        arabicPrompt: "قَ",
        reason:
          qafSummary?.lastRating === "need_more_practice"
            ? "You marked قَ as needing more practice. Focus on raising the back of the tongue."
            : "Listen, record, and compare your heavy قَ sound against the model.",
        route: "/practice?drill=letter_qaf",
      };
    } else if (
      !drillsCompleted.includes("letter_kaf") ||
      kafSummary?.lastRating === "need_more_practice"
    ) {
      nextRecommendedDrill = {
        drillKey: "letter_kaf",
        title: "Practice Light Kaf",
        arabicPrompt: "كَ",
        reason:
          kafSummary?.lastRating === "need_more_practice"
            ? "You marked كَ as needing more practice. Keep the tongue flatter and lighter."
            : "Now practice light كَ to feel the contrast with heavy قَ.",
        route: "/practice?drill=letter_kaf",
      };
    } else if (!drillsCompleted.includes("slow_drill")) {
      nextRecommendedDrill = {
        drillKey: "slow_drill",
        title: "Slow Articulation Drill",
        arabicPrompt: "قَ … كَ",
        reason: "Slow down both sounds to lock in tongue position and resonance.",
        route: "/practice?drill=slow_drill",
      };
    } else if (!drillsCompleted.includes("alternation_drill")) {
      nextRecommendedDrill = {
        drillKey: "alternation_drill",
        title: "Alternation Drill",
        arabicPrompt: "قَ — كَ — قَ — كَ",
        reason: "Train smooth switching between heavy Tafkhim and light Tarqiq.",
        route: "/practice?drill=alternation_drill",
      };
    } else if (
      !drillsCompleted.includes("word_drill") ||
      qalbSummary?.lastRating === "need_more_practice" ||
      kalbSummary?.lastRating === "need_more_practice"
    ) {
      nextRecommendedDrill = {
        drillKey: "word_drill",
        title: "Word Contrast Drill",
        arabicPrompt: "قَلْب / كَلْب",
        reason: "Practice full words where heavy ق and light ك change the meaning.",
        route: "/practice?drill=word_drill",
      };
    } else if (!drillsCompleted.includes("quran_example")) {
      nextRecommendedDrill = {
        drillKey: "quran_example",
        title: "Quranic Application",
        arabicPrompt: "قُلْ يَا أَيُّهَا الْكَافِرُونَ",
        reason: "Apply both heavy ق and light ك inside a complete Quranic ayah.",
        route: "/practice?drill=quran_example",
      };
    } else {
      nextRecommendedDrill = {
        drillKey: "alternation_drill",
        title: "Refresh Alternation Drill",
        arabicPrompt: "قَ — كَ — قَ — كَ",
        reason: "You completed every step in this module. Revisit alternation to keep the contrast crisp.",
        route: "/practice?drill=alternation_drill",
      };
    }
  }

  return {
    sessionId,
    lessonCompleted: session.lessonCompleted,
    soundsPracticed,
    wordsPracticed,
    drillsCompleted,
    totalAttempts,
    closeAttempts,
    completionPercent,
    nextRecommendedDrill,
    chapterProgress,
    recentAttempts: attempts.slice(0, 12).map((a) => ({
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

router.delete("/progress", async (req: Request, res: Response) => {
  const parsed = ResetProgressQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Valid sessionId query parameter is required" });
    return;
  }

  try {
    await db
      .delete(practiceAttemptsTable)
      .where(eq(practiceAttemptsTable.sessionId, parsed.data.sessionId));

    await db
      .insert(practiceSessionsTable)
      .values({
        sessionId: parsed.data.sessionId,
        lessonCompleted: false,
        lessonCompletedAt: null,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: practiceSessionsTable.sessionId,
        set: {
          lessonCompleted: false,
          lessonCompletedAt: null,
          updatedAt: new Date(),
        },
      });

    const summary = await buildProgressSummary(parsed.data.sessionId);
    res.json(summary);
  } catch (err) {
    req.log.error({ err }, "Failed to reset progress");
    res.status(500).json({ error: "Failed to reset practice progress" });
  }
});

export default router;
