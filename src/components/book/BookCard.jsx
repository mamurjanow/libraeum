import { useState } from "react";
import { HeartIcon, BookIcon, ArrowIcon } from "../ui/Icons";
import StarRating from "../ui/StarRating";
import { useFavorites } from "../../context/FavoritesContext";
import styles from "./BookCard.module.css";
import { useLocale } from "../../i18n/LocaleContext";

export default function BookCard({ book, onView, listView = false }) {
  const { isFavorite, toggle } = useFavorites();
  const [imgErr, setImgErr] = useState(false);
  const fav = isFavorite(book.id);
  const { t } = useLocale();

  return (
    <article className={`${styles.card} ${listView ? styles.list : ""}`}>
      {/* Cover */}
      <div className={styles.cover} onClick={() => onView(book)}>
        {!imgErr ? (
          <img
            src={book.cover}
            alt={book.title}
            className={styles.img}
            onError={() => setImgErr(true)}
            loading="lazy"
          />
        ) : (
          <div className={styles.placeholder}>
            <BookIcon size={28} />
            <span>{book.title}</span>
          </div>
        )}
        <span className={styles.badge}>{book.category}</span>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.meta}>
          <StarRating rating={book.rating} />
          <span className={styles.year}>{book.year}</span>
        </div>

        <h3 className={styles.title} onClick={() => onView(book)}>
          {book.title}
        </h3>
        <p className={styles.author}>
          {t("author")} {book.author}
        </p>
        <p className={styles.desc}>{book.short}</p>

        <div className={styles.actions}>
          <button className={styles.viewBtn} onClick={() => onView(book)}>
            {t("view_details")} <ArrowIcon size={15} />
          </button>
          <button
            className={`${styles.favBtn} ${fav ? styles.favActive : ""}`}
            onClick={() => toggle(book.id)}
            aria-label={
              fav ? t("remove_from_favorites") : t("add_to_favorites")
            }
            title={fav ? t("remove_from_favorites") : t("saved_to_favorites")}
          >
            <HeartIcon filled={fav} size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
