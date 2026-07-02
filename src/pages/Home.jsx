import React from "react";
import BookGrid from "../components/book/BookGrid";
import StarRating from "../components/ui/StarRating";
import { ArrowIcon, BookIcon } from "../components/ui/Icons";
import { PAGES } from "../hooks/useNavigation";
import { CATEGORY_META } from "../data/books";
import { useFavorites } from "../context/FavoritesContext";
import { useLocale } from "../i18n/LocaleContext";
import styles from "./Home.module.css";
import {
  FaBookOpen,
  FaLightbulb,
  FaRocket,
  FaMoon,
  FaLandmark,
  FaScroll,
  FaCoins,
  FaUserPen,
  FaHatWizard,
  FaUserSecret,
} from "../components/ui/ReactIcons";

const CATEGORY_ICONS = {
  Fiction: FaBookOpen,
  "Self-Help": FaLightbulb,
  "Science Fiction": FaRocket,
  Dystopia: FaMoon,
  History: FaLandmark,
  Classic: FaScroll,
  Finance: FaCoins,
  Memoir: FaUserPen,
  Fantasy: FaHatWizard,
  Mystery: FaUserSecret,
};
export default function Home({ books, navigate, openBook }) {
  const { t } = useLocale();

  const featured = books.slice(0, 3);
  const topRated = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);

  const categories = Object.entries(CATEGORY_META).map(([name, meta]) => ({
    name,
    ...meta,
    count: books.filter((b) => b.category === name).length,
  }));

  return (
    <div className={styles.page}>
      {/* ── Hero ──────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />

        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>{t("home_eyebrow")}</p>

          <h1 className={styles.heading}>
            {t("home_heading_1")}
            <br />
            <span className="gradient-text">{t("home_heading_2")}</span>
          </h1>

          <p className={styles.sub}>{t("home_sub")}</p>

          <div className={styles.heroBtns}>
            <button
              className={styles.btnPrimary}
              onClick={() => navigate(PAGES.LIBRARY)}
            >
              {t("home_explore")} <ArrowIcon size={16} />
            </button>

            <button
              className={styles.btnGhost}
              onClick={() => navigate(PAGES.FAVORITES)}
            >
              {t("home_my_favorites")}
            </button>
          </div>

          <div className={styles.stats}>
            <Stat num={`${books.length}+`} label={t("home_stat_books")} />
            <div className={styles.statDiv} />
            <Stat
              num={[...new Set(books.map((b) => b.category))].length}
              label={t("home_stat_genres")}
            />
            <div className={styles.statDiv} />
            <Stat
              num={[...new Set(books.map((b) => b.author))].length}
              label={t("home_stat_authors")}
            />
          </div>
        </div>

        {/* Floating books */}
        <div className={styles.heroVisual}>
          {featured.map((b, i) => (
            <HeroBook
              key={b.id}
              book={b}
              index={i}
              onClick={() => openBook(b)}
            />
          ))}
        </div>
      </section>

      {/* ── Featured ──────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t("featured_books")}</h2>
          <button
            className={styles.seeAll}
            onClick={() => navigate(PAGES.LIBRARY)}
          >
            {t("home_view_all")} <ArrowIcon size={15} />
          </button>
        </div>

        <BookGrid books={featured} onView={openBook} />
      </section>

      {/* ── Categories ────────────────────────── */}
      <section className={`${styles.section} ${styles.catSection}`}>
        <h2 className={styles.sectionTitle}>{t("home_browse_categories")}</h2>

        <div className={styles.catGrid}>
          {categories
            .filter((c) => c.count > 0)
            .map((cat) => {
              const Icon = CATEGORY_ICONS[cat.name] || FaBookOpen;

              return (
                <button
                  key={cat.name}
                  className={styles.catCard}
                  style={{ "--cat-color": cat.color }}
                  onClick={() => navigate(PAGES.LIBRARY)}
                >
                  <span className={styles.catEmoji}>
                    <Icon size={26} />
                  </span>

                  <span className={styles.catName}>{cat.name}</span>

                  <span className={styles.catCount}>
                    {cat.count} {t("home_books")}
                  </span>
                </button>
              );
            })}
        </div>
      </section>

      {/* ── Top Rated ─────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t("home_top_rated")}</h2>

          <button
            className={styles.seeAll}
            onClick={() => navigate(PAGES.LIBRARY)}
          >
            {t("home_view_all")} <ArrowIcon size={15} />
          </button>
        </div>

        <div className={styles.topGrid}>
          {topRated.map((b, i) => (
            <TopRatedRow key={b.id} book={b} rank={i + 1} onView={openBook} />
          ))}
        </div>
      </section>
    </div>
  );
}

/* ───────────────────────────── */

function Stat({ num, label }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statNum}>{num}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

function HeroBook({ book, index, onClick }) {
  const [imgErr, setImgErr] = React.useState(false);

  return (
    <div
      className={styles.heroBook}
      style={{ "--i": index, animationDelay: `${index * 0.55}s` }}
      onClick={onClick}
    >
      {!imgErr ? (
        <img
          src={book.cover}
          alt={book.title}
          onError={() => setImgErr(true)}
        />
      ) : (
        <div className={styles.heroBookPlaceholder}>
          <BookIcon size={24} />
        </div>
      )}
    </div>
  );
}

function TopRatedRow({ book, rank, onView }) {
  const { isFavorite, toggle } = useFavorites();
  const [imgErr, setImgErr] = React.useState(false);

  return (
    <div className={styles.topRow} onClick={() => onView(book)}>
      <span className={styles.rank}>#{rank}</span>

      <div className={styles.topCover}>
        {!imgErr ? (
          <img
            src={book.cover}
            alt={book.title}
            onError={() => setImgErr(true)}
          />
        ) : (
          <BookIcon size={16} />
        )}
      </div>

      <div className={styles.topInfo}>
        <p className={styles.topTitle}>{book.title}</p>
        <p className={styles.topAuthor}>{book.author}</p>
      </div>

      <StarRating rating={book.rating} />
    </div>
  );
}
