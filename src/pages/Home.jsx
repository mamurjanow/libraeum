import BookGrid from "../components/book/BookGrid";
import StarRating from "../components/ui/StarRating";
import { ArrowIcon, BookIcon } from "../components/ui/Icons";
import { PAGES } from "../hooks/useNavigation";
import { CATEGORY_META } from "../data/books";
import { useFavorites } from "../context/FavoritesContext";
import styles from "./Home.module.css";

export default function Home({ books, navigate, openBook }) {
  const featured  = books.slice(0, 3);
  const topRated  = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const categories = Object.entries(CATEGORY_META).map(([name, meta]) => ({
    name, ...meta,
    count: books.filter((b) => b.category === name).length,
  }));

  return (
    <div className={styles.page}>
      {/* ── Hero ──────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />

        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>✦ Your personal reading universe</p>
          <h1 className={styles.heading}>
            Discover Books<br />
            <span className="gradient-text">That Move You</span>
          </h1>
          <p className={styles.sub}>
            Thousands of titles across every genre. Curated, rated, and ready to be your next great read.
          </p>
          <div className={styles.heroBtns}>
            <button className={styles.btnPrimary} onClick={() => navigate(PAGES.LIBRARY)}>
              Explore Library <ArrowIcon size={16} />
            </button>
            <button className={styles.btnGhost} onClick={() => navigate(PAGES.FAVORITES)}>
              My Favorites
            </button>
          </div>
          <div className={styles.stats}>
            <Stat num={`${books.length}+`} label="Books" />
            <div className={styles.statDiv} />
            <Stat num={[...new Set(books.map(b=>b.category))].length} label="Genres" />
            <div className={styles.statDiv} />
            <Stat num={[...new Set(books.map(b=>b.author))].length} label="Authors" />
          </div>
        </div>

        {/* Floating book covers */}
        <div className={styles.heroVisual}>
          {featured.map((b, i) => (
            <HeroBook key={b.id} book={b} index={i} onClick={() => openBook(b)} />
          ))}
        </div>
      </section>

      {/* ── Featured ──────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Featured Books</h2>
          <button className={styles.seeAll} onClick={() => navigate(PAGES.LIBRARY)}>
            View all <ArrowIcon size={15} />
          </button>
        </div>
        <BookGrid books={featured} onView={openBook} />
      </section>

      {/* ── Categories ────────────────────────── */}
      <section className={`${styles.section} ${styles.catSection}`}>
        <h2 className={styles.sectionTitle}>Browse by Category</h2>
        <div className={styles.catGrid}>
          {categories.filter(c => c.count > 0).map((cat) => (
            <button
              key={cat.name}
              className={styles.catCard}
              style={{ "--cat-color": cat.color }}
              onClick={() => navigate(PAGES.LIBRARY)}
            >
              <span className={styles.catEmoji}>{cat.emoji}</span>
              <span className={styles.catName}>{cat.name}</span>
              <span className={styles.catCount}>{cat.count} book{cat.count !== 1 ? "s" : ""}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Top Rated ─────────────────────────── */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Top Rated</h2>
          <button className={styles.seeAll} onClick={() => navigate(PAGES.LIBRARY)}>
            View all <ArrowIcon size={15} />
          </button>
        </div>
        <div className={styles.topGrid}>
          {topRated.map((b, i) => (
            <TopRatedRow key={b.id} book={b} rank={i + 1} onView={openBook} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ num, label }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statNum}>{num}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

function HeroBook({ book, index, onClick }) {
  const [imgErr, setImgErr] = React.useState(false);
  return (
    <div
      className={styles.heroBook}
      style={{ "--i": index, animationDelay: `${index * 0.55}s` }}
      onClick={onClick}
    >
      {!imgErr ? (
        <img src={book.cover} alt={book.title} onError={() => setImgErr(true)} />
      ) : (
        <div className={styles.heroBookPlaceholder}>
          <BookIcon size={24} />
        </div>
      )}
    </div>
  );
}

function TopRatedRow({ book, rank, onView }) {
  const { isFavorite, toggle } = useFavorites();
  const [imgErr, setImgErr] = React.useState(false);

  return (
    <div className={styles.topRow} onClick={() => onView(book)}>
      <span className={styles.rank}>#{rank}</span>
      <div className={styles.topCover}>
        {!imgErr
          ? <img src={book.cover} alt={book.title} onError={() => setImgErr(true)} />
          : <BookIcon size={16} />
        }
      </div>
      <div className={styles.topInfo}>
        <p className={styles.topTitle}>{book.title}</p>
        <p className={styles.topAuthor}>{book.author}</p>
      </div>
      <StarRating rating={book.rating} />
    </div>
  );
}

import React from "react";
