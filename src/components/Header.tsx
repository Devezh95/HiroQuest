import { useCallback, useRef, useState } from "react";
import { useDismissOnOutsideAndEscape } from "../hooks/useDismissOnOutsideAndEscape";
import styles from "./Header.module.css";

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M2.5 4.25L6 7.75L9.5 4.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerWrapRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useDismissOnOutsideAndEscape(menuOpen, burgerWrapRef, closeMenu);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div
          className={`${styles.burgerWrap} ${styles.onlyCompact}`}
          ref={burgerWrapRef}
        >
          <button
            type="button"
            className={styles.burger}
            aria-expanded={menuOpen}
            aria-controls="header-nav-dropdown"
            aria-haspopup="menu"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
          {menuOpen ? (
            <div
              id="header-nav-dropdown"
              className={styles.navDropdown}
              role="menu"
              aria-label="Навигация"
            >
              <a href="#faq" role="menuitem" className={styles.dropdownLink} onClick={closeMenu}>
                FAQ
              </a>
              <a
                href="#tariffs"
                role="menuitem"
                className={styles.dropdownLink}
                onClick={closeMenu}
              >
                Тарифы
              </a>
              <button
                type="button"
                role="menuitem"
                className={styles.dropdownBtnPrimary}
                onClick={closeMenu}
              >
                Скачать
              </button>
              <a href="#blog" role="menuitem" className={styles.dropdownLink} onClick={closeMenu}>
                Блог
              </a>
              <button
                type="button"
                role="menuitem"
                className={styles.dropdownLinkBtn}
                onClick={closeMenu}
              >
                Аккаунт
              </button>
            </div>
          ) : null}
        </div>

        <a href="#/" className={styles.logoLink} onClick={closeMenu}>
          <img
            src="/Logo.svg"
            alt="HIRO VPN"
            className={styles.logoImg}
            width={118}
            height={44}
          />
        </a>

        <a href="#faq" className={`${styles.navLink} ${styles.onlyDesktop}`}>
          FAQ
        </a>
        <a href="#tariffs" className={`${styles.navLink} ${styles.onlyDesktop}`}>
          Тарифы
        </a>
        <button
          type="button"
          className={`${styles.download} ${styles.onlyDesktop}`}
        >
          Скачать
        </button>
        <a href="#blog" className={`${styles.navLink} ${styles.onlyDesktop}`}>
          Блог
        </a>
        <button type="button" className={`${styles.account} ${styles.onlyDesktop}`}>
          Аккаунт
        </button>
        <button
          type="button"
          className={styles.lang}
          aria-haspopup="listbox"
          aria-expanded="false"
          aria-label="Язык: Русский"
        >
          РУ
          <ChevronDown className={styles.langChevron} />
        </button>
      </div>
    </header>
  );
}
