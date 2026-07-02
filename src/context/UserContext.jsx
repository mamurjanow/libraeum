import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { ACHIEVEMENTS } from "../data/achievements";

const UserContext = createContext(null);

const STORAGE_KEYS = {
  PROFILE:      "libraeum_profile",
  PROGRESS:     "libraeum_reading_progress",   // { [bookId]: { page, totalPages, lastOpened, completed } }
  COMPLETED:    "libraeum_completed_books",     // [bookId, ...]
  BOOKMARKS:    "libraeum_bookmarks",           // { [bookId]: [pageNum, ...] }
  REVIEWS:      "libraeum_reviews",             // { [bookId]: [{ id, name, rating, text, date }] }
  ACHIEVEMENTS: "libraeum_unlocked_achievements",
  STREAK:       "libraeum_streak",              // { count, lastReadDate }
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota errors */
  }
}

function daysBetween(d1, d2) {
  const a = new Date(d1).setHours(0, 0, 0, 0);
  const b = new Date(d2).setHours(0, 0, 0, 0);
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

const DEFAULT_PROFILE = {
  name: "Reader",
  avatar: "🧑‍💼",
  favoriteGenre: "",
};

export function UserProvider({ children }) {
  const [profile, setProfileState]   = useState(() => readJSON(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE));
  const [progress, setProgress]      = useState(() => readJSON(STORAGE_KEYS.PROGRESS, {}));
  const [completed, setCompleted]    = useState(() => readJSON(STORAGE_KEYS.COMPLETED, []));
  const [bookmarks, setBookmarks]    = useState(() => readJSON(STORAGE_KEYS.BOOKMARKS, {}));
  const [reviews, setReviews]        = useState(() => readJSON(STORAGE_KEYS.REVIEWS, {}));
  const [unlockedAchievements, setUnlockedAchievements] = useState(() =>
    readJSON(STORAGE_KEYS.ACHIEVEMENTS, [])
  );
  const [streakData, setStreakData]  = useState(() =>
    readJSON(STORAGE_KEYS.STREAK, { count: 0, lastReadDate: null })
  );
  const [justUnlocked, setJustUnlocked] = useState(null); // achievement to show a toast for

  // ── Persist to localStorage ──────────────────────────────
  useEffect(() => writeJSON(STORAGE_KEYS.PROFILE, profile), [profile]);
  useEffect(() => writeJSON(STORAGE_KEYS.PROGRESS, progress), [progress]);
  useEffect(() => writeJSON(STORAGE_KEYS.COMPLETED, completed), [completed]);
  useEffect(() => writeJSON(STORAGE_KEYS.BOOKMARKS, bookmarks), [bookmarks]);
  useEffect(() => writeJSON(STORAGE_KEYS.REVIEWS, reviews), [reviews]);
  useEffect(() => writeJSON(STORAGE_KEYS.ACHIEVEMENTS, unlockedAchievements), [unlockedAchievements]);
  useEffect(() => writeJSON(STORAGE_KEYS.STREAK, streakData), [streakData]);

  // ── Profile ───────────────────────────────────────────────
  const updateProfile = useCallback((patch) => {
    setProfileState((p) => ({ ...p, ...patch }));
  }, []);

  // ── Streak tracking ───────────────────────────────────────
  const registerReadingActivity = useCallback(() => {
    const today = new Date().toISOString().slice(0, 10);
    setStreakData((prev) => {
      if (prev.lastReadDate === today) return prev; // already counted today
      const diff = prev.lastReadDate ? daysBetween(prev.lastReadDate, today) : null;
      if (diff === 1) {
        return { count: prev.count + 1, lastReadDate: today };
      }
      if (diff === 0 || diff === null) {
        return { count: Math.max(1, prev.count), lastReadDate: today };
      }
      // streak broken
      return { count: 1, lastReadDate: today };
    });
  }, []);

  // ── Reading progress ──────────────────────────────────────
  const updateProgress = useCallback((bookId, page, totalPages) => {
    registerReadingActivity();
    setProgress((prev) => ({
      ...prev,
      [bookId]: {
        page,
        totalPages,
        lastOpened: new Date().toISOString(),
        completed: prev[bookId]?.completed || false,
      },
    }));
  }, [registerReadingActivity]);

  const markBookCompleted = useCallback((bookId) => {
    setCompleted((prev) => (prev.includes(bookId) ? prev : [...prev, bookId]));
    setProgress((prev) => ({
      ...prev,
      [bookId]: { ...(prev[bookId] || {}), completed: true, lastOpened: new Date().toISOString() },
    }));
  }, []);

  const getProgress = useCallback((bookId) => progress[bookId] || null, [progress]);
  const isCompleted = useCallback((bookId) => completed.includes(bookId), [completed]);

  // ── Bookmarks ──────────────────────────────────────────────
  const toggleBookmark = useCallback((bookId, pageNum) => {
    setBookmarks((prev) => {
      const existing = prev[bookId] || [];
      const has = existing.includes(pageNum);
      return {
        ...prev,
        [bookId]: has ? existing.filter((p) => p !== pageNum) : [...existing, pageNum].sort((a, b) => a - b),
      };
    });
  }, []);

  const getBookmarks = useCallback((bookId) => bookmarks[bookId] || [], [bookmarks]);

  // ── Reviews ────────────────────────────────────────────────
  const addReview = useCallback((bookId, { rating, text }) => {
    const review = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      name: profile.name || "Reader",
      rating,
      text,
      date: new Date().toISOString(),
    };
    setReviews((prev) => ({
      ...prev,
      [bookId]: [review, ...(prev[bookId] || [])],
    }));
    return review.id;
  }, [profile.name]);

  const updateReview = useCallback((bookId, reviewId, { rating, text }) => {
    setReviews((prev) => ({
      ...prev,
      [bookId]: (prev[bookId] || []).map((r) =>
        r.id === reviewId ? { ...r, rating, text, date: new Date().toISOString() } : r
      ),
    }));
  }, []);

  const deleteReview = useCallback((bookId, reviewId) => {
    setReviews((prev) => ({
      ...prev,
      [bookId]: (prev[bookId] || []).filter((r) => r.id !== reviewId),
    }));
  }, []);

  const getReviews = useCallback((bookId) => reviews[bookId] || [], [reviews]);

  const totalReviewsCount = useMemo(
    () => Object.values(reviews).reduce((sum, arr) => sum + arr.length, 0),
    [reviews]
  );

  // ── Stats (derived) ───────────────────────────────────────
  const buildStats = useCallback(
    (favoritesCount) => {
      const totalPagesRead = Object.values(progress).reduce((sum, p) => {
        if (p.completed) return sum + (p.totalPages || 0);
        return sum + (p.page || 0);
      }, 0);

      return {
        booksRead: completed.length,
        favoritesCount,
        reviewsCount: totalReviewsCount,
        pagesRead: totalPagesRead,
        streak: streakData.count,
        currentlyReading: Object.entries(progress)
          .filter(([, p]) => !p.completed && p.page > 0)
          .map(([bookId, p]) => ({ bookId: Number(bookId), ...p })),
      };
    },
    [completed, progress, streakData, totalReviewsCount]
  );

  // ── Achievements check ────────────────────────────────────
  const checkAchievements = useCallback(
    (favoritesCount) => {
      const stats = buildStats(favoritesCount);
      const newlyUnlocked = [];
      ACHIEVEMENTS.forEach((a) => {
        if (!unlockedAchievements.includes(a.id) && a.check(stats)) {
          newlyUnlocked.push(a.id);
        }
      });
      if (newlyUnlocked.length > 0) {
        setUnlockedAchievements((prev) => [...prev, ...newlyUnlocked]);
        setJustUnlocked(newlyUnlocked[newlyUnlocked.length - 1]);
      }
      return stats;
    },
    [buildStats, unlockedAchievements]
  );

  const clearJustUnlocked = useCallback(() => setJustUnlocked(null), []);

  // ── Recently opened / completed (for History page) ────────
  const getHistory = useCallback(() => {
    const opened = Object.entries(progress)
      .map(([bookId, p]) => ({ bookId: Number(bookId), ...p }))
      .sort((a, b) => new Date(b.lastOpened) - new Date(a.lastOpened));
    return opened;
  }, [progress]);

  const value = {
    profile, updateProfile,
    progress, updateProgress, getProgress, markBookCompleted, isCompleted,
    bookmarks, toggleBookmark, getBookmarks,
    reviews, addReview, updateReview, deleteReview, getReviews, totalReviewsCount,
    unlockedAchievements, checkAchievements, justUnlocked, clearJustUnlocked,
    streak: streakData.count,
    buildStats,
    getHistory,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
