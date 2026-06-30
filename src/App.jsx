import { FavoritesProvider } from "./context/FavoritesContext";
import { useNavigation, PAGES } from "./hooks/useNavigation";
import { useBooks }     from "./hooks/useBooks";

import Navbar      from "./components/layout/Navbar";
import Footer      from "./components/layout/Footer";
import Loader      from "./components/ui/Loader";
import ErrorMessage from "./components/ui/ErrorMessage";

import Home        from "./pages/Home";
import Library     from "./pages/Library";
import BookDetails from "./pages/BookDetails";
import Favorites   from "./pages/Favorites";
import About       from "./pages/About";
import Contact     from "./pages/Contact";

import "./styles/global.css";

function Router({ books }) {
  const { page, selectedBook, navigate, openBook, goBack } = useNavigation();

  return (
    <>
      <Navbar page={page} navigate={navigate} />

      <main>
        {page === PAGES.HOME     && <Home     books={books} navigate={navigate} openBook={openBook} />}
        {page === PAGES.LIBRARY  && <Library  books={books} openBook={openBook} />}
        {page === PAGES.DETAILS  && selectedBook && (
          <BookDetails book={selectedBook} books={books} goBack={goBack} openBook={openBook} />
        )}
        {page === PAGES.FAVORITES && <Favorites books={books} navigate={navigate} openBook={openBook} />}
        {page === PAGES.ABOUT    && <About />}
        {page === PAGES.CONTACT  && <Contact />}
      </main>

      <Footer navigate={navigate} />
    </>
  );
}

export default function App() {
  const { books, loading, error } = useBooks();

  return (
    <FavoritesProvider>
      {loading && <Loader />}
      {error   && <ErrorMessage message={error} />}
      {!loading && !error && <Router books={books} />}
    </FavoritesProvider>
  );
}
