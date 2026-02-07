/**
 * Format price with appropriate decimal places
 */
export const formatPrice = (price) => {
  if (price === null || price === undefined) return '$0.00';
  
  if (price >= 1) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  } else if (price >= 0.01) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 4,
      maximumFractionDigits: 4,
    }).format(price);
  } else {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 6,
      maximumFractionDigits: 6,
    }).format(price);
  }
};

/**
 * Format percentage with sign
 */
export const formatPercentage = (percent) => {
  if (percent === null || percent === undefined) return '0.00%';
  const formatted = Math.abs(percent).toFixed(2);
  return percent >= 0 ? `+${formatted}%` : `-${formatted}%`;
};

/**
 * Format large numbers (Market Cap, Volume)
 */
export const formatMarketCap = (value) => {
  if (value === null || value === undefined) return '$0';
  
  if (value >= 1e12) {
    return `$${(value / 1e12).toFixed(2)}T`;
  }
  if (value >= 1e9) {
    return `$${(value / 1e9).toFixed(2)}B`;
  }
  if (value >= 1e6) {
    return `$${(value / 1e6).toFixed(2)}M`;
  }
  if (value >= 1e3) {
    return `$${(value / 1e3).toFixed(2)}K`;
  }
  return `$${value.toLocaleString()}`;
};

/**
 * Debounce function for search
 */
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};