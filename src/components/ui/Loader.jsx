import { LoaderIcon } from "./Icons";
import styles from "./Loader.module.css";

export default function Loader({ text = "Loading your library…" }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.spinner}>
        <LoaderIcon size={36} />
      </div>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
