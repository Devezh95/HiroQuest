import type { WheelStripCell } from "../../lib/wheel/prizes";
import { PrizeIcon } from "./WheelIcons";
import styles from "./WheelOfFortune.module.css";

interface WheelViewportProps {
 viewportRef: React.RefObject<HTMLDivElement | null>;  // ← ИЗМЕНЕНО
  stripRef: React.RefObject<HTMLDivElement | null>;     // ← ИЗМЕНЕНО
  strip: WheelStripCell[];
  translateX: number;
  transition: string | undefined;
  lockedIndex: number;
  isSpinning: boolean;
  onTransitionEnd: (e: React.TransitionEvent<HTMLDivElement>) => void;
}

export function WheelViewport({
  viewportRef,
  stripRef,
  strip,
  translateX,
  transition,
  lockedIndex,
  isSpinning,
  onTransitionEnd,
}: WheelViewportProps) {
  return (
    <div className={styles.wheelShell}>
      <div className={styles.markers}>
        <div className={styles.markerPointer} aria-hidden />
      </div>
      <div ref={viewportRef} className={styles.viewport}>
        <div className={styles.stripY}>
          <div
            ref={stripRef}
            className={styles.strip}
            style={{
              transform: `translate3d(${translateX}px,0,0)`,
              transition,
            }}
            onTransitionEnd={onTransitionEnd}
          >
            {strip.map((cell) => {
              const isCenter = !isSpinning && cell.index === lockedIndex;
              return (
                <div
                  key={cell.key}
                  data-wheel-card
                  className={`${styles.prize} ${isCenter ? styles.prizeActive : ""}`}
                >
                  <span className={styles.prizeCat}>
                    {cell.prize.category}
                  </span>
                  <PrizeIcon variant={cell.prize.variant} />
                  <span className={styles.prizeVal}>
                    {cell.prize.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
