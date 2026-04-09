import { useCallback, useMemo, useState } from "react";
import type { WheelPrize } from "../config/wheel";
import { WHEEL_MAX_STREAK } from "../config/wheel";
import { readWheelStreak, writeWheelStreak } from "../lib/storage/wheelStorage";

export function useWheelStreak() {
  const [streak, setStreak] = useState(() => readWheelStreak());

  const streakClaimReady = useMemo(
    () => streak >= WHEEL_MAX_STREAK,
    [streak]
  );

  const reset = useCallback(() => {
    setStreak(0);
    writeWheelStreak(0);
  }, []);

  const registerWin = useCallback((prize: WheelPrize) => {
    if (prize.variant === "retry") return;
    setStreak((prev) => {
      const next = Math.min(WHEEL_MAX_STREAK, prev + 1);
      writeWheelStreak(next);
      return next;
    });
  }, []);

  return { streak, streakClaimReady, reset, registerWin };
}
