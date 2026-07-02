import { useState } from "react";
import { FaStar, FaRegStar, FaEdit, FaTrashAlt } from "../ui/ReactIcons";
import { useUser }   from "../../context/UserContext";
import { useLocale } from "../../i18n/LocaleContext";
import styles from "./ReviewsSection.module.css";

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className={styles.starPicker}>
      {[1,2,3,4,5].map((n) => (
        <button
          key={n}
          className={styles.starBtn}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(n)}
          aria-label={`${n} stars`}
        >
          {(hover || value) >= n
            ? <FaStar size={22} color="#f59e0b" />
            : <FaRegStar size={22} color="#f59e0b" />
          }
        </button>
      ))}
    </div>
  );
}

function ReviewForm({ initial, onSave, onCancel }) {
  const { t } = useLocale();
  const [rating, setRating] = useState(initial?.rating || 0);
  const [text,   setText]   = useState(initial?.text   || "");
  const [err,    setErr]    = useState("");

  const handleSave = () => {
    if (!rating)       { setErr("Please choose a star rating."); return; }
    if (!text.trim())  { setErr("Please write something."); return; }
    onSave({ rating, text: text.trim() });
  };

  return (
    <div className={styles.form}>
      <p className={styles.formLabel}>{t("reviews_your_rating")}</p>
      <StarPicker value={rating} onChange={setRating} />
      <textarea
        className={styles.textarea}
        placeholder={t("reviews_placeholder")}
        value={text}
        onChange={(e) => { setText(e.target.value); setErr(""); }}
        rows={4}
      />
      {err && <p className={styles.formErr}>{err}</p>}
      <div className={styles.formActions}>
        <button className={styles.saveBtn} onClick={handleSave}>{t("reviews_save")}</button>
        <button className={styles.cancelBtn} onClick={onCancel}>{t("reviews_cancel")}</button>
      </div>
    </div>
  );
}

function ReviewCard({ review, bookId, onEdit, onDelete }) {
  const { profile } = useUser();
  const isOwn = review.name === profile.name;
  const date  = new Date(review.date).toLocaleDateString();

  return (
    <div className={styles.card}>
      <div className={styles.cardHead}>
        <div className={styles.cardLeft}>
          <span className={styles.avatar}>{(review.name || "A")[0].toUpperCase()}</span>
          <div>
            <p className={styles.name}>{review.name}</p>
            <p className={styles.date}>{date}</p>
          </div>
        </div>
        <div className={styles.cardRight}>
          <div className={styles.stars}>
            {[1,2,3,4,5].map((n) =>
              n <= review.rating
                ? <FaStar key={n} size={14} color="#f59e0b" />
                : <FaRegStar key={n} size={14} color="#f59e0b" />
            )}
          </div>
          {isOwn && (
            <div className={styles.actions}>
              <button className={styles.actionBtn} onClick={onEdit} title="Edit"><FaEdit size={14} /></button>
              <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => onDelete(review.id)} title="Delete"><FaTrashAlt size={14} /></button>
            </div>
          )}
        </div>
      </div>
      <p className={styles.text}>{review.text}</p>
    </div>
  );
}

export default function ReviewsSection({ bookId }) {
  const { t } = useLocale();
  const { addReview, updateReview, deleteReview, getReviews } = useUser();
  const reviews   = getReviews(bookId);
  const [writing, setWriting] = useState(false);
  const [editing, setEditing] = useState(null); // reviewId being edited

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const handleSave = ({ rating, text }) => {
    addReview(bookId, { rating, text });
    setWriting(false);
  };

  const handleUpdate = (reviewId, { rating, text }) => {
    updateReview(bookId, reviewId, { rating, text });
    setEditing(null);
  };

  return (
    <div className={styles.wrap}>
      {/* Summary bar */}
      {reviews.length > 0 && (
        <div className={styles.summary}>
          <span className={styles.avgNum}>{avgRating}</span>
          <div className={styles.stars}>
            {[1,2,3,4,5].map((n) =>
              n <= Math.round(avgRating)
                ? <FaStar key={n} size={16} color="#f59e0b" />
                : <FaRegStar key={n} size={16} color="#f59e0b" />
            )}
          </div>
          <span className={styles.reviewCount}>{reviews.length} {t("reviews_title").toLowerCase()}</span>
        </div>
      )}

      {/* Write button */}
      {!writing && !editing && (
        <button className={styles.writeBtn} onClick={() => setWriting(true)}>
          <FaEdit size={15} /> {t("reviews_write")}
        </button>
      )}

      {/* Write form */}
      {writing && (
        <ReviewForm onSave={handleSave} onCancel={() => setWriting(false)} />
      )}

      {/* Review list */}
      {reviews.length === 0 && !writing ? (
        <p className={styles.empty}>{t("reviews_empty")}</p>
      ) : (
        <div className={styles.list}>
          {reviews.map((r) =>
            editing === r.id ? (
              <ReviewForm
                key={r.id}
                initial={r}
                onSave={(data) => handleUpdate(r.id, data)}
                onCancel={() => setEditing(null)}
              />
            ) : (
              <ReviewCard
                key={r.id}
                review={r}
                bookId={bookId}
                onEdit={() => setEditing(r.id)}
                onDelete={(id) => deleteReview(bookId, id)}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}
