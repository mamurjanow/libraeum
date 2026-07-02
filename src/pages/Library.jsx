import React from "react";
import SearchBar from "../components/ui/SearchBar";
import FilterSelect from "../components/ui/FilterSelect";
import Pagination from "../components/ui/Pagination";
import BookGrid from "../components/book/BookGrid";
import {
  GridIcon,
  ListIcon,
  FilterIcon,
  SortIcon,
} from "../components/ui/Icons";
import { useFilteredBooks } from "../hooks/useFilteredBooks";
import { CATEGORIES, AUTHORS } from "../data/books";
import { useLocale } from "../i18n/LocaleContext";
import styles from "./Library.module.css";

export default function Library({ books, openBook }) {
  const { t } = useLocale();

  const [viewMode, setViewMode] = React.useState("grid");

  const {
    search,
    category,
    author,
    sort,
    page,
    paginated,
    totalPages,
    totalResults,
    hasActiveFilters,
    setSearch,
    setCategory,
    setAuthor,
    setSort,
    setPage,
    resetAll,
  } = useFilteredBooks(books, 9);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>{t("lib_title")}</h1>

          <p className={styles.count}>
            {totalResults} {t("lib_books_count")}{" "}
            {hasActiveFilters && (
              <span className={styles.filtered}>{t("lib_filtered")}</span>
            )}
          </p>
        </div>
      </div>

      <div className={styles.controls}>
        <SearchBar value={search} onChange={setSearch} />

        <div className={styles.filterRow}>
          <FilterSelect
            label={t("lib_all_categories")}
            value={category}
            options={CATEGORIES}
            onChange={setCategory}
            icon={<FilterIcon />}
          />

          <FilterSelect
            label={t("lib_all_authors")}
            value={author}
            options={AUTHORS}
            onChange={setAuthor}
          />

          <SortSelect value={sort} onChange={setSort} t={t} />

          <div className={styles.viewToggle}>
            <button
              className={`${styles.toggleBtn} ${
                viewMode === "grid" ? styles.toggleActive : ""
              }`}
              onClick={() => setViewMode("grid")}
            >
              <GridIcon size={17} />
            </button>

            <button
              className={`${styles.toggleBtn} ${
                viewMode === "list" ? styles.toggleActive : ""
              }`}
              onClick={() => setViewMode("list")}
            >
              <ListIcon size={17} />
            </button>
          </div>

          {hasActiveFilters && (
            <button className={styles.clearBtn} onClick={resetAll}>
              {t("lib_clear")}
            </button>
          )}
        </div>
      </div>

      {paginated.length === 0 ? (
        <EmptyState onReset={resetAll} />
      ) : (
        <>
          <BookGrid
            books={paginated}
            onView={openBook}
            listView={viewMode === "list"}
          />

          <Pagination current={page} total={totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}

function SortSelect({ value, onChange, t }) {
  const opts = [
    { value: "rating-desc", label: "Rating: High → Low" },
    { value: "rating-asc", label: "Rating: Low → High" },
    { value: "title-asc", label: "Title: A → Z" },
    { value: "title-desc", label: "Title: Z → A" },
    { value: "year-desc", label: "Year: Newest" },
    { value: "year-asc", label: "Year: Oldest" },
  ];

  return (
    <div className={`${styles.sortWrap} ${value ? styles.active : ""}`}>
      <SortIcon />

      <select
        className={styles.sortSelect}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">{t("lib_sort")}</option>

        {opts.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function EmptyState({ onReset }) {
  const { t } = useLocale();

  return (
    <div className={styles.empty}>
      <span className={styles.emptyIcon}>🔍</span>

      <h3>{t("lib_no_results")}</h3>

      <p>{t("lib_no_results_sub")}</p>

      <button className={styles.resetBtn} onClick={onReset}>
        {t("lib_clear")}
      </button>
    </div>
  );
}
