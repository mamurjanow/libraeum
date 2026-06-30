import { ArrowIcon } from "./Icons";
import styles from "./Pagination.module.css";

export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;

  const pages = Array.from({ length: total }, (_, i) => i + 1);

  // Show at most 7 page numbers with ellipsis
  const getVisible = () => {
    if (total <= 7) return pages;
    if (current <= 4) return [...pages.slice(0, 5), "…", total];
    if (current >= total - 3) return [1, "…", ...pages.slice(total - 5)];
    return [1, "…", current - 1, current, current + 1, "…", total];
  };

  return (
    <nav className={styles.wrap} aria-label="Pagination">
      <button
        className={styles.arrow}
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        aria-label="Previous page"
      >
        <ArrowIcon dir="left" size={16} />
      </button>

      {getVisible().map((p, i) =>
        p === "…" ? (
          <span key={`ellipsis-${i}`} className={styles.ellipsis}>…</span>
        ) : (
          <button
            key={p}
            className={`${styles.page} ${p === current ? styles.active : ""}`}
            onClick={() => onChange(p)}
            aria-current={p === current ? "page" : undefined}
          >
            {p}
          </button>
        )
      )}

      <button
        className={styles.arrow}
        onClick={() => onChange(current + 1)}
        disabled={current === total}
        aria-label="Next page"
      >
        <ArrowIcon dir="right" size={16} />
      </button>
    </nav>
  );
}
