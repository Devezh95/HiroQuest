// config/index.ts
import { QUESTS, QUEST_BUTTON_ICONS } from "./quests";
import { PRIZE_CYCLE, WHEEL_MAX_STREAK, WHEEL_STRIP_GAP_PX, WHEEL_COPY, WHEEL_TIMING } from "./wheel";
import { FOOTER_DOWNLOADS, FOOTER_PAY_METHODS } from "./footerContent";
import { STORAGE_KEYS } from "./storageKeys";


export const APP_CONFIG = {
  quests: {
    list: QUESTS,
    buttonIcons: QUEST_BUTTON_ICONS,
  },
  wheel: {
    prizes: PRIZE_CYCLE,
    maxStreak: WHEEL_MAX_STREAK,
    stripGapPx: WHEEL_STRIP_GAP_PX,
    copy: WHEEL_COPY,
    timing: WHEEL_TIMING,
  },
  footer: {
    downloads: FOOTER_DOWNLOADS,
    payMethods: FOOTER_PAY_METHODS,
  },
  storage: STORAGE_KEYS,
} as const;

export * from "./quests";
export * from "./wheel";
export * from "./footerContent";
export * from "./storageKeys";
