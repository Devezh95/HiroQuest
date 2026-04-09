export type WheelPrize = {
  category: string;
  value: string;
  variant: "discount" | "free" | "retry";
};

export const PRIZE_CYCLE: WheelPrize[] = [
  { category: "СКИДКА", value: "50%", variant: "discount" },
  { category: "СКИДКА", value: "30%", variant: "discount" },
  { category: "БЕСПЛАТНЫЕ", value: "6 часов", variant: "free" },
  { category: "СКИДКА", value: "20%", variant: "discount" },
  { category: "ПОПРОБУЙТЕ", value: "завтра", variant: "retry" },
  { category: "СКИДКА", value: "15%", variant: "discount" },
  { category: "БЕСПЛАТНЫЕ", value: "3 часа", variant: "free" },
];

/** Дней подряд с реальным призом (не «завтра»); 7 — гарантированная награда */
export const WHEEL_MAX_STREAK = 7;

export const WHEEL_STRIP_GAP_PX = 6;

export const WHEEL_COPY = {
  subtitle:
    "Испытайте удачу раз в день и выигрывайте бонусы для VPN!",
  /** Перенос строки в подзаголовке карточки колеса */
  subtitleBreakAt: 26,
  streakHint:
    "Крути колесо 7 дней подряд без пропусков и получи на 7-й день гарантированный 1 день подписки!",
} as const;

export const WHEEL_TIMING = {
  spinMs: 4200,
  cooldownMs: 24 * 60 * 60 * 1000,
} as const;
