import { useState } from "react";
import {
  FaHome,
  IoLibrary,
  FaHeart,
  FaUserCircle,
  MdHistory,
  HiMenu,
  HiX,
  IoLanguage,
  MdMenuBook,
} from "../ui/ReactIcons";

import { useFavorites } from "../../context/FavoritesContext";
import { useTheme } from "../../context/ThemeContext";
import { PAGES } from "../../hooks/useNavigation";
import { useLocale } from "../../i18n/LocaleContext";
import { LANGUAGES } from "../../i18n/translations";
import { MdDarkMode, MdLightMode } from "../ui/ReactIcons";
import styles from "./Navbar.module.css";
import { GiBookCover } from "react-icons/gi";
import AVATARS from "../../data/avatars";
import { useUser } from "../../context/UserContext";

function NavIcon({ id }) {
  const icons = {
    [PAGES.HOME]: <FaHome size={16} />,
    [PAGES.LIBRARY]: <IoLibrary size={16} />,
    [PAGES.FAVORITES]: <FaHeart size={15} />,
    [PAGES.PROFILE]: <FaUserCircle size={16} />,
    [PAGES.HISTORY]: <MdHistory size={17} />,
  };

  return icons[id] ?? null;
}

export default function Navbar({ page, navigate }) {
  const { favorites } = useFavorites();
  const { t, locale, setLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { profile } = useUser();

  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const NAV_LINKS = [
    { id: PAGES.HOME, labelKey: "nav_home" },
    { id: PAGES.LIBRARY, labelKey: "nav_library" },
    { id: PAGES.FAVORITES, labelKey: "nav_favorites" },
    { id: PAGES.HISTORY, labelKey: "nav_history" },
  ];

  const handleNav = (target) => {
    navigate(target);
    setOpen(false);
  };

  const currentLang = LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];
  const NavbarAvatar =
  typeof profile.avatar === "number"
    ? AVATARS[profile.avatar] || FaUserCircle
    : FaUserCircle;

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {/* LOGO */}
        <button className={styles.logo} onClick={() => handleNav(PAGES.HOME)}>
          <div className={styles.logoIcon}>
            <GiBookCover size={30} />
          </div>
          <span>Libraeum</span>
        </button>

        {/* LINKS */}
        <ul className={`${styles.links} ${open ? styles.open : ""}`}>
          {NAV_LINKS.map(({ id, labelKey }) => (
            <li key={id}>
              <button
                className={`${styles.link} ${page === id ? styles.active : ""}`}
                onClick={() => handleNav(id)}
              >
                <NavIcon id={id} />
                {t(labelKey)}

                {id === PAGES.FAVORITES && favorites.length > 0 && (
                  <span className={styles.badge}>{favorites.length}</span>
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* RIGHT SIDE */}
        <div className={styles.rightSide}>
          <button className={styles.themeBtn} onClick={toggleTheme}>
            {theme === "dark" ? (
              <>
                <MdDarkMode size={16} />
                Dark
              </>
            ) : (
              <>
                <MdLightMode size={16} />
                Light
              </>
            )}
          </button>

          <span className={styles.separator}>|</span>

          {/* LANGUAGE */}
          <div className={styles.langWrap}>
            <button
              className={styles.langBtn}
              onClick={() => setLangOpen((o) => !o)}
            >
              <IoLanguage size={16} />
              <span>
                {currentLang.flag} {currentLang.code.toUpperCase()}
              </span>
            </button>

            {langOpen && (
              <div className={styles.langDropdown}>
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    className={`${styles.langItem} ${
                      locale === l.code ? styles.langActive : ""
                    }`}
                    onClick={() => {
                      setLocale(l.code);
                      setLangOpen(false);
                    }}
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PROFILE */}
          <button
            className={`${styles.profileBtn} ${
              page === PAGES.PROFILE ? styles.active : ""
            }`}
            onClick={() => handleNav(PAGES.PROFILE)}
          >
            <NavbarAvatar size={18} />
          </button>

          {/* HAMBURGER */}
          <button
            className={styles.hamburger}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <HiX size={22} /> : <HiMenu size={22} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
