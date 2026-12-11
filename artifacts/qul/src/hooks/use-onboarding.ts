import { useCallback, useRef, useState } from "react";

export type LearningGoal = "foundations" | "strengthen" | "chapter";
export type Familiarity = "new" | "some-rules" | "reviewing";
export type ScriptReadiness = "comfortable" | "some" | "learning";
export type CheckSignal = "review" | "familiar" | "ready-to-practice";
export type AccountChoice = "guest" | "quran-id-preview";

export interface ChapterCheckSignal {
  baseline: "correct" | "needs-review";
  followUp: "correct" | "needs-review" | "not-offered";
  suggestion: CheckSignal;
}

export interface OnboardingPreferences {
  completed: boolean;
  goal: LearningGoal;
  familiarity: Familiarity;
  scriptReadiness: ScriptReadiness | null;
  dailyGoalTopics: 1 | 2 | 3;
  selectedChapter: string | null;
  suggestedChapter: string | null;
  accountChoice: AccountChoice | null;
  tourPending: boolean;
  chapterChecks: Record<string, ChapterCheckSignal>;
}

const STORAGE_KEY = "qul-onboarding";

const DEFAULT_PREFERENCES: OnboardingPreferences = {
  completed: false,
  goal: "foundations",
  familiarity: "new",
  scriptReadiness: null,
  dailyGoalTopics: 1,
  selectedChapter: null,
  suggestedChapter: null,
  accountChoice: null,
  tourPending: false,
  chapterChecks: {},
};

function isScriptReadiness(value: unknown): value is ScriptReadiness {
  return value === "comfortable" || value === "some" || value === "learning";
}

function readPreferences(): OnboardingPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(saved) as Partial<OnboardingPreferences>;
    return {
      ...DEFAULT_PREFERENCES,
      ...parsed,
      scriptReadiness: isScriptReadiness(parsed.scriptReadiness) ? parsed.scriptReadiness : null,
      dailyGoalTopics:
        parsed.dailyGoalTopics === 2 || parsed.dailyGoalTopics === 3
          ? parsed.dailyGoalTopics
          : 1,
      chapterChecks: parsed.chapterChecks ?? {},
    };
  } catch (error) {
    console.warn("Unable to read saved QUL onboarding preferences.", error);
    return DEFAULT_PREFERENCES;
  }
}

function writePreferences(next: OnboardingPreferences, message: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (error) {
    console.warn(message, error);
  }
}

export function hasCompletedOnboarding(): boolean {
  return readPreferences().completed;
}

export function useOnboarding() {
  const [preferences, setPreferences] = useState<OnboardingPreferences>(readPreferences);
  const preferencesRef = useRef(preferences);

  const updatePreferences = useCallback((updates: Partial<OnboardingPreferences>) => {
    const next = { ...preferencesRef.current, ...updates };
    preferencesRef.current = next;
    setPreferences(next);
    writePreferences(next, "Unable to save QUL onboarding preferences.");
  }, []);

  const saveChapterCheck = useCallback((chapterId: string, signal: ChapterCheckSignal) => {
    const next = {
      ...preferencesRef.current,
      chapterChecks: { ...preferencesRef.current.chapterChecks, [chapterId]: signal },
    };
    preferencesRef.current = next;
    setPreferences(next);
    writePreferences(next, "Unable to save QUL theory check signal.");
  }, []);

  return { preferences, updatePreferences, saveChapterCheck };
}
