import { getFromStorage, saveToStorage, STORAGE_KEYS, addNotification } from "./storageService";

export interface UserProgress {
  completedLessons: string[]; // array of lesson IDs
  solvedChallenges: string[]; // array of challenge IDs
  points: number;
  unlockedBadges: string[]; // array of badge IDs
}

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  solvedChallenges: [],
  points: 0,
  unlockedBadges: [], // initially empty
};

export const getUserProgress = (userId: string): UserProgress => {
  const allProgress = getFromStorage<Record<string, UserProgress>>(
    "user_progress_map",
    {},
  );
  return allProgress[userId] || { ...DEFAULT_PROGRESS };
};

export const saveUserProgress = (userId: string, progress: UserProgress) => {
  const allProgress = getFromStorage<Record<string, UserProgress>>(
    "user_progress_map",
    {},
  );
  allProgress[userId] = progress;
  saveToStorage("user_progress_map", allProgress);
};

export const completeLesson = (
  userId: string,
  lessonId: string,
  points: number,
  userName: string = "طالب"
) => {
  const progress = getUserProgress(userId);
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
    progress.points += points;
    checkAndUnlockBadges(progress, userName);
    saveUserProgress(userId, progress);
  }
};

export const solveChallenge = (
  userId: string,
  challengeId: string,
  points: number,
  userName: string = "طالب"
) => {
  const progress = getUserProgress(userId);
  if (!progress.solvedChallenges.includes(challengeId)) {
    progress.solvedChallenges.push(challengeId);
    progress.points += points;
    addNotification(`أكمل الطالب ${userName} تحدياً جديداً`, 'challenge');
    checkAndUnlockBadges(progress, userName);
    saveUserProgress(userId, progress);
  }
};

const checkAndUnlockBadges = (progress: UserProgress, userName: string) => {
  import("../data/mockGamification").then(({ mockBadges }) => {
    mockBadges.forEach((badge) => {
      if (
        progress.points >= badge.thresholdPoints &&
        !progress.unlockedBadges.includes(badge.id)
      ) {
        progress.unlockedBadges.push(badge.id);
        addNotification(`حصل الطالب ${userName} على شارة: ${badge.name}`, 'badge');
      }
    });
  });
};
