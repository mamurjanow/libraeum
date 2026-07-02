import { FaGithub, FaTwitter, FaInstagram, MdMenuBook } from "../ui/ReactIcons";
import { PAGES } from "../../hooks/useNavigation";
import { useLocale } from "../../i18n/LocaleContext";
import styles from "./Footer.module.css";

const GENRES = ["Fiction", "Fantasy", "Science Fiction", "Mystery", "Classic", "Self-Help"];

export default function Footer({ navigate }) {
  const { t } = useLocale();

  const QUICK_LINKS = [
    { id: PAGES.HOME,      labelKey: "nav_home" },
    { id: PAGES.LIBRARY,   labelKey: "nav_library" },
    { id: PAGES.FAVORITES, labelKey: "nav_favorites" },
    { id: PAGES.ABOUT,     labelKey: "nav_about" },
    { id: PAGES.CONTACT,   labelKey: "nav_contact" },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <button className={styles.logo} onClick={() => navigate(PAGES.HOME)}>
            <span className={styles.logoIcon}><MdMenuBook size={20} /></span>
            <span className={styles.logoText}>Libraeum</span>
          </button>
          <p className={styles.tagline}>Your personal digital library. Discover, collect, and cherish great books.</p>
          <div className={styles.social}>
            <a href="#" className={styles.socialBtn} aria-label="GitHub"><FaGithub size={16} /></a>
            <a href="#" className={styles.socialBtn} aria-label="Twitter"><FaTwitter size={16} /></a>
            <a href="#" className={styles.socialBtn} aria-label="Instagram"><FaInstagram size={16} /></a>
          </div>
        </div>
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Navigate</h4>
          <ul className={styles.colList}>
            {QUICK_LINKS.map(({ id, labelKey }) => (
              <li key={id}><button className={styles.colLink} onClick={() => navigate(id)}>{t(labelKey)}</button></li>
            ))}
          </ul>
        </div>
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Genres</h4>
          <ul className={styles.colList}>
            {GENRES.map((g) => (
              <li key={g}><span className={styles.colText}>{g}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© 2026 Libraeum. Crafted with passion for book lovers.</p>
      </div>
    </footer>
  );
}
