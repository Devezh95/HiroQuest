import { FOOTER_DOWNLOADS, FOOTER_PAY_METHODS } from "../config/footerContent";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerShell}>
        <div className={styles.columnsPanel}>
          <div className={styles.grid}>
            <div className={`${styles.col} ${styles.colKelly}`}>
              <header className={styles.footerBrandHeader}>
                <img
                  src="/logoSmallIcon.svg"
                  alt="HIRO VPN"
                  className={styles.footerLogoImg}
                  width={65}
                  height={24}
                  draggable={false}
                />
              </header>
              <ul className={styles.links}>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
                <li>
                  <a href="#tariffs">Тарифы</a>
                </li>
                <li>
                  <a href="#blog">Блог</a>
                </li>
                <li>
                  <a href="#routers">Роутеры</a>
                </li>
                <li>
                  <a href="#partners">Партнёрам</a>
                </li>
                <li>
                  <a href="#account">Аккаунт</a>
                </li>
              </ul>
            </div>
            <div className={`${styles.col} ${styles.colKelly}`}>
              <h3 className={styles.footerColHeading}>Скачать</h3>
              <div className={styles.dlList}>
                {FOOTER_DOWNLOADS.map((d) => (
                  <a key={d.label} href="#download" className={styles.dlItem}>
                    <img
                      src={d.icon}
                      alt=""
                      className={styles.dlIcon}
                      width={20}
                      height={20}
                      draggable={false}
                    />
                    {d.label}
                  </a>
                ))}
              </div>
            </div>
            <div className={`${styles.col} ${styles.colKelly}`}>
              <h3 className={styles.footerColHeading}>Способы оплаты</h3>
              <div className={styles.payList} aria-label="Платёжные системы">
                {FOOTER_PAY_METHODS.map((p) => (
                  <div key={p.label} className={styles.payItem}>
                    <img
                      src={p.icon}
                      alt=""
                      className={styles.payIcon}
                      width={20}
                      height={20}
                      draggable={false}
                    />
                    <span>{p.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`${styles.col} ${styles.supportCol}`}>
              <h3 className={styles.footerColHeading}>Поддержка 24/7</h3>
              <a href="https://t.me/" className={styles.tgBtn}>
                <span>Telegram</span>
                <img
                  src="/TelegramIcon.svg"
                  alt=""
                  className={styles.tgBtnIcon}
                  width={22}
                  height={22}
                  draggable={false}
                />
              </a>
              <div className={styles.supportLegal}>
                <a href="#offer">Публичная оферта</a>
                <a href="#terms">Пользовательское соглашение</a>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.copyPanel}>
          <p className={styles.copy}>
            © 2026 Walle Development Limited. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
