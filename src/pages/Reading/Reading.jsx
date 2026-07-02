import { useState, useEffect, useCallback, useRef } from "react";
import {
  FaArrowLeft, FaArrowRight, BsBookmark, BsBookmarkFill,
  MdFullscreen, MdFullscreenExit, LuType, MdFormatLineSpacing,
  FaRegClock, FaCheckCircle, IoMdClose
} from "../../components/ui/ReactIcons";
import { useUser }   from "../../context/UserContext";
import { useLocale } from "../../i18n/LocaleContext";
import { getBookPages, getEstimatedReadingTime } from "../../data/bookContent";
import styles from "./Reading.module.css";

/* ── Completion Modal ──────────────────────────────────── */
function CompletionModal({ book, onClose, onMark }) {
  const { t } = useLocale();
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.modalIcon}>🎉</div>
        <h2 className={styles.modalTitle}>{t("congrats_title")}</h2>
        <p className={styles.modalSub}>{t("congrats_text")}</p>
        <p className={styles.modalBook}>«{book.title}»</p>
        <div className={styles.modalBtns}>
          <button className={styles.markBtn} onClick={onMark}>
            <FaCheckCircle size={16} /> {t("mark_as_read")}
          </button>
          <button className={styles.closeModalBtn} onClick={onClose}>
            <IoMdClose size={16} /> {t("cancel")}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Bookmarks panel ──────────────────────────────────── */
