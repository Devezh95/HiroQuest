import { useEffect, useState } from "react";
import styles from "./WheelOfFortune.module.css";

type CooldownTimerProps = {
  endsAt: number;
};

export function CooldownTimer({ endsAt }: CooldownTimerProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [endsAt]);

  const total = Math.max(0, Math.floor((endsAt - now) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  const hh = pad(h);
  const mm = pad(m);
  const ss = pad(s);

  const digitPair = (pair: string) => (
    <>
      <span className={styles.cooldownDigit}>{pair[0]}</span>
      <span className={styles.cooldownDigit}>{pair[1]}</span>
    </>
  );

  return (
    <div
      className={styles.cooldownWrap}
      role="timer"
      aria-live="polite"
      aria-label={`Осталось ${hh}:${mm}:${ss}`}
    >
      <div className={styles.cooldownGrid}>
        <div className={styles.cooldownPair}>{digitPair(hh)}</div>
        <span className={styles.cooldownColon} aria-hidden>
          :
        </span>
        <div className={styles.cooldownPair}>{digitPair(mm)}</div>
        <span className={styles.cooldownColon} aria-hidden>
          :
        </span>
        <div className={styles.cooldownPair}>{digitPair(ss)}</div>
        <span className={styles.cooldownUnitLabel}>Часы</span>
        <span className={styles.cooldownUnitLabel}>Минуты</span>
        <span className={styles.cooldownUnitLabel}>Секунды</span>
      </div>
    </div>
  );
}
