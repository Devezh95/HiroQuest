import type { WheelPrize } from "../../config/wheel";
import { PRIZE_CYCLE, WHEEL_MAX_STREAK } from "../../config/wheel";

export type WheelStripCell = {
  key: string;
  index: number;
  prize: WheelPrize;
};

export type StreakHighlight = {
  slotActive: (slotIndex: number) => boolean;
  firstActive: number;
  lastActive: number;
};

export function prizeAt(index: number): WheelPrize {
  const len = PRIZE_CYCLE.length;
  const mod = ((index % len) + len) % len;
  return PRIZE_CYCLE[mod];
}

export function buildStrip(fromIndex: number, count: number): WheelStripCell[] {
  return Array.from({ length: count }, (_, i) => {
    const idx = fromIndex + i;
    return { key: `${idx}`, index: idx, prize: prizeAt(idx) };
  });
}

export function computeStreakHighlight(completedDays: number): StreakHighlight {
  const n = Math.max(0, Math.min(WHEEL_MAX_STREAK, Math.floor(completedDays)));
  const slotActive = (slotIndex: number) =>
    slotIndex === WHEEL_MAX_STREAK - 1 ? n >= WHEEL_MAX_STREAK : slotIndex < n;
  const activeSlots = [0, 1, 2, 3, 4, 5, 6].filter(slotActive);
  const firstActive = activeSlots.length ? activeSlots[0] : -1;
  const lastActive = activeSlots.length
    ? activeSlots[activeSlots.length - 1]
    : -1;
  return { slotActive, firstActive, lastActive };
}

export function parseFreePrizeValue(
  value: string
): { num: string; rest: string } {
  const m = value.trim().match(/^(\d+)\s*(.+)$/u);
  if (m) {
    return { num: m[1], rest: ` ${m[2]}` };
  }
  return { num: "", rest: value };
}

export function prizeIconSrc(variant: WheelPrize["variant"]): string {
  switch (variant) {
    case "retry":
      return "/UnluckGift.svg";
    case "free":
      return "/TimeGift.svg";
    case "discount":
    default:
      return "/PercentGift.svg";
  }
}
