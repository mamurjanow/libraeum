import { useState } from "react";
import {
  FaUserCircle,
  FaHeart,
  FaRegCheckCircle,
  MdRateReview,
  MdOutlineAutoStories,
  BsGraphUp,
  FaFire,
  FaTrophy,
  FaEdit,
  FaCheckCircle,
} from "../../components/ui/ReactIcons";

import {
  FaUser,
  FaUserTie,
  FaUserGraduate,
  FaUserAstronaut,
  FaUserNinja,
  FaUserSecret,
  FaUserDoctor,
  FaUserGear,
  FaUserShield,
  FaUserLarge,
  FaHatWizard,
  FaGhost,
  FaDragon,
  FaRobot,
  FaCat,
  FaFeather,
  FaBookOpen,
  FaMasksTheater,
  FaCrown,
  FaCrow,
} from "../../components/ui/ReactIcons";

import { useUser } from "../../context/UserContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useReadingStats } from "../../hooks/useReadingStats";
import { useLocale } from "../../i18n/LocaleContext";
import { CATEGORIES } from "../../data/books";
import AchievementCards from "../../components/achievements/AchievementCards";
import styles from "./Profile.module.css";
import  AVATARS  from "../../data/avatars";



export default function Profile({ books }) {
  const { profile, updateProfile } = useUser();
  const { favorites } = useFavorites();
  const stats = useReadingStats();
  const { t } = useLocale();

  const CurrentAvatar =
    typeof profile.avatar === "number"
      ? AVATARS[profile.avatar] || FaUser
      : FaUser;

  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [pickAvatar, setPickAvatar] = useState(false);

  const handleSaveName = () => {
    if (nameInput.trim()) updateProfile({ name: nameInput.trim() });
    setEditingName(false);
  };

  const currentlyReading = stats.currentlyReading
    .map(({ bookId, page, totalPages }) => {
      const book = books.find((b) => b.id === bookId);
      return book ? { book, page, totalPages } : null;
    })
    .filter(Boolean)
    .slice(0, 3);

  const statCards = [
    {
      icon: <FaRegCheckCircle size={22} />,
      labelKey: "profile_read_count",
      value: stats.booksRead,
      color: "#22c55e",
    },
    {
      icon: <FaHeart size={22} />,
      labelKey: "profile_favorites_count",
      value: favorites.length,
      color: "#ef4444",
    },
    {
      icon: <MdRateReview size={22} />,
      labelKey: "profile_reviews_count",
      value: stats.reviewsCount,
      color: "#a89cf5",
    },
    {
      icon: <MdOutlineAutoStories size={22} />,
      labelKey: "profile_pages_read",
      value: stats.pagesRead,
      color: "#f59e0b",
    },
    {
      icon: <FaFire size={22} />,
      labelKey: "profile_streak",
      value: `${stats.streak} ${t("profile_streak_days")}`,
      color: "#fb923c",
    },
  ];

  return (
    <div className={styles.page}>
      {/* Header card */}
      <div className={styles.profileCard}>
        {/* Avatar */}
        <div
          className={styles.avatarWrap}
          onClick={() => setPickAvatar((o) => !o)}
        >
          <CurrentAvatar size={58} />

          <span className={styles.editAvatarHint}>
            <FaEdit size={12} />
          </span>
        </div>
        {pickAvatar && (
          <div className={styles.avatarPicker}>
            {AVATARS.map((Avatar, index) => (
              <button
                key={index}
                className={`${styles.avatarOption} ${
                  profile.avatar === index ? styles.avatarSelected : ""
                }`}
                onClick={() => {
                  updateProfile({ avatar: index });
                  setPickAvatar(false);
                }}
              >
                <Avatar size={30} />
              </button>
            ))}
          </div>
        )}

        {/* Name */}
        <div className={styles.nameRow}>
          {editingName ? (
            <>
              <input
                className={styles.nameInput}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
                autoFocus
              />
              <button className={styles.saveNameBtn} onClick={handleSaveName}>
                <FaCheckCircle size={16} />
              </button>
            </>
          ) : (
            <>
              <h1 className={styles.name}>{profile.name}</h1>
              <button
                className={styles.editNameBtn}
                onClick={() => {
                  setNameInput(profile.name);
                  setEditingName(true);
                }}
              >
                <FaEdit size={14} /> {t("profile_change_name")}
              </button>
            </>
          )}
        </div>

        {/* Favorite genre */}
        <div className={styles.genreRow}>
          <span className={styles.genreLabel}>
            {t("profile_favorite_genre")}:
          </span>
          <select
            className={styles.genreSelect}
            value={profile.favoriteGenre}
            onChange={(e) => updateProfile({ favoriteGenre: e.target.value })}
          >
            <option value="">—</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats grid */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <BsGraphUp size={20} /> Statistics
        </h2>
        <div className={styles.statsGrid}>
          {statCards.map(({ icon, labelKey, value, color }) => (
            <div key={labelKey} className={styles.statCard}>
              <span className={styles.statIcon} style={{ color }}>
                {icon}
              </span>
              <span className={styles.statValue}>{value}</span>
              <span className={styles.statLabel}>{t(labelKey)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Currently reading */}
      {currentlyReading.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <MdMenuBook size={20} /> {t("profile_currently_reading")}
          </h2>
          <div className={styles.currentList}>
            {currentlyReading.map(({ book, page, totalPages }) => (
              <div key={book.id} className={styles.currentItem}>
                <img
                  src={book.cover}
                  alt={book.title}
                  className={styles.currentCover}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
                <div className={styles.currentInfo}>
                  <p className={styles.currentTitle}>{book.title}</p>
                  <p className={styles.currentAuthor}>{book.author}</p>
                  <div className={styles.currentProgress}>
                    <div className={styles.currentBar}>
                      <div
                        className={styles.currentFill}
                        style={{
                          width: `${Math.round((page / totalPages) * 100)}%`,
                        }}
                      />
                    </div>
                    <span>{Math.round((page / totalPages) * 100)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <FaTrophy size={20} /> {t("achievements_title")}
        </h2>
        <AchievementCards />
      </section>
    </div>
  );
}

import { MdMenuBook } from "../../components/ui/ReactIcons";
