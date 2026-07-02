import { MdHistory, IoPlayCircleOutline, FaRegCheckCircle, FaArrowRight } from "../../components/ui/ReactIcons";

import { useUser }   from "../../context/UserContext";
import { useLocale } from "../../i18n/LocaleContext";
import styles from "./History.module.css";

export default function History({ books, openBook, openReading }) {
  const { getHistory, isCompleted } = useUser();
  const { t } = useLocale();

  const history = getHistory(); // [{ bookId, page, totalPages, lastOpened, completed }]

  const recentOpened = history
    .filter((h) => !h.completed)
    .slice(0, 10);

  const recentCompleted = history
    .filter((h) => h.completed)
    .slice(0, 10);

  const findBook = (bookId) => books.find((b) => b.id === bookId);

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

  if (history.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.header}>
          <h1 className={styles.title}><MdHistory size={28} /> {t("history_title")}</h1>
        </div>
        <div className={styles.empty}>
          <MdHistory size={52} />
          <h3>{t("history_empty")}</h3>
          <p>{t("history_empty_sub")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}><MdHistory size={26} /> {t("history_title")}</h1>
      </div>

      {recentOpened.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t("history_recent_opened")}</h2>
          <div className={styles.list}>
            {recentOpened.map(({ bookId, page, totalPages, lastOpened }) => {
              const book = findBook(bookId);
              if (!book) return null;
              const pct = totalPages ? Math.round((page / totalPages) * 100) : 0;
              return (
                <div key={bookId} className={styles.row}>
                  <div className={styles.coverWrap}>
                    <img src={book.cover} alt={book.title} className={styles.cover}
                      onError={(e) => { e.target.style.display = "none"; }} />
                  </div>
                  <div className={styles.info}>
                    <p className={styles.bookTitle}>{book.title}</p>
                    <p className={styles.bookAuthor}>{book.author}</p>
                    <div className={styles.meta}>
                      <span className={styles.metaItem}>
                        {t("history_last_page")}: <strong>{page}</strong>
                      </span>
                      <span className={styles.metaItem}>
                        {t("history_opened_on")}: <strong>{formatDate(lastOpened)}</strong>
                      </span>
                    </div>
                    <div className={styles.progressWrap}>
                      <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${pct}%` }} />
                      </div>
                      <span className={styles.pct}>{pct}%</span>
                    </div>
                  </div>
                  <div className={styles.actions}>
                    <button className={styles.continueBtn} onClick={() => openReading(book)}>
                      <IoPlayCircleOutline size={16} /> {t("continue_reading")}
                    </button>
                    <button className={styles.detailBtn} onClick={() => openBook(book)}>
                      <FaArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {recentCompleted.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t("history_recent_completed")}</h2>
          <div className={styles.list}>
            {recentCompleted.map(({ bookId, lastOpened }) => {
              const book = findBook(bookId);
              if (!book) return null;
              return (
                <div key={bookId} className={`${styles.row} ${styles.completedRow}`}>
                  <div className={styles.coverWrap}>
                    <img src={book.cover} alt={book.title} className={styles.cover}
                      onError={(e) => { e.target.style.display = "none"; }} />
                    <div className={styles.completedOverlay}><FaRegCheckCircle size={20} /></div>
                  </div>
                  <div className={styles.info}>
                    <p className={styles.bookTitle}>{book.title}</p>
                    <p className={styles.bookAuthor}>{book.author}</p>
                    <div className={styles.meta}>
                      <span className={`${styles.metaItem} ${styles.completedTag}`}>
                        <FaRegCheckCircle size={12} /> {t("completed_books")}
                      </span>
                      <span className={styles.metaItem}>{formatDate(lastOpened)}</span>
                    </div>
                  </div>
                  <div className={styles.actions}>
                    <button className={styles.detailBtn} onClick={() => openBook(book)}>
                      <FaArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
