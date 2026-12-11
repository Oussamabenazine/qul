export type LearningQuizMode = "baseline" | "topic" | "chapter" | "mixed";

export interface LearningQuizAttempt {
  id: string;
  mode: LearningQuizMode;
  unitIds: string[];
  topicId?: string;
  score: number;
  total: number;
  completedAt: string;
}

export interface TopicLearningRecord {
  unitId: string;
  topicId: string;
  learnedAt: string | null;
}

export interface LearningProgress {
  lastLearningPath: string | null;
  topics: Record<string, TopicLearningRecord>;
  quizAttempts: LearningQuizAttempt[];
}

const STORAGE_PREFIX = "qul-learning-progress";

function storageKey(sessionId: string | undefined): string {
  return `${STORAGE_PREFIX}:${sessionId || "guest"}`;
}

const EMPTY_PROGRESS: LearningProgress = {
  lastLearningPath: null,
  topics: {},
  quizAttempts: [],
};

export function getTopicId(unitId: string, topicIndex: number): string {
  return `${unitId}-topic-${topicIndex + 1}`;
}

export function readLearningProgress(sessionId?: string): LearningProgress {
  if (typeof window === "undefined") return EMPTY_PROGRESS;
  try {
    const saved = window.localStorage.getItem(storageKey(sessionId));
    if (!saved) return EMPTY_PROGRESS;
    const parsed = JSON.parse(saved) as Partial<LearningProgress>;
    return {
      lastLearningPath: typeof parsed.lastLearningPath === "string" ? parsed.lastLearningPath : null,
      topics: parsed.topics && typeof parsed.topics === "object" ? parsed.topics : {},
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
    };
  } catch (error) {
    console.warn("Unable to read saved QUL learning progress.", error);
    return EMPTY_PROGRESS;
  }
}

function updateLearningProgress(
  sessionId: string | undefined,
  update: (progress: LearningProgress) => LearningProgress,
): LearningProgress {
  const next = update(readLearningProgress(sessionId));
  try {
    window.localStorage.setItem(storageKey(sessionId), JSON.stringify(next));
  } catch (error) {
    console.warn("Unable to save QUL learning progress.", error);
  }
  return next;
}

export function rememberLearningPath(sessionId: string | undefined, path: string): void {
  if (!/^\/(lesson|practice|quiz)(\?|$)/.test(path)) return;
  updateLearningProgress(sessionId, (progress) => ({ ...progress, lastLearningPath: path }));
}

export function markTopicLearned(
  sessionId: string | undefined,
  unitId: string,
  topicId: string,
): LearningProgress {
  return updateLearningProgress(sessionId, (progress) => ({
    ...progress,
    topics: {
      ...progress.topics,
      [topicId]: {
        unitId,
        topicId,
        learnedAt: new Date().toISOString(),
      },
    },
  }));
}

export function recordLearningQuizAttempt(
  sessionId: string | undefined,
  attempt: Omit<LearningQuizAttempt, "id" | "completedAt">,
): LearningProgress {
  const record: LearningQuizAttempt = {
    ...attempt,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    completedAt: new Date().toISOString(),
  };

  return updateLearningProgress(sessionId, (progress) => ({
    ...progress,
    quizAttempts: [record, ...progress.quizAttempts].slice(0, 100),
  }));
}

export function clearLearningProgress(sessionId?: string): void {
  try {
    window.localStorage.removeItem(storageKey(sessionId));
  } catch (error) {
    console.warn("Unable to clear saved QUL learning progress.", error);
  }
}

export function getTodayTopicChecks(progress: LearningProgress): number {
  const today = new Date().toLocaleDateString();
  return new Set(
    progress.quizAttempts
      .filter((attempt) => attempt.mode === "topic" && new Date(attempt.completedAt).toLocaleDateString() === today)
      .map((attempt) => attempt.topicId)
      .filter((topicId): topicId is string => Boolean(topicId)),
  ).size;
}
