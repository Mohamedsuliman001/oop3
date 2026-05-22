export const STORAGE_KEYS = {
  USERS: "oop_platform_users",
  CURRENT_USER: "oop_platform_current_user",
  LESSONS_PROGRESS: "oop_platform_lessons_progress",
  CHALLENGES_PROGRESS: "oop_platform_challenges_progress",
  USER_POINTS: "oop_platform_user_points",
  UNLOCKED_BADGES: "oop_platform_unlocked_badges",
  ADMIN_LESSONS: "oop_platform_admin_lessons",
  ADMIN_CHALLENGES: "oop_platform_admin_challenges",
  CHAT_HISTORY: "oop_platform_chat_history",
};

export const getFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error reading from localStorage (key: ${key}):`, error);
    return defaultValue;
  }
};

export const saveToStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving to localStorage (key: ${key}):`, error);
  }
};

export const removeFromStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from localStorage (key: ${key}):`, error);
  }
};

export const addNotification = (text: string, type: 'user_reg' | 'challenge' | 'badge') => {
  const notes = getFromStorage<any[]>("oop_platform_notifications", []);
  const newNote = {
    id: `n-${Date.now()}`,
    type,
    text,
    time: new Date().toISOString()
  };
  saveToStorage("oop_platform_notifications", [newNote, ...notes]);
};
