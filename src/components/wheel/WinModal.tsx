import { useId } from "react";
import type { WheelPrize } from "../../config/wheel";
import { parseFreePrizeValue, prizeIconSrc } from "../../lib/wheel/prizes";
import styles from "./WheelOfFortune.module.css";

type WinModalProps = {
  prize: WheelPrize;
  onClose: () => void;
};

export function WinModal({ prize, onClose }: WinModalProps) {
  const uid = useId();
  const headId = `${uid}-head`;
  const hintId = `${uid}-hint`;
  const freeParts =
    prize.variant === "free" ? parseFreePrizeValue(prize.value) : null;

  return (
    <div
      className={styles.modalRoot}
      role="dialog"
      aria-modal="true"
      aria-labelledby={headId}
      aria-describedby={hintId}
    >
      <button
        type="button"
        className={styles.modalBackdrop}
        aria-label="Закрыть"
        onClick={onClose}
      />
      <div className={styles.modalPanel}>
        <button
          type="button"
          className={styles.modalClose}
          aria-label="Закрыть"
          onClick={onClose}
        >
          ×
        </button>

        {prize.variant === "retry" ? (
          <>
            <h2 id={headId} className={styles.modalRetryHeading}>
              В другой раз повезёт!
            </h2>
            <p id={hintId} className={styles.modalSrOnly}>
              Попробуйте зайти завтра снова.
            </p>
            <div className={styles.modalPrizeRow}>
              <span className={styles.modalRetryLeft}>попробуйте</span>
              <img
                src={prizeIconSrc("retry")}
                alt=""
                className={styles.modalPrizeIcon}
                width={100}
                height={100}
                draggable={false}
              />
              <span className={styles.modalRetryRight}>завтра</span>
            </div>
          </>
        ) : (
          <>
            <div id={headId} className={styles.modalCongrats}>
              <p className={styles.modalCongratsLine1}>Поздравляем!</p>
              <p className={styles.modalCongratsLine2}>Вы выиграли</p>
            </div>
            {prize.variant === "discount" ? (
              <>
                <div className={styles.modalPrizeRow}>
                  <span className={styles.modalPrizeSide}>СКИДКА</span>
                  <img
                    src={prizeIconSrc("discount")}
                    alt=""
                    className={styles.modalPrizeIcon}
                    width={100}
                    height={100}
                    draggable={false}
                  />
                  <span className={styles.modalDiscountValue}>{prize.value}</span>
                </div>
                <p id={hintId} className={styles.modalHint}>
                  Активируйте в течение 24 часов
                </p>
              </>
            ) : (
              <>
                <div className={styles.modalPrizeRow}>
                  <span className={styles.modalPrizeSide}>БЕСПЛАТНЫЕ</span>
                  <img
                    src={prizeIconSrc("free")}
                    alt=""
                    className={styles.modalPrizeIcon}
                    width={100}
                    height={100}
                    draggable={false}
                  />
                  <div className={styles.modalFreeValue}>
                    {freeParts?.num ? (
                      <>
                        <span className={styles.modalFreeNum}>{freeParts.num}</span>
                        <span className={styles.modalFreeUnit}>{freeParts.rest}</span>
                      </>
                    ) : (
                      <span className={styles.modalDiscountValue}>{prize.value}</span>
                    )}
                  </div>
                </div>
                <p id={hintId} className={styles.modalHint}>
                  Они уже добавлены к вашей подписке
                </p>
              </>
            )}
          </>
        )}

        <button type="button" className={styles.modalCta} onClick={onClose}>
          Продолжить
        </button>
      </div>
    </div>
  );
}
