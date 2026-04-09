import styles from "./QuestSection.module.css";
import { QUEST_BUTTON_ICONS } from "../config/quests";
import { useQuestCompletion } from "../hooks/useQuestCompletion";
import { Badge } from "./ui";

export type { Quest, QuestId } from "../types/quest";

export function QuestsPanelHeader() {
  return (
    <div className={styles.panelHeader}>
      <h2 id="page-quests-heading" className={styles.panelTitle}>
        Квесты
      </h2>
      <button
        type="button"
        className={styles.panelClose}
        aria-label="Закрыть блок квестов"
      >
        <img
          src="/CloseIcon.svg"
          alt=""
          className={styles.panelCloseIcon}
          width={24}
          height={24}
          draggable={false}
        />
      </button>
    </div>
  );
}

export function QuestCardsGrid() {
  const { quests, completedById, markDone } = useQuestCompletion();

  return (
    <div className={styles.grid}>
      {quests.map((q) => {
        const completed = completedById[q.id] ?? false;
        return (
          <article key={q.id} className={styles.card}>
            <Badge variant={completed ? "completed" : "available"}>
              {completed ? "Выполнен" : "Доступен"}
            </Badge>
            <h3 className={styles.cardTitle}>{q.title}</h3>
            <p className={styles.cardText}>{q.description}</p>
            {!completed ? (
              <button
                type="button"
                className={styles.cardBtn}
                onClick={() => markDone(q.id)}
              >
                <span>{q.action}</span>
                {QUEST_BUTTON_ICONS[q.id] ? (
                  <img
                    src={QUEST_BUTTON_ICONS[q.id]}
                    alt=""
                    className={styles.cardBtnIcon}
                    width={20}
                    height={20}
                    draggable={false}
                  />
                ) : null}
              </button>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
