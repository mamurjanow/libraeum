import styles from "./BookCardSkeleton.module.css";

export default function BookCardSkeleton({ listView = false }) {
  return (
    <div className={`${styles.card} ${listView ? styles.list : ""}`}>
      <div className={`${styles.skel} ${styles.cover}`} />
      <div className={styles.body}>
        <div className={`${styles.skel} ${styles.line} ${styles.short}`} />
        <div className={`${styles.skel} ${styles.line} ${styles.title}`} />
        <div className={`${styles.skel} ${styles.line} ${styles.med}`} />
        <div className={`${styles.skel} ${styles.line}`} />
        <div className={`${styles.skel} ${styles.line} ${styles.long}`} />
        <div className={styles.btnRow}>
          <div className={`${styles.skel} ${styles.btn}`} />
          <div className={`${styles.skel} ${styles.btnSq}`} />
        </div>
      </div>
    </div>
  );
}
