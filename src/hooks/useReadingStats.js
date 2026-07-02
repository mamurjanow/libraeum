import { useEffect, useMemo } from "react";
import { useUser } from "../context/UserContext";
import { useFavorites } from "../context/FavoritesContext";

/**
 * Combines UserContext (reading progress, reviews, streak) with
 * FavoritesContext (favorites count) to produce a single stats object,
 * and re-checks achievement unlocks whenever the underlying data changes.
 */
export function useReadingStats() {
  const { favorites } = useFavorites();
  const { buildStats, checkAchievements } = useUser();

  const stats = useMemo(() => buildStats(favorites.length), [buildStats, favorites.length]);

  useEffect(() => {
    checkAchievements(favorites.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [favorites.length, stats.booksRead, stats.reviewsCount, stats.streak]);

  return stats;
}
