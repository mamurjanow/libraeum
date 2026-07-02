import { FavoritesProvider } from "./context/FavoritesContext";
import { UserProvider } from "./context/UserContext";
import { LocaleProvider } from "./i18n/LocaleContext";
import { useNavigation, PAGES } from "./hooks/useNavigation";
import { useBooks } from "./hooks/useBooks";
import { useReadingStats } from "./hooks/useReadingStats";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Loader from "./components/ui/Loader";
import ErrorMessage from "./components/ui/ErrorMessage";
import AchievementToast from "./components/achievements/AchievementToast";

import Home from "./pages/Home";
import Library from "./pages/Library";
import BookDetails from "./pages/BookDetails";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile/Profile";
import History from "./pages/History/History";
import Reading from "./pages/Reading/Reading";

import "./styles/global.css";

/* Inner router — needs to live inside all providers so it can use context */
function Router({ books }) {
  const { page, selectedBook, navigate, openBook, openReading, goBack } =
    useNavigation();

  // Trigger achievement checks on every render (cheap — memoised inside)
  useReadingStats();

  const noShell = page === PAGES.READING; // reading page has its own full-screen shell

  return (
    <>
      {!noShell && <Navbar page={page} navigate={navigate} />}

      <main>
        {page === PAGES.HOME && (
          <Home books={books} navigate={navigate} openBook={openBook} />
        )}
        {page === PAGES.LIBRARY && (
          <Library books={books} openBook={openBook} />
        )}
        {page === PAGES.DETAILS && selectedBook && (
          <BookDetails
            book={selectedBook}
            books={books}
            goBack={goBack}
            openBook={openBook}
            openReading={openReading}
          />
        )}
        {page === PAGES.FAVORITES && (
          <Favorites books={books} navigate={navigate} openBook={openBook} />
        )}
        {page === PAGES.ABOUT && <About />}
        {page === PAGES.CONTACT && <Contact />}
        {page === PAGES.PROFILE && <Profile books={books} />}
        {page === PAGES.HISTORY && (
          <History
            books={books}
            openBook={openBook}
            openReading={openReading}
          />
        )}
        {page === PAGES.READING && selectedBook && (
          <Reading book={selectedBook} goBack={goBack} />
        )}
      </main>

      {!noShell && <Footer navigate={navigate} />}

      {/* Global achievement unlock toast */}
      <AchievementToast />
    </>
  );
}

export default function App() {
  const { books, loading, error } = useBooks();

  return (
    <ThemeProvider>
      <LocaleProvider>
        <UserProvider>
          <FavoritesProvider>
            {loading && <Loader />}
            {error && <ErrorMessage message={error} />}
            {!loading && !error && <Router books={books} />}
          </FavoritesProvider>
        </UserProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
