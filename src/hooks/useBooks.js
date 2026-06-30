import { useState, useEffect } from "react";
import { BOOKS } from "../data/books";

/**
 * Simulates an async data fetch with loading & error states.
 * Swap the setTimeout block for a real fetch() call if you wire up an API.
 */
export function useBooks() {
  const [books, setBooks]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        // Simulate network latency (remove in production)
        await new Promise((res) => setTimeout(res, 900));

        if (!cancelled) {
          setBooks(BOOKS);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load books.");
          setLoading(false);
        }
      }
    };

    load();
    return () => { cancelled = true; };
  }, []);

  return { books, loading, error };
}
