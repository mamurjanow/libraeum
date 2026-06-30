import { BookIcon, GithubIcon, TwitterIcon, InstagramIcon } from "../ui/Icons";
import { PAGES } from "../../hooks/useNavigation";
import styles from "./Footer.module.css";

const QUICK_LINKS = [
  { id: PAGES.HOME,      label: "Home" },
  { id: PAGES.LIBRARY,   label: "Library" },
  { id: PAGES.FAVORITES, label: "Favorites" },
  { id: PAGES.ABOUT,     label: "About" },
  { id: PAGES.CONTACT,   label: "Contact" },
];

const GENRES = ["Fiction", "Fantasy", "Science Fiction", "Mystery", "Classic", "Self-Help"];

export default function Footer({ navigate }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Brand */}
        <div className={styles.brand}>
          <button className={styles.logo} onClick={() => navigate(PAGES.HOME)}>
            <span className={styles.logoIcon}><BookIcon size={18} /></span>
            <span className={styles.logoText}>Libraeum</span>
          </button>
          <p className={styles.tagline}>
            Your personal digital library. Discover, collect, and cherish great books.
          </p>
          <div className={styles.social}>
            <a href="#" className={styles.socialBtn} aria-label="GitHub"><GithubIcon /></a>
            <a href="#" className={styles.socialBtn} aria-label="Twitter"><TwitterIcon /></a>
            <a href="#" className={styles.socialBtn} aria-label="Instagram"><InstagramIcon /></a>
          </div>
        </div>

        {/* Quick links */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Navigate</h4>
          <ul className={styles.colList}>
            {QUICK_LINKS.map(({ id, label }) => (
              <li key={id}>
                <button className={styles.colLink} onClick={() => navigate(id)}>{label}</button>
              </li>
            ))}
          </ul>
        </div>

        {/* Genres */}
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
