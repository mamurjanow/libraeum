import BookGrid from "../components/book/BookGrid";
import { HeartIcon } from "../components/ui/Icons";
import { useFavorites } from "../context/FavoritesContext";
import { PAGES } from "../hooks/useNavigation";
import styles from "./Favorites.module.css";

export default function Favorites({ books, navigate, openBook }) {
  const { favorites } = useFavorites();
  const favBooks = books.filter((b) => favorites.includes(b.id));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>My Favorites</h1>
        <p className={styles.count}>
          {favBooks.length} saved book{favBooks.length !== 1 ? "s" : ""}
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
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon}>
        <HeartIcon filled={false} size={48} />
      </div>
      <h3>No favorites yet</h3>
      <p>
        Head to the library and tap the heart icon on any book to save it here.
      </p>
      <button className={styles.cta} onClick={() => navigate(PAGES.LIBRARY)}>
        Browse Library
      </button>
    </div>
  );
}
