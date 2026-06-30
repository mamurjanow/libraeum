import { useState, useEffect } from "react";
import StarRating from "../components/ui/StarRating";
import BookGrid   from "../components/book/BookGrid";
import { ArrowIcon, HeartIcon, BookIcon } from "../components/ui/Icons";
import { useFavorites } from "../context/FavoritesContext";
import styles from "./BookDetails.module.css";

const META_ITEMS = [
  { key: "year",     label: "Year",     emoji: "📅" },
  { key: "pages",    label: "Pages",    emoji: "📄" },
  { key: "language", label: "Language", emoji: "🌐" },
  { key: "category", label: "Genre",    emoji: "🏷️" },
];

export default function BookDetails({ book, books, goBack, openBook }) {
  const { isFavorite, toggle } = useFavorites();
  const [imgErr, setImgErr] = useState(false);
  const fav = isFavorite(book.id);

  const related = books
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 3);

  // Reset image error state when book changes
  useEffect(() => { setImgErr(false); }, [book.id]);

  return (
    <div className={styles.page}>
      {/* Back button */}
      <button className={styles.back} onClick={goBack}>
        <ArrowIcon dir="left" size={16} /> Back
      </button>

      {/* Hero section */}
      <div className={styles.hero}>
        {/* Cover */}
        <div className={styles.coverWrap}>
          {!imgErr ? (
            <img
              src={book.cover}
              alt={book.title}
              className={styles.cover}
              onError={() => setImgErr(true)}
            />
          ) : (
            <div className={styles.coverPlaceholder}>
              <BookIcon size={36} />
              <span>{book.title}</span>
            </div>
          )}
          <div className={styles.coverGlow} />
        </div>

        {/* Info */}
        <div className={styles.info}>
          <span className={styles.categoryBadge}>{book.category}</span>
          <h1 className={styles.title}>{book.title}</h1>
          <p className={styles.author}>by <strong>{book.author}</strong></p>

          <div className={styles.ratingRow}>
            <StarRating rating={book.rating} />
            <span className={styles.ratingText}>{book.rating.toFixed(1)} out of 5</span>
          </div>

          {/* Meta grid */}
          <div className={styles.metaGrid}>
            {META_ITEMS.map(({ key, label, emoji }) => (
              <div key={key} className={styles.metaItem}>
                <span className={styles.metaEmoji}>{emoji}</span>
                <div>
                  <span className={styles.metaLabel}>{label}</span>
                  <span className={styles.metaValue}>{book[key]}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <p className={styles.description}>{book.description}</p>

          {/* Favorite button */}
          <button
            className={`${styles.favBtn} ${fav ? styles.favActive : ""}`}
            onClick={() => toggle(book.id)}
          >
            <HeartIcon filled={fav} size={18} />
            {fav ? "Saved to Favorites" : "Add to Favorites"}
          </button>
        </div>
      </div>

      {/* Related books */}
      {related.length > 0 && (
        <section className={styles.related}>
          <h2 className={styles.relatedTitle}>More in {book.category}</h2>
          <BookGrid books={related} onView={openBook} />
        </section>
      )}
    </div>
  );
}
