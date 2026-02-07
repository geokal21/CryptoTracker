/**
 * Advanced search function for cryptocurrencies
 * Searches by name, symbol, and optionally by ID
 * Case-insensitive with multiple search strategies
 * 
 * @param {Array} cryptos - Array of cryptocurrency objects
 * @param {string} searchTerm - Search query
 * @returns {Array} Filtered and sorted results
 */
export const searchCryptos = (cryptos, searchTerm) => {
  if (!searchTerm || searchTerm.trim() === '') {
    return cryptos;
  }

  const query = searchTerm.toLowerCase().trim();
  
  // Performance: Early return for empty results
  if (query.length === 0) {
    return cryptos;
  }

  const results = cryptos.filter(crypto => {
    const name = crypto.name?.toLowerCase() || '';
    const symbol = crypto.symbol?.toLowerCase() || '';
    const id = crypto.id?.toLowerCase() || '';

    // Multi-field search
    return (
      name.includes(query) ||
      symbol.includes(query) ||
      id.includes(query)
    );
  });

  // Sort results by relevance
  return results.sort((a, b) => {
    const aName = a.name?.toLowerCase() || '';
    const bName = b.name?.toLowerCase() || '';
    const aSymbol = a.symbol?.toLowerCase() || '';
    const bSymbol = b.symbol?.toLowerCase() || '';

    // Exact matches first
    if (aSymbol === query) return -1;
    if (bSymbol === query) return 1;
    if (aName === query) return -1;
    if (bName === query) return 1;

    // Starts with matches second
    if (aSymbol.startsWith(query) && !bSymbol.startsWith(query)) return -1;
    if (bSymbol.startsWith(query) && !aSymbol.startsWith(query)) return 1;
    if (aName.startsWith(query) && !bName.startsWith(query)) return -1;
    if (bName.startsWith(query) && !aName.startsWith(query)) return 1;

    // Default: maintain market cap order
    return 0;
  });
};

/**
 * Highlight matching text in search results
 * 
 * @param {string} text - Original text
 * @param {string} query - Search query to highlight
 * @returns {Array} Array of text parts with highlight flags
 */
export const highlightMatch = (text, query) => {
  if (!query || !text) {
    return [{ text, highlight: false }];
  }

  const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
  const parts = text.split(regex);

  return parts.map(part => ({
    text: part,
    highlight: part.toLowerCase() === query.toLowerCase(),
  }));
};

/**
 * Escape special regex characters
 */
const escapeRegex = (string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

/**
 * Debounce function - delays execution
 * 
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Throttle function - limits execution rate
 * 
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};