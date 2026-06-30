import styles from "./About.module.css";

const TECHS = [
  { icon: "⚛️", name: "React 18",        desc: "Functional components, hooks, context API" },
  { icon: "🎨", name: "CSS Modules",     desc: "Scoped styles, glassmorphism, custom properties" },
  { icon: "📦", name: "Custom Hooks",    desc: "useBooks, useFilteredBooks, useNavigation, useForm" },
  { icon: "🌐", name: "Open Library",    desc: "Real book covers fetched from openlibrary.org" },
  { icon: "💾", name: "LocalStorage",    desc: "Favorites persist across browser sessions" },
  { icon: "📱", name: "Responsive",      desc: "Fluid layout for desktop, tablet, and mobile" },
];

const TEAM = [
  { initials: "LB", name: "Libraeum Team", role: "Design & Engineering" },
];

export default function About() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <p className={styles.eyebrow}>About the project</p>
        <h1 className={styles.heading}>
          Built for<br />
          <span className="gradient-text">Book Lovers</span>
        </h1>
        <p className={styles.sub}>
          Libraeum is a modern reading companion designed to make discovering,
          organising, and enjoying books feel effortless and beautiful.
        </p>
      </section>

      {/* Mission */}
      <section className={styles.section}>
        <div className={styles.missionGrid}>
          <div className={styles.missionCard}>
            <span className={styles.missionIcon}>🎯</span>
            <h3>Our Mission</h3>
            <p>
              We believe the interface between you and your next favourite story
              should disappear — leaving only the joy of reading. Every feature
              is designed with one goal: less searching, more reading.
            </p>
          </div>
          <div className={styles.missionCard}>
            <span className={styles.missionIcon}>✨</span>
            <h3>Our Values</h3>
            <p>
              Clarity over complexity. Every screen, every component, and every
              interaction is stripped back to its essence. Beauty in simplicity
              is not an accident — it is a choice made every day.
            </p>
          </div>
          <div className={styles.missionCard}>
            <span className={styles.missionIcon}>🚀</span>
            <h3>The Stack</h3>
            <p>
              Built entirely with React 18, CSS Modules, and custom hooks — no
              external UI libraries, no bloat. Just clean, purposeful code that
              performs well on every device.
            </p>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Technologies Used</h2>
        <div className={styles.techGrid}>
          {TECHS.map((t) => (
            <div key={t.name} className={styles.techCard}>
              <span className={styles.techIcon}>{t.icon}</span>
              <div>
                <h4 className={styles.techName}>{t.name}</h4>
                <p className={styles.techDesc}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture callout */}
      <section className={styles.section}>
        <div className={styles.archBox}>
          <h2>Project Architecture</h2>
          <p>The codebase is split into clear, single-responsibility layers:</p>
          <div className={styles.archGrid}>
            {[
              { dir: "src/pages/",           desc: "One file per route (Home, Library, BookDetails, Favorites, About, Contact)" },
              { dir: "src/components/ui/",   desc: "Generic, reusable primitives — SearchBar, Pagination, StarRating, Loader…" },
              { dir: "src/components/book/", desc: "Book-specific cards, grid, and skeleton loaders" },
              { dir: "src/components/layout/",desc: "Navbar & Footer — always-visible chrome" },
              { dir: "src/hooks/",           desc: "useBooks · useFilteredBooks · useNavigation · useForm" },
              { dir: "src/context/",         desc: "FavoritesContext — global favourites state + LocalStorage sync" },
              { dir: "src/data/",            desc: "books.js — static dataset (swap for fetch() at any time)" },
              { dir: "src/styles/",          desc: "global.css — design tokens, reset, animation keyframes" },
            ].map((a) => (
              <div key={a.dir} className={styles.archItem}>
                <code className={styles.archDir}>{a.dir}</code>
                <p className={styles.archDesc}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
