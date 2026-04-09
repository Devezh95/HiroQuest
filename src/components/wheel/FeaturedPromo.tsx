// components/wheel/FeaturedPromo.tsx
import { Badge } from "../ui";  // ← ТОЛЬКО Badge
import styles from "./WheelOfFortune.module.css";

export function FeaturedPromo() {
  return (
    <article className={styles.featured}>
      <Badge variant="featured">Доступен</Badge>
      <h3 className={styles.featuredTitle}>Расскажи о HIRO</h3>
      <p className={styles.featuredText}>
        Просто напиши пост/статью о нас в крупном канале или на своей странице в
        соцсетях со ссылкой на нас. Пришли ссылку на пост/статью — и мы
        начислим тебе от 15 до 90 дней VPN бесплатно! Чем больше охват, тем
        длиннее подарок!
      </p>
      <button type="button" className={styles.featuredBtn}>
        Отправить ссылки
      </button>
    </article>
  );
}
