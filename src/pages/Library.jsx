import SearchBar   from "../components/ui/SearchBar";
import FilterSelect from "../components/ui/FilterSelect";
import Pagination   from "../components/ui/Pagination";
import BookGrid     from "../components/book/BookGrid";
import { GridIcon, ListIcon, FilterIcon, SortIcon } from "../components/ui/Icons";
import { useFilteredBooks } from "../hooks/useFilteredBooks";
import { CATEGORIES, AUTHORS } from "../data/books";
import styles from "./Library.module.css";

export default function Library({ books, openBook }) {
  const [viewMode, setViewMode] = React.useState("grid"); // "grid" | "list"

  const {
    search, category, author, sort, page,
    paginated, totalPages, totalResults, hasActiveFilters,
    setSearch, setCategory, setAuthor, setSort, setPage, resetAll,
  } = useFilteredBooks(books, 9);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>The Library</h1>
          <p className={styles.count}>
            {totalResults} book{totalResults !== 1 ? "s" : ""}{" "}
            {hasActiveFilters && <span className={styles.filtered}>filtered</span>}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <SearchBar value={search} onChange={setSearch} />

        <div className={styles.filterRow}>
          <FilterSelect
            label="All Categories"
            value={category}
            options={CATEGORIES}
            onChange={setCategory}
            icon={<FilterIcon />}
          />
          <FilterSelect
            label="All Authors"
            value={author}
            options={AUTHORS}
            onChange={setAuthor}
          />
          <FilterSelect
            label="Sort by…"
            value={sort}
            options={[]}
            onChange={setSort}
            icon={<SortIcon />}
          >
            {/* We'll handle sort options inside the component via custom render */}
          </FilterSelect>
          <SortSelect value={sort} onChange={setSort} />

          {/* View toggle */}
          <div className={styles.viewToggle}>
            <button
              className={`${styles.toggleBtn} ${viewMode === "grid" ? styles.toggleActive : ""}`}
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
            >
              <GridIcon size={17} />
            </button>
            <button
              className={`${styles.toggleBtn} ${viewMode === "list" ? styles.toggleActive : ""}`}
              onClick={() => setViewMode("list")}
              aria-label="List view"
            >
              <ListIcon size={17} />
            </button>
          </div>

          {hasActiveFilters && (
            <button className={styles.clearBtn} onClick={resetAll}>
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {paginated.length === 0 ? (
        <EmptyState onReset={resetAll} />
      ) : (
        <>
          <BookGrid books={paginated} onView={openBook} listView={viewMode === "list"} />
          <Pagination current={page} total={totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}

function SortSelect({ value, onChange }) {
  const opts = [
    { value: "rating-desc",  label: "Rating: High → Low" },
    { value: "rating-asc",   label: "Rating: Low → High" },
    { value: "title-asc",    label: "Title: A → Z" },
    { value: "title-desc",   label: "Title: Z → A" },
    { value: "year-desc",    label: "Year: Newest" },
    { value: "year-asc",     label: "Year: Oldest" },
  ];
  return (
    <div className={`${styles.sortWrap} ${value ? styles.active : ""}`}>
      <SortIcon />
      <select
        className={styles.sortSelect}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Sort by…</option>
        {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function EmptyState({ onReset }) {
  return (
    <div className={styles.empty}>
      <span className={styles.emptyIcon}>🔍</span>
      <h3>No books found</h3>
      <p>Try different filters or search terms.</p>
      <button className={styles.resetBtn} onClick={onReset}>Clear all filters</button>
    </div>
  );
}

import React from "react";
