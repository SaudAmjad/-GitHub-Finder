/**
 * App.jsx
 * Root component that manages global state and orchestrates all child components.
 * Handles: theme toggle, search logic, API calls, loading & error states.
 */

import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar.jsx';
import UserProfile from './components/UserProfile.jsx';
import RepoList from './components/RepoList.jsx';
import { fetchUser, fetchRepos } from './services/githubApi.js';

function App() {
  // ─── State ─────────────────────────────────────────
  const [user, setUser] = useState(null);           // GitHub user profile data
  const [repos, setRepos] = useState([]);           // User's repositories
  const [loading, setLoading] = useState(false);    // Loading spinner flag
  const [error, setError] = useState('');           // Error message string
  const [darkMode, setDarkMode] = useState(true);   // Theme: dark by default
  const [searched, setSearched] = useState(false);  // Whether a search has been made

  // Apply dark/light class to <html> element for global theming
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // ─── Search Handler ────────────────────────────────
  /**
   * Called by SearchBar when the user submits a username.
   * Fetches both user profile and repos concurrently using Promise.all.
   * @param {string} username
   */
  const handleSearch = async (username) => {
    // Reset previous results and set loading state
    setLoading(true);
    setError('');
    setUser(null);
    setRepos([]);
    setSearched(true);

    try {
      // Fetch user profile and repos at the same time for speed
      const [userData, reposData] = await Promise.all([
        fetchUser(username),
        fetchRepos(username),
      ]);

      setUser(userData);
      setRepos(reposData);
    } catch (err) {
      // Show the error message from our API service
      setError(err.message);
    } finally {
      // Always turn off loading, whether success or error
      setLoading(false);
    }
  };

  // ─── Render ────────────────────────────────────────
  return (
    <div className="app">
      {/* Ambient background grid */}
      <div className="bg-grid" aria-hidden="true" />

      {/* Glowing orbs for atmosphere */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />

      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-left">
          <div className="logo-mark">GH</div>
          <div className="header-titles">
            <h1 className="app-title">GitHub Finder</h1>
            <p className="app-subtitle">// explore developers on github</p>
          </div>
        </div>

        {/* Dark / Light mode toggle */}
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
        >
          <span className="toggle-icon">{darkMode ? '☀' : '◑'}</span>
          <span className="toggle-label">{darkMode ? 'Light' : 'Dark'}</span>
        </button>
      </header>

      {/* ── Main content ── */}
      <main className="app-main">
        {/* Search bar */}
        <SearchBar onSearch={handleSearch} loading={loading} />

        {/* ── Loading state ── */}
        {loading && (
          <div className="loading-container">
            <div className="loading-spinner">
              <div className="spinner-ring" />
              <div className="spinner-ring spinner-ring-2" />
              <div className="spinner-ring spinner-ring-3" />
            </div>
            <p className="loading-text">Fetching data from GitHub...</p>
          </div>
        )}

        {/* ── Error state ── */}
        {!loading && error && (
          <div className="error-container">
            <div className="error-icon">!</div>
            <div className="error-content">
              <p className="error-title">Command Failed</p>
              <p className="error-message">{error}</p>
            </div>
          </div>
        )}

        {/* ── Results ── */}
        {!loading && user && (
          <div className="results-container">
            <UserProfile user={user} />
            <RepoList repos={repos} />
          </div>
        )}

        {/* ── Default / idle state ── */}
        {!loading && !error && !user && (
          <div className="idle-state">
            {searched ? null : (
              <>
                <div className="idle-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </div>
                <p className="idle-text">Search for any GitHub user to get started</p>
                <p className="idle-hint">Try searching: <em>SaudAmjad</em>, <em>umar32101</em></p>
              </>
            )}
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="app-footer">
        <span>Built with React + Vite</span>
        <span className="footer-sep">·</span>
        <span>GitHub REST API </span>
      </footer>
    </div>
  );
}

export default App;