function BookmarksPanel({ bookmarks, onJump, onClose }) {
  const { t } = useLocale();
  return (
    <div className={styles.bmPanel}>
      <div className={styles.bmHead}>
        <span>{t("reading_bookmarks")}</span>
        <button onClick={onClose}><IoMdClose size={16} /></button>
      </div>
      {bookmarks.length === 0 ? (
        <p className={styles.bmEmpty}>No bookmarks yet.</p>
      ) : (
        <ul className={styles.bmList}>
          {bookmarks.map((p) => (
            <li key={p}>
              <button className={styles.bmItem} onClick={() => { onJump(p); onClose(); }}>
                <BsBookmarkFill size={13} color="var(--accent2)" />
                {t("reading_page_of", { current: p, total: "?" }).split("/")[0].trim()} {p}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ── Main Reader ──────────────────────────────────────── */
export default function Reading({ book, goBack }) {
  const { t } = useLocale();
  const { getProgress, updateProgress, markBookCompleted, toggleBookmark, getBookmarks } = useUser();

  const pages       = getBookPages(book);
  const totalPages  = pages.length;
  const savedProg   = getProgress(book.id);
  const estMinutes  = getEstimatedReadingTime(pages);

  const [currentPage,  setCurrentPage]  = useState(savedProg?.page ?? 1);
  const [fontSize,     setFontSize]     = useState(16);      // px
  const [lineHeight,   setLineHeight]   = useState(1.75);
  const [fullscreen,   setFullscreen]   = useState(false);
  const [bmOpen,       setBmOpen]       = useState(false);
  const [showComplete, setShowComplete] = useState(false);
  const readerRef = useRef(null);

  const bookmarks = getBookmarks(book.id);
  const isBookmarked = bookmarks.includes(currentPage);

  /* Auto-save progress */
  useEffect(() => {
    updateProgress(book.id, currentPage, totalPages);
  }, [currentPage]); // eslint-disable-line

  /* Keyboard navigation */
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft")  go(-1);
      if (e.key === "Escape" && fullscreen) exitFs();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  /* Fullscreen API */
  const enterFs = () => {
    readerRef.current?.requestFullscreen?.().catch(() => {});
    setFullscreen(true);
  };
  const exitFs = () => {
    document.exitFullscreen?.().catch(() => {});
    setFullscreen(false);
  };

  const go = useCallback((dir) => {
    setCurrentPage((p) => {
      const next = p + dir;
      if (next < 1 || next > totalPages) return p;
      return next;
    });
  }, [totalPages]);

  const handleFinish = () => setShowComplete(true);

  const handleMarkRead = () => {
    markBookCompleted(book.id);
    setShowComplete(false);
    goBack();
  };

  const pageData = pages[currentPage - 1];
  const progress = Math.round((currentPage / totalPages) * 100);
  const remainingPages = totalPages - currentPage;
  const remainingMin   = Math.max(1, Math.round((remainingPages / totalPages) * estMinutes));

  return (
    <div ref={readerRef} className={`${styles.reader} ${fullscreen ? styles.fullscreenMode : ""}`}>
      {/* Top bar */}
      <div className={styles.topBar}>
        <button className={styles.topBtn} onClick={goBack}>
          <FaArrowLeft size={14} /> {t("nav_library")}
        </button>
        <div className={styles.topCenter}>
          <span className={styles.bookTitle}>{book.title}</span>
        </div>
        <div className={styles.topRight}>
          <button
            className={`${styles.topBtn} ${isBookmarked ? styles.bmActive : ""}`}
            onClick={() => toggleBookmark(book.id, currentPage)}
            title={t("reading_add_bookmark")}
          >
            {isBookmarked ? <BsBookmarkFill size={16} /> : <BsBookmark size={16} />}
          </button>
          <button className={styles.topBtn} onClick={() => setBmOpen((o) => !o)} title={t("reading_bookmarks")}>
            <BsBookmark size={15} /> {bookmarks.length > 0 && <span className={styles.bmBadge}>{bookmarks.length}</span>}
          </button>
          <button className={styles.topBtn} onClick={fullscreen ? exitFs : enterFs}>
            {fullscreen ? <MdFullscreenExit size={18} /> : <MdFullscreen size={18} />}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>

      {/* Layout */}
      <div className={styles.layout}>
        {bmOpen && (
          <BookmarksPanel bookmarks={bookmarks} onJump={setCurrentPage} onClose={() => setBmOpen(false)} />
        )}

        {/* Page content */}
        <article
          className={styles.content}
          style={{ fontSize: `${fontSize}px`, lineHeight }}
        >
          <header className={styles.chapterHead}>
            <span className={styles.pageLabel}>
              {t("reading_page_of", { current: currentPage, total: totalPages })}
            </span>
            <span className={styles.timeLeft}>
              <FaRegClock size={12} /> ~{remainingMin} {t("reading_minutes")} {t("reading_time_left").toLowerCase()}
            </span>
          </header>

          {pageData?.content.map((para, i) => (
            <p key={i} className={styles.para}>{para}</p>
          ))}
        </article>

        {/* Settings sidebar */}
        <aside className={styles.settings}>
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>
              <LuType size={14} /> {t("reading_font_size")}
            </label>
            <div className={styles.settingControls}>
              <button className={styles.settingBtn} onClick={() => setFontSize((f) => Math.max(12, f - 1))}>A-</button>
              <span className={styles.settingVal}>{fontSize}px</span>
              <button className={styles.settingBtn} onClick={() => setFontSize((f) => Math.min(26, f + 1))}>A+</button>
            </div>
          </div>
          <div className={styles.settingGroup}>
            <label className={styles.settingLabel}>
              <MdFormatLineSpacing size={14} /> {t("reading_line_height")}
            </label>
            <div className={styles.settingControls}>
              <button className={styles.settingBtn} onClick={() => setLineHeight((l) => Math.max(1.2, +(l - 0.25).toFixed(2)))}>↓</button>
              <span className={styles.settingVal}>{lineHeight}</span>
              <button className={styles.settingBtn} onClick={() => setLineHeight((l) => Math.min(2.5, +(l + 0.25).toFixed(2)))}>↑</button>
            </div>
          </div>
          <div className={styles.progressCircleWrap}>
            <svg viewBox="0 0 44 44" className={styles.progressCircle}>
              <circle cx="22" cy="22" r="18" />
              <circle
                cx="22" cy="22" r="18"
                strokeDasharray={`${progress * 1.131} 113.1`}
                className={styles.progressArc}
              />
            </svg>
            <span className={styles.progressPct}>{progress}%</span>
          </div>
        </aside>
      </div>

      {/* Bottom navigation */}
      <nav className={styles.bottomNav}>
        <button
          className={styles.navBtn}
          onClick={() => go(-1)}
          disabled={currentPage === 1}
        >
          <FaArrowLeft size={16} /> {t("reading_prev")}
        </button>

        <div className={styles.pageIndicator}>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i + 1 === currentPage ? styles.dotActive : ""} ${bookmarks.includes(i+1) ? styles.dotBookmarked : ""}`}
              onClick={() => setCurrentPage(i + 1)}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>

        {currentPage < totalPages ? (
          <button className={styles.navBtn} onClick={() => go(1)}>
            {t("reading_next")} <FaArrowRight size={16} />
          </button>
        ) : (
          <button className={`${styles.navBtn} ${styles.finishBtn}`} onClick={handleFinish}>
            <FaCheckCircle size={16} /> {t("reading_finish")}
          </button>
        )}
      </nav>

      {/* Completion modal */}
      {showComplete && (
        <CompletionModal book={book} onClose={() => setShowComplete(false)} onMark={handleMarkRead} />
      )}
    </div>
  );
}
