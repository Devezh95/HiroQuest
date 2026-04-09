import type { Quest, QuestId } from "../types/quest";

export const QUEST_BUTTON_ICONS: Record<QuestId, string | undefined> = {
  review: undefined,
  share: "/ShareIcon.svg",
  likes: "/GooglePlayIcon.svg",
  google: undefined,
  yandex: undefined,
  tg: "/TelegramIcon.svg",
};

export const QUESTS: Quest[] = [
  {
    id: "review",
    title: "Оставь отзыв",
    description:
      "Поделитесь своим мнением о HiroVPN и получите 3 дня VPN бесплатно!",
    action: "Оставить отзыв",
    completed: false,
  },
  {
    id: "share",
    title: "Поделиться с друзьями",
    description: "Пригласите друга в HiroVPN и получите 1 день VPN бесплатно!",
    action: "Поделиться",
    completed: false,
  },
  {
    id: "likes",
    title: "Поддержите нас лайками",
    description:
      "Поставьте лайки 5 комментариям, с которыми вы согласны, и мы подарим вам 2 дня VPN бесплатно!",
    action: "Поддержать",
    completed: false,
  },
  {
    id: "google",
    title: "Оцени нас в Google Картах",
    description: "Поделись впечатлением и получи 1 день VPN в подарок!",
    action: "Оценить",
    completed: false,
  },
  {
    id: "yandex",
    title: "Оцени нас в Яндекс Картах",
    description: "Поделись впечатлением и получи 1 день VPN в подарок!",
    action: "Оценить",
    completed: false,
  },
  {
    id: "tg",
    title: "Подписаться на TG-канал",
    description:
      "Подпишитесь на канал HIroVPN - получайте новости и апдейты самыми первыми, а так же 1 день VPN бесплатно!",
    action: "Подписаться",
    completed: false,
  },
];
