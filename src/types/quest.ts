export type QuestId = "review" | "share" | "likes" | "google" | "yandex" | "tg";

export interface Quest {
  id: QuestId;
  title: string;
  description: string;
  action: string;
  completed?: boolean;
}
export type QuestCompletionMap = Record<QuestId, boolean>;
