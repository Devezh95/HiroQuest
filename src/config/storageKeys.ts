export const STORAGE_KEYS = {
  wheelNextSpin: "hiroQuest_wheelNextSpin",
  wheelStreak: "hiroQuest_wheelStreak",
} as const;

export type AppStorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
