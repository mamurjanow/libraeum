import styles from "./ErrorMessage.module.css";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.icon}>⚠️</span>
      <h3 className={styles.title}>Something went wrong</h3>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button className={styles.retry} onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
