import { useEffect, useState } from "react";
import {
  readWheelNextSpin,
  removeWheelNextSpin,
  writeWheelNextSpin,
} from "../lib/storage/wheelStorage";


export function useWheelCooldown() {
  const [nextSpinAt, setNextSpinAt] = useState<number | null>(() =>
    readWheelNextSpin()
  );

  useEffect(() => {
    if (nextSpinAt == null) return;
    if (Date.now() >= nextSpinAt) {
      removeWheelNextSpin();
      setNextSpinAt(null);
      return;
    }
    const id = window.setInterval(() => {
      if (Date.now() >= nextSpinAt) {
        removeWheelNextSpin();
        setNextSpinAt(null);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [nextSpinAt]);

  const scheduleNextSpin = (timestamp: number) => {
    writeWheelNextSpin(timestamp);
    setNextSpinAt(timestamp);
  };

  return { nextSpinAt, setNextSpinAt, scheduleNextSpin };
}
