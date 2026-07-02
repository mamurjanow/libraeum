import { ChevronDownIcon } from "./Icons";
import styles from "./FilterSelect.module.css";

export default function FilterSelect({
  label,
  value,
  options,
  onChange,
  icon,
}) {
  return (
    <div className={`${styles.wrap} ${value ? styles.active : ""}`}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <select
        className={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDownIcon />
    </div>
  );
}
