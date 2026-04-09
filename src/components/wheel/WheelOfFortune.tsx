// components/wheel/WheelOfFortune.tsx
import { useEffect, useState } from "react";
import { WHEEL_COPY } from "../../config/wheel";
import type { WheelPrize } from "../../config/wheel";
import { useWheelState } from "./WheelState";
import { WheelViewport } from "./WheelViewport";
import { WheelControls } from "./WheelControls";
import { FeaturedPromo } from "./FeaturedPromo";
import { WinModal } from "./WinModal";
import styles from "./WheelOfFortune.module.css";

export function WheelOfFortune() {
  const [wonPrize, setWonPrize] = useState<WheelPrize | null>(null);

  const state = useWheelState({
    onWinPrize: (prize) => setWonPrize(prize),
  });

  const showWheel = !state.onCooldown && !state.streakClaimReady;

  // Закрытие модала по Escape
  useEffect(() => {
    if (!wonPrize) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWonPrize(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [wonPrize]);

  const closeModal = () => setWonPrize(null);

  return (
    <section className={styles.section} aria-labelledby="wheel-title">
      {wonPrize ? <WinModal prize={wonPrize} onClose={closeModal} /> : null}

      <div className={styles.wheelRow}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardHeaderText}>
              <h2 id="wheel-title" className={styles.title}>
                Колесо фортуны
              </h2>
              <p className={styles.subtitle}>
                {WHEEL_COPY.subtitle.slice(0, WHEEL_COPY.subtitleBreakAt)}
                <br />
                {WHEEL_COPY.subtitle
                  .slice(WHEEL_COPY.subtitleBreakAt)
                  .trimStart()}
              </p>
            </div>
            <img
              src="/FortuneWheelIcon.svg"
              alt=""
              className={styles.cardHeaderArt}
              width={140}
              height={140}
              draggable={false}
            />
          </div>

          {showWheel ? (
            <WheelViewport
              viewportRef={state.viewportRef}
              stripRef={state.stripRef}
              strip={state.strip}
              translateX={state.translateX}
              transition={state.transition}
              lockedIndex={state.lockedIndex}
              isSpinning={state.isSpinning}
              onTransitionEnd={state.onStripTransitionEnd}
            />
          ) : null}

          <WheelControls
            onCooldown={state.onCooldown}
            nextSpinAt={state.nextSpinAt}
            streakClaimReady={state.streakClaimReady}
            layoutReady={state.layoutReady}
            isSpinning={state.isSpinning}
            streakHighlight={state.streakHighlight}
            onSpin={state.spin}
            onClaimStreak={state.claimStreakReward}
          />
        </div>

        <FeaturedPromo />
      </div>
    </section>
  );
}
