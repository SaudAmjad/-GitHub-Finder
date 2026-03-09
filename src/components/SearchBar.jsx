/**
 * SearchBar.jsx
 * The main search input component.
 * Handles user input and triggers the search on Enter key or button click.
 */

import { useState } from 'react';

/**
 * @param {Object} props
 * @param {Function} props.onSearch - Callback fired with the username string
 * @param {boolean} props.loading - Disables input/button while fetching
 */
function SearchBar({ onSearch, loading }) {
  // Local state for the input field value
  const [inputValue, setInputValue] = useState('');

  // Handle form submission (button click or Enter key)
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      onSearch(trimmed);
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      {/* Terminal-style prompt prefix */}
      <div className="search-prompt">
        <span className="prompt-symbol">$</span>
        <span className="prompt-cmd">gh user</span>
        <span className="prompt-flag">--find</span>
      </div>

      <div className="search-input-row">
        <input
          type="text"
          className="search-input"
          placeholder="enter username..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={loading}
          autoComplete="off"
          spellCheck="false"
          aria-label="GitHub username"
        />
        <button
          type="submit"
          className="search-btn"
          disabled={loading || !inputValue.trim()}
          aria-label="Search"
        >
          {loading ? (
            <span className="btn-loading">
              <span className="dot">.</span>
              <span className="dot">.</span>
              <span className="dot">.</span>
            </span>
          ) : (
            <span className="btn-text">EXECUTE</span>
          )}
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
