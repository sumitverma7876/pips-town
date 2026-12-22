import {
  AgeBand,
  AppStorageState,
  ChildAge,
  ChildProfile,
  ChildProgress,
  DailyLimitMinutes,
} from '../types/app';
import { getLocalDateString, getYesterdayDateString } from '../utils/date';

const STORAGE_KEY = 'pips-town-v1-state';

export function getAgeBand(age: ChildAge): AgeBand {
  if (age <= 6) return '4-6';
  if (age <= 8) return '7-8';
  return '9-10';
}

export function getDefaultDailyLimit(age: ChildAge): DailyLimitMinutes {
  return age <= 6 ? 20 : 30;
}

export function createEmptyProgress(): ChildProgress {
  const today = getLocalDateString();
  return {
    completedNodes: {},
    claimedTreasures: [],
    collectedStickers: [],
    coins: 0,
    streak: 0,
    lastActivityDate: null,
    dailyDate: today,
    dailyLessonsCount: 0,
    dailyGoalCelebratedDate: null,
    activeSecondsToday: 0,
    extraMinutesGrantedToday: 0,
  };
}

export function normalizeDailyProgress(progress: ChildProgress): ChildProgress {
  const today = getLocalDateString();
  if (progress.dailyDate === today) return progress;
  return {
    ...progress,
    dailyDate: today,
    dailyLessonsCount: 0,
    activeSecondsToday: 0,
    extraMinutesGrantedToday: 0,
  };
}

const DEFAULT_STATE: AppStorageState = {
  version: 1,
  guardianConsent: false,
  activeProfileId: null,
  profiles: [],
  progressByProfile: {},
};

export function loadAppState(): { state: AppStorageState; storageError: string | null } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: DEFAULT_STATE, storageError: null };
    }
    const parsed = JSON.parse(raw) as Partial<AppStorageState>;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.profiles)) {
      return { state: DEFAULT_STATE, storageError: null };
    }
    const normalizedProgress: Record<string, ChildProgress> = {};
    for (const profile of parsed.profiles) {
      const existing = parsed.progressByProfile?.[profile.id];
      normalizedProgress[profile.id] = normalizeDailyProgress(
        existing ? { ...createEmptyProgress(), ...existing } : createEmptyProgress()
      );
    }
    return {
      state: {
        version: 1,
        guardianConsent: Boolean(parsed.guardianConsent),
        activeProfileId:
          parsed.activeProfileId && parsed.profiles.some((p) => p.id === parsed.activeProfileId)
            ? parsed.activeProfileId
            : parsed.profiles[0]?.id ?? null,
        profiles: parsed.profiles,
        progressByProfile: normalizedProgress,
      },
      storageError: null,
    };
  } catch {
    return {
      state: DEFAULT_STATE,
      storageError: 'Local storage could not be read. Starting with a fresh session.',
    };
  }
}

export function saveAppState(state: AppStorageState): string | null {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return null;
  } catch {
    return 'Progress could not be saved to this browser (storage unavailable or full).';
  }
}

export function applyLessonCompletion(
  progress: ChildProgress,
  nodeId: string,
  stars: number
): { nextProgress: ChildProgress; coinsEarned: number; reachedDailyGoalNow: boolean } {
  const base = normalizeDailyProgress(progress);
  const today = getLocalDateString();
  const yesterday = getYesterdayDateString();

  const prevBest = base.completedNodes[nodeId] ?? 0;
  const bestStars = Math.max(prevBest, stars);

  // 10 pretend coins + 5 bonus for 3 stars
  const coinsEarned = 10 + (stars === 3 ? 5 : 0);

  // Streak logic: increment once per local calendar day
  let nextStreak = base.streak;
  if (base.lastActivityDate === today) {
    nextStreak = Math.max(1, base.streak);
  } else if (base.lastActivityDate === yesterday) {
    nextStreak = base.streak + 1;
  } else {
    nextStreak = 1;
  }

  const nextDailyCount = base.dailyLessonsCount + 1;
  const reachedDailyGoalNow =
    nextDailyCount >= 3 && base.dailyGoalCelebratedDate !== today;

  return {
    nextProgress: {
      ...base,
      completedNodes: {
        ...base.completedNodes,
        [nodeId]: bestStars,
      },
      coins: base.coins + coinsEarned,
      streak: nextStreak,
      lastActivityDate: today,
      dailyLessonsCount: nextDailyCount,
      dailyGoalCelebratedDate: reachedDailyGoalNow ? today : base.dailyGoalCelebratedDate,
    },
    coinsEarned,
    reachedDailyGoalNow,
  };
}

export function applyTreasureClaim(
  progress: ChildProgress,
  nodeId: string,
  stickerId: string
): { nextProgress: ChildProgress; coinsEarned: number; alreadyClaimed: boolean } {
  const base = normalizeDailyProgress(progress);
  if (base.claimedTreasures.includes(nodeId)) {
    return { nextProgress: base, coinsEarned: 0, alreadyClaimed: true };
  }
  const coinsEarned = 20;
  const stickers = base.collectedStickers.includes(stickerId)
    ? base.collectedStickers
    : [...base.collectedStickers, stickerId];

  return {
    nextProgress: {
      ...base,
      claimedTreasures: [...base.claimedTreasures, nodeId],
      collectedStickers: stickers,
      coins: base.coins + coinsEarned,
    },
    coinsEarned,
    alreadyClaimed: false,
  };
}
