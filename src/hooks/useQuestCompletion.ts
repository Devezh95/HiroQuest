// hooks/useQuestCompletion.ts
import { useCallback, useState } from "react";
import { QUESTS } from "../config/quests";
import type { QuestCompletionMap } from "../types/quest";

export function useQuestCompletion() {
  const [completedById, setCompletedById] = useState<QuestCompletionMap>(
    () => Object.fromEntries(
      QUESTS.map((q) => [q.id, Boolean(q.completed)])
    ) as QuestCompletionMap
  );

  const markDone = useCallback((id: string) => {
    setCompletedById((prev) => ({ ...prev, [id]: true }));
  }, []);

  return { quests: QUESTS, completedById, markDone };
}
