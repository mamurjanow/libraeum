import { useState, useEffect } from "react";
import StarRating from "../components/ui/StarRating";
import BookGrid   from "../components/book/BookGrid";
import { BookIcon } from "../components/ui/Icons";
import {
  FaArrowLeft, FaHeart, FaRegHeart,
  MdMenuBook, IoPlayCircleOutline, FaRegClock, MdRateReview
} from "../components/ui/ReactIcons";
import { useFavorites } from "../context/FavoritesContext";
import { useUser }      from "../context/UserContext";
import { useLocale }    from "../i18n/LocaleContext";
import ReviewsSection   from "../components/reviews/ReviewsSection";
import styles from "./BookDetails.module.css";

export default function BookDetails({ book, books, goBack, openBook, openReading }) {
  const { isFavorite, toggle } = useFavorites();
  const { getProgress, isCompleted } = useUser();
  const { t } = useLocale();
  const [imgErr, setImgErr] = useState(false);
  const fav       = isFavorite(book.id);
  const prog      = getProgress(book.id);
  const completed = isCompleted(book.id);
  const related   = books.filter((b) => b.category === book.category && b.id !== book.id).slice(0, 3);
  useEffect(() => { setImgErr(false); }, [book.id]);

  const metaItems = [
    { key: "year",     labelKey: "year",     emoji: "📅" },
    { key: "pages",    labelKey: "pages",    emoji: "📄" },
    { key: "language", labelKey: "language", emoji: "🌐" },
    { key: "category", labelKey: "genre",    emoji: "🏷️" },
  ];

  return (
    <div className={styles.page}>
      <button className={styles.back} onClick={goBack}>
        <FaArrowLeft size={13} /> {t("nav_library")}
      </button>

      <div className={styles.hero}>
        <div className={styles.coverWrap}>
          {!imgErr ? (
            <img src={book.cover} alt={book.title} className={styles.cover} onError={() => setImgErr(true)} />
          ) : (
            <div className={styles.coverPlaceholder}><BookIcon size={36} /><span>{book.title}</span></div>
          )}
          <div className={styles.coverGlow} />
          {completed && <div className={styles.completedBadge}><FaRegClock size={11} /> {t("completed_books")}</div>}
        </div>

        <div className={styles.info}>
          <span className={styles.categoryBadge}>{book.category}</span>
          <h1 className={styles.title}>{book.title}</h1>
          <p className={styles.author}>by <strong>{book.author}</strong></p>
          <div className={styles.ratingRow}>
            <StarRating rating={book.rating} />
            <span className={styles.ratingText}>{book.rating.toFixed(1)} / 5</span>
          </div>

          <div className={styles.metaGrid}>
            {metaItems.map(({ key, labelKey, emoji }) => (
              <div key={key} className={styles.metaItem}>
                <span className={styles.metaEmoji}>{emoji}</span>
                <div>
                  <span className={styles.metaLabel}>{t(labelKey)}</span>
                  <span className={styles.metaValue}>{book[key]}</span>
                </div>
              </div>
            ))}
          </div>

          <p className={styles.description}>{book.description}</p>

          {prog && !completed && (
            <div className={styles.progressWrap}>
              <div className={styles.progressBar}>
                <div className={styles.progressFill}
                  style={{ width: `${Math.round((prog.page / prog.totalPages) * 100)}%` }} />
              </div>
              <span className={styles.progressText}>
                {t("reading_page_of", { current: prog.page, total: prog.totalPages })}
              </span>
            </div>
          )}

          <div className={styles.btnRow}>
            <button className={styles.readBtn} onClick={() => openReading(book)}>
              {prog && !completed
                ? <><IoPlayCircleOutline size={18} /> {t("continue_reading")}</>
                : <><MdMenuBook size={18} /> {t("read_book")}</>
              }
            </button>
            <button className={`${styles.favBtn} ${fav ? styles.favActive : ""}`} onClick={() => toggle(book.id)}>
              {fav ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
              {fav ? t("saved_to_favorites") : t("add_to_favorites")}
            </button>
          </div>

          {prog && !completed && (
            <p className={styles.continueHint}>
              <IoPlayCircleOutline size={13} /> {t("continue_from_page", { page: prog.page })}
            </p>
          )}
        </div>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}><MdRateReview size={20} /> {t("reviews_title")}</h2>
        <ReviewsSection bookId={book.id} />
      </section>

      {related.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t("related_books")}</h2>
          <BookGrid books={related} onView={openBook} />
        </section>
      )}
    </div>
  );
}
