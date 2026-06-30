import BookCard from "./BookCard";
import BookCardSkeleton from "./BookCardSkeleton";
import styles from "./BookGrid.module.css";

export default function BookGrid({ books, onView, listView = false, loading = false, skeletonCount = 6 }) {
  if (loading) {
    return (
      <div className={`${styles.grid} ${listView ? styles.list : styles.grid3}`}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <BookCardSkeleton key={i} listView={listView} />
        ))}
      </div>
    );
  }

  return (
    <div className={`${styles.grid} ${listView ? styles.list : styles.grid3}`}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} onView={onView} listView={listView} />
      ))}
    </div>
  );
}
