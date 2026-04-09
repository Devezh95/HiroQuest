import type { WheelPrize } from "../../config/wheel";
import { prizeIconSrc } from "../../lib/wheel/prizes";
import styles from "./WheelOfFortune.module.css";

type PrizeIconProps = { variant: WheelPrize["variant"] };

export function PrizeIcon({ variant }: PrizeIconProps) {
  return (
    <img
      src={prizeIconSrc(variant)}
      alt=""
      className={styles.prizeIcon}
      width={64}
      height={64}
      draggable={false}
    />
  );
}

type GiftIconProps = { small?: boolean; red?: boolean };

export function GiftIcon({ small, red }: GiftIconProps) {
  const s = small ? 22 : 48;
  return (
    <img
      src={red ? "/GiftIconRed.svg" : "/GiftIcon.svg"}
      alt=""
      className={small ? styles.iconGiftSm : styles.iconGift}
      width={s}
      height={s}
      draggable={false}
    />
  );
}
