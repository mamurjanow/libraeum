import { SearchIcon, XIcon } from "./Icons";
import { useLocale } from "../../i18n/LocaleContext";
import styles from "./SearchBar.module.css";

export default function SearchBar({
  value,
  onChange,
  placeholder,
}) {
  const { t } = useLocale();

  return (
    <div className={styles.wrap}>
      <span className={styles.icon}>
        <SearchIcon />
      </span>

      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || t.lib_search}
        aria-label={t.lib_search}
      />

      {value && (
        <button
          className={styles.clear}
          onClick={() => onChange("")}
          aria-label={t.lib_clear}
        >
          <XIcon size={16} />
        </button>
      )}
    </div>
  );
}