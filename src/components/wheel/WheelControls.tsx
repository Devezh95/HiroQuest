import { CooldownTimer } from "./CooldownTimer";
import { GiftIcon } from "./WheelIcons";
import { StreakBar } from "./StreakBar";
import type { StreakHighlight } from "../../lib/wheel/prizes";
import styles from "./WheelOfFortune.module.css";

interface WheelControlsProps {
  onCooldown: boolean;
  nextSpinAt: number | null;
  streakClaimReady: boolean;
  layoutReady: boolean;
  isSpinning: boolean;
  streakHighlight: StreakHighlight;
  onSpin: () => void;
  onClaimStreak: () => void;
}

export function WheelControls({
  onCooldown,
  nextSpinAt,
  streakClaimReady,
  layoutReady,
  isSpinning,
  streakHighlight,
  onSpin,
  onClaimStreak,
}: WheelControlsProps) {
  return (
    <>
      {onCooldown && nextSpinAt ? (
        <CooldownTimer endsAt={nextSpinAt} />
      ) : streakClaimReady ? null : (
        <button
          type="button"
          className={styles.cta}
          onClick={onSpin}
          disabled={!layoutReady || isSpinning}
        >
          {isSpinning ? "Крутим…" : "Испытать удачу"}
          <GiftIcon small />
        </button>
      )}

      <StreakBar highlight={streakHighlight} />

      {streakClaimReady ? (
        <button
          type="button"
          className={`${styles.cta} ${styles.ctaClaim}`}
          onClick={onClaimStreak}
        >
          Забрать награду
          <GiftIcon small red />
        </button>
      ) : null}
    </>
  );
}
