export const ACHIEVEMENTS = [
  {
    id: "first_book",
    emoji: "📚",
    nameKey: "achievement_first_book_name",
    descKey: "achievement_first_book_desc",
    check: (stats) => stats.booksRead >= 1,
  },
  {
    id: "book_lover",
    emoji: "⭐⭐",
    nameKey: "achievement_book_lover_name",
    descKey: "achievement_book_lover_desc",
    check: (stats) => stats.booksRead >= 5,
  },
  {
    id: "master_reader",
    emoji: "🏆",
    nameKey: "achievement_master_reader_name",
    descKey: "achievement_master_reader_desc",
    check: (stats) => stats.booksRead >= 10,
  },
  {
    id: "collector",
    emoji: "❤️",
    nameKey: "achievement_collector_name",
    descKey: "achievement_collector_desc",
    check: (stats) => stats.favoritesCount >= 20,
  },
  {
    id: "critic",
    emoji: "✍️",
    nameKey: "achievement_critic_name",
    descKey: "achievement_critic_desc",
    check: (stats) => stats.reviewsCount >= 10,
  },
  {
    id: "streak",
    emoji: "🔥",
    nameKey: "achievement_streak_name",
    descKey: "achievement_streak_desc",
    check: (stats) => stats.streak >= 3,
  },
];
