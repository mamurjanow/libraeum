import BookGrid from "../components/book/BookGrid";
import { HeartIcon } from "../components/ui/Icons";
import { useFavorites } from "../context/FavoritesContext";
import { PAGES } from "../hooks/useNavigation";
import { useLocale } from "../i18n/LocaleContext";
import styles from "./Favorites.module.css";

export default function Favorites({ books, navigate, openBook }) {
  const { favorites } = useFavorites();
  const { t } = useLocale();

  const favBooks = books.filter((b) => favorites.includes(b.id));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{t("fav_title")}</h1>

        <p className={styles.count}>
          {favBooks.length} {t("fav_count")}
        </p>
      </div>

      {favBooks.length === 0 ? (
        <EmptyState navigate={navigate} />
      ) : (
        <BookGrid books={favBooks} onView={openBook} />
      )}
    </div>
  );
}

function EmptyState({ navigate }) {
  const { t } = useLocale();

  return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon}>
        <HeartIcon filled={false} size={48} />
      </div>

      <h3>{t("fav_empty_title")}</h3>

      <p>{t("fav_empty_sub")}</p>

      <button className={styles.cta} onClick={() => navigate(PAGES.LIBRARY)}>
        {t("fav_browse")}
      </button>
    </div>
  );
}
