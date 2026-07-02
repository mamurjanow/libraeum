import { useState, useCallback } from "react";

export const PAGES = {
  HOME:     "Home",
  LIBRARY:  "Library",
  DETAILS:  "Details",
  FAVORITES:"Favorites",
  ABOUT:    "About",
  CONTACT:  "Contact",
  PROFILE:  "Profile",
  HISTORY:  "History",
  READING:  "Reading",
};

export function useNavigation(initial = PAGES.HOME) {
  const [page,         setPageState]  = useState(initial);
  const [prevPage,     setPrevPage]   = useState(initial);
  const [selectedBook, setSelectedBook] = useState(null);

  const navigate = useCallback((target, book = null) => {
    setPrevPage((p) => p);
    setPageState((prev) => {
      setPrevPage(prev);
      return target;
    });
    if (book) setSelectedBook(book);
    else if (target !== PAGES.DETAILS) setSelectedBook(null);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openBook = useCallback((book) => {
    setPageState((prev) => { setPrevPage(prev); return PAGES.DETAILS; });
    setSelectedBook(book);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openReading = useCallback((book) => {
    setPageState((prev) => { setPrevPage(prev); return PAGES.READING; });
    setSelectedBook(book);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goBack = useCallback(() => {
    setPageState(prevPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [prevPage]);

  return { page, selectedBook, navigate, openBook, openReading, goBack };
}
