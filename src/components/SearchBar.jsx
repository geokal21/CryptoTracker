import React, { useState, useRef, useEffect } from 'react';

/**
 * Enhanced SearchBar Component with history and suggestions
 * 
 * @param {Function} onSearch - Callback when search term changes
 * @param {Array} searchHistory - Recent search terms
 * @param {Function} onUseHistory - Callback to use a history term
 * @param {Function} onClearHistory - Callback to clear history
 * @param {boolean} isSearching - Loading state
 * @param {number} resultsCount - Number of filtered results
 * @param {string} placeholder - Input placeholder
 */
const SearchBar = ({ 
  onSearch, 
  searchHistory = [],
  onUseHistory,
  onClearHistory,
  isSearching = false,
  resultsCount = 0,
  placeholder = 'Search cryptocurrencies by name or symbol...' 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const inputRef = useRef(null);
  const historyRef = useRef(null);

  // Handle input change with debouncing
  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  // Handle clear button
  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
    inputRef.current?.focus();
  };

  // Handle keyboard shortcuts
  const handleKeyDown = (e) => {
    // Clear on Escape
    if (e.key === 'Escape') {
      handleClear();
      setShowHistory(false);
    }
    
    // Focus search on Ctrl/Cmd + K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      inputRef.current?.focus();
    }
  };

  // Handle clicking outside to close history
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        historyRef.current && 
        !historyRef.current.contains(event.target) &&
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        setShowHistory(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Use a search term from history
  const handleHistoryClick = (term) => {
    setSearchTerm(term);
    onSearch(term);
    if (onUseHistory) onUseHistory(term);
    setShowHistory(false);
    inputRef.current?.focus();
  };

  return (
    <div className="relative mb-6">
      <div className="relative">
        {/* Search Icon - Left Side */}
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          {isSearching ? (
            <svg 
              className="animate-spin h-5 w-5 text-accent-primary" 
              fill="none" 
              viewBox="0 0 24 24"
            >
              <circle 
                className="opacity-25" 
                cx="12" 
                cy="12" 
                r="10" 
                stroke="currentColor" 
                strokeWidth="4"
              />
              <path 
                className="opacity-75" 
                fill="currentColor" 
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5 text-text-tertiary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          )}
        </div>

        {/* Search Input */}
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => searchHistory.length > 0 && setShowHistory(true)}
          placeholder={placeholder}
          className="w-full h-12 pl-12 pr-24 bg-dark-tertiary border border-dark-border rounded-xl text-text-primary placeholder-text-tertiary focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all duration-200"
          aria-label="Search cryptocurrencies by name or symbol"
          autoComplete="off"
        />

        {/* Right Side Actions */}
        <div className="absolute inset-y-0 right-0 pr-2 flex items-center space-x-1">
          {/* Keyboard Shortcut Hint */}
          {!searchTerm && (
            <div className="hidden sm:flex items-center space-x-1 px-2 py-1 bg-dark-border rounded text-xs text-text-tertiary">
              <kbd className="font-mono">⌘</kbd>
              <kbd className="font-mono">K</kbd>
            </div>
          )}

          {/* Clear Button */}
          {searchTerm && (
            <button
              onClick={handleClear}
              className="p-2 text-text-tertiary hover:text-text-primary transition-colors rounded-lg hover:bg-dark-border"
              aria-label="Clear search"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Search History Dropdown */}
      {showHistory && searchHistory.length > 0 && !searchTerm && (
        <div 
          ref={historyRef}
          className="absolute top-full mt-2 w-full bg-dark-secondary border border-dark-border rounded-xl shadow-lg overflow-hidden z-10"
        >
          <div className="flex items-center justify-between px-4 py-2 border-b border-dark-border">
            <span className="text-xs text-text-tertiary uppercase tracking-wide font-semibold">
              Recent Searches
            </span>
            {onClearHistory && (
              <button
                onClick={() => {
                  onClearHistory();
                  setShowHistory(false);
                }}
                className="text-xs text-accent-primary hover:text-accent-primary/80 font-medium"
              >
                Clear
              </button>
            )}
          </div>
          <ul className="max-h-48 overflow-y-auto">
            {searchHistory.map((term, index) => (
              <li key={index}>
                <button
                  onClick={() => handleHistoryClick(term)}
                  className="w-full px-4 py-2.5 text-left text-text-primary hover:bg-dark-tertiary transition-colors flex items-center space-x-3"
                >
                  <svg 
                    className="w-4 h-4 text-text-tertiary" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                    />
                  </svg>
                  <span className="text-sm">{term}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Search Results Count */}
      {searchTerm && (
        <div className="flex items-center justify-between mt-2 px-1">
          <p className="text-xs text-text-tertiary">
            {isSearching ? (
              'Searching...'
            ) : (
              <>
                Found <span className="font-semibold text-text-secondary">{resultsCount}</span> {resultsCount === 1 ? 'result' : 'results'} for{' '}
                <span className="font-semibold text-text-primary">"{searchTerm}"</span>
              </>
            )}
          </p>
          {resultsCount === 0 && !isSearching && (
            <button
              onClick={handleClear}
              className="text-xs text-accent-primary hover:underline"
            >
              Clear search
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;