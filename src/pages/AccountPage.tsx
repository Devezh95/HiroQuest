import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { WheelOfFortune } from "../components/wheel";
import {
  QuestCardsGrid,
  QuestsPanelHeader,
} from "../components/QuestSection";
import questsStyles from "../components/QuestSection.module.css";
import styles from "./AccountPage.module.css";

export function AccountPage() {
  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1 className={styles.title}>Аккаунт</h1>
          <div
            className={questsStyles.questsBlock}
            aria-labelledby="page-quests-heading"
          >
            <QuestsPanelHeader />
            <div className={styles.wheelWrap}>
              <WheelOfFortune />
            </div>
            <QuestCardsGrid />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
