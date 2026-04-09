import { WHEEL_COPY } from "../../config/wheel";
import type { StreakHighlight } from "../../lib/wheel/prizes";
import styles from "./WheelOfFortune.module.css";

type StreakBarProps = {
  highlight: StreakHighlight;
};

export function StreakBar({ highlight }: StreakBarProps) {
  return (
    <div className={styles.streak}>
      <p className={styles.streakText}>{WHEEL_COPY.streakHint}</p>
      <div
        className={styles.streakBar}
        role="list"
        aria-label="Прогресс семидневной серии"
      >
        {Array.from({ length: 7 }, (_, i) => {
          const active = highlight.slotActive(i);
          const isStart = active && i === highlight.firstActive;
          const isEnd = active && i === highlight.lastActive;
          const fillClass = [
            styles.streakTrackFill,
            isStart ? styles.streakTrackFillStart : "",
            isEnd ? styles.streakTrackFillEnd : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div key={i} className={styles.streakSlot} role="listitem">
              <div className={styles.streakTrack} aria-hidden>
                {active ? <div className={fillClass} /> : null}
              </div>
              <div className={styles.streakSlotLabel}>
                {i === 6 ? (
                  <div className={styles.streakFinal}>
                    <img
                      src="/TimeGift.svg"
                      alt=""
                      className={styles.streakGiftImg}
                      width={44}
                      height={44}
                      draggable={false}
                    />
                    <span className={styles.streakNumOnGift}>7</span>
                  </div>
                ) : (
                  <span className={styles.streakNum}>{i + 1}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
