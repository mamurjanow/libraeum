import { SearchIcon, XIcon } from "./Icons";
import styles from "./SearchBar.module.css";

export default function SearchBar({ value, onChange, placeholder = "Search by title or author…" }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.icon}><SearchIcon /></span>
      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search books"
      />
      {value && (
        <button
          className={styles.clear}
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <XIcon size={16} />
        </button>
      )}
    </div>
  );
}
