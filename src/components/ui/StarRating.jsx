import { StarIcon } from "./Icons";
import styles from "./StarRating.module.css";

export default function StarRating({ rating, showNumber = true }) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    if (rating >= i + 1) return "full";
    if (rating >= i + 0.5) return "half";
    return "empty";
  });

  return (
    <span className={styles.wrap}>
      <span className={styles.stars}>
        {stars.map((type, i) => (
          <StarIcon
            key={i}
            filled={type === "full"}
            half={type === "half"}
          />
        ))}
      </span>
      {showNumber && (
        <span className={styles.num}>{rating.toFixed(1)}</span>
      )}
    </span>
  );
}
