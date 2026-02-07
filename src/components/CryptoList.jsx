import React from 'react';
import CryptoTable from './CryptoTable';
import CryptoGrid from './CryptoGrid';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import EmptyState from './EmptyState';

/**
 * CryptoList Component - Main container for displaying crypto data
 * 
 * @param {Array} cryptos - Array of cryptocurrency data
 * @param {Boolean} loading - Loading state
 * @param {String} error - Error message if fetch failed
 * @param {Function} onRetry - Retry function for error state
 * @param {String} searchTerm - Current search term (for empty state)
 * @param {Function} onClearSearch - Clear search function
 */
const CryptoList = ({ 
  cryptos, 
  loading, 
  error, 
  onRetry,
  searchTerm = '',
  onClearSearch 
}) => {
  
  // Loading State
  if (loading) {
    return <Loader />;
  }

  // Error State
  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  // Empty State (no results after search/filter)
  if (cryptos.length === 0) {
    return <EmptyState searchTerm={searchTerm} onClear={onClearSearch} />;
  }

  // Success State - Display Data
  return (
    <div className="space-y-6">
      {/* Desktop View - Table */}
      <CryptoTable cryptos={cryptos} />

      {/* Mobile View - Cards */}
      <CryptoGrid cryptos={cryptos} />

      {/* Results Footer */}
      <div className="text-center pt-4 pb-8">
        <p className="text-sm text-text-tertiary">
          Showing {cryptos.length} cryptocurrencies
        </p>
      </div>
    </div>
  );
};

export default CryptoList;