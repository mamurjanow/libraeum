import { useState } from "react";
import { BookIcon, MenuIcon, XIcon } from "../ui/Icons";
import { useFavorites } from "../../context/FavoritesContext";
import { PAGES } from "../../hooks/useNavigation";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { id: PAGES.HOME,      label: "Home" },
  { id: PAGES.LIBRARY,   label: "Library" },
  { id: PAGES.FAVORITES, label: "Favorites" },
  { id: PAGES.ABOUT,     label: "About" },
  { id: PAGES.CONTACT,   label: "Contact" },
];

export default function Navbar({ page, navigate }) {
  const { favorites } = useFavorites();
  const [open, setOpen] = useState(false);

  const handleNav = (target) => {
    navigate(target);
    setOpen(false);
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {/* Logo */}
        <button className={styles.logo} onClick={() => handleNav(PAGES.HOME)}>
          <span className={styles.logoIcon}><BookIcon size={19} /></span>
          <span className={styles.logoText}>Libraeum</span>
        </button>

        {/* Desktop links */}
        <ul className={`${styles.links} ${open ? styles.open : ""}`}>
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <button
                className={`${styles.link} ${page === id ? styles.active : ""}`}
                onClick={() => handleNav(id)}
              >
                {label}
                {id === PAGES.FAVORITES && favorites.length > 0 && (
                  <span className={styles.badge}>{favorites.length}</span>
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <XIcon size={20} /> : <MenuIcon size={20} />}
        </button>
      </nav>
    </header>
  );
}
