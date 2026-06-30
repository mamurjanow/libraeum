import { useState, useMemo, useCallback } from "react";

const SORT_OPTIONS = {
  "":             (a, b) => 0,
  "rating-desc":  (a, b) => b.rating - a.rating,
  "rating-asc":   (a, b) => a.rating - b.rating,
  "title-asc":    (a, b) => a.title.localeCompare(b.title),
  "title-desc":   (a, b) => b.title.localeCompare(a.title),
  "year-desc":    (a, b) => b.year - a.year,
  "year-asc":     (a, b) => a.year - b.year,
};

export function useFilteredBooks(books, perPage = 6) {
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("");
  const [author,   setAuthor]   = useState("");
  const [sort,     setSort]     = useState("");
  const [page,     setPage]     = useState(1);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return books
      .filter((b) => !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
      .filter((b) => !category || b.category === category)
      .filter((b) => !author   || b.author   === author)
      .sort(SORT_OPTIONS[sort] ?? SORT_OPTIONS[""]);
  }, [books, search, category, author, sort]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated  = useMemo(
    () => filtered.slice((page - 1) * perPage, page * perPage),
    [filtered, page, perPage]
  );

  const setSearchAndReset   = useCallback((v) => { setSearch(v);   setPage(1); }, []);
  const setCategoryAndReset = useCallback((v) => { setCategory(v); setPage(1); }, []);
  const setAuthorAndReset   = useCallback((v) => { setAuthor(v);   setPage(1); }, []);
  const setSortAndReset     = useCallback((v) => { setSort(v);     setPage(1); }, []);

  const resetAll = useCallback(() => {
    setSearch(""); setCategory(""); setAuthor(""); setSort(""); setPage(1);
  }, []);

  const hasActiveFilters = !!(search || category || author || sort);

  return {
    // values
    search, category, author, sort, page,
    // computed
    filtered, paginated, totalPages, totalResults: filtered.length,
    hasActiveFilters,
    // setters
    setSearch:   setSearchAndReset,
    setCategory: setCategoryAndReset,
    setAuthor:   setAuthorAndReset,
    setSort:     setSortAndReset,
    setPage,
    resetAll,
  };
}
