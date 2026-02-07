import { useState, useEffect, useMemo, useCallback } from 'react';

/**
 * Custom hook for search functionality with debouncing and history
 * 
 * @param {Array} data - Array of items to search
 * @param {Function} searchFn - Custom search function
 * @param {number} debounceDelay - Debounce delay in ms (default: 300)
 * @returns {Object} Search state and functions
 */
export const useSearch = (data, searchFn, debounceDelay = 300) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Debounce search term
  useEffect(() => {
    setIsSearching(true);
    
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setIsSearching(false);
      
      // Add to search history if term is not empty
      if (searchTerm.trim() && !searchHistory.includes(searchTerm.trim())) {
        setSearchHistory(prev => [searchTerm.trim(), ...prev].slice(0, 5)); // Keep last 5
      }
    }, debounceDelay);

    return () => {
      clearTimeout(timer);
      setIsSearching(false);
    };
  }, [searchTerm, debounceDelay, searchHistory]);

  // Perform search with memoization
  const filteredData = useMemo(() => {
    if (!debouncedSearch.trim()) {
      return data;
    }
    return searchFn(data, debouncedSearch);
  }, [data, debouncedSearch, searchFn]);

  // Clear search
  const clearSearch = useCallback(() => {
    setSearchTerm('');
    setDebouncedSearch('');
  }, []);

  // Clear search history
  const clearHistory = useCallback(() => {
    setSearchHistory([]);
  }, []);

  // Use search from history
  const useHistoryTerm = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  return {
    searchTerm,
    setSearchTerm,
    debouncedSearch,
    filteredData,
    searchHistory,
    isSearching,
    clearSearch,
    clearHistory,
    useHistoryTerm,
    resultsCount: filteredData.length,
  };
};