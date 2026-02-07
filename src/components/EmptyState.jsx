import React from 'react';

/**
 * EmptyState Component - Shown when no results found
 * 
 * @param {String} searchTerm - Current search query
 * @param {Function} onClear - Callback to clear search
 */
const EmptyState = ({ searchTerm, onClear }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-center max-w-md">
        
        {/* Empty State Icon */}
        <div className="w-20 h-20 bg-dark-tertiary rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-text-tertiary"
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
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          No cryptocurrencies found
        </h3>

        {/* Description */}
        <p className="text-text-secondary mb-6 leading-relaxed">
          {searchTerm ? (
            <>
              We couldn't find any results for <span className="font-semibold text-text-primary">"{searchTerm}"</span>.
              <br />
              Try different search terms.
            </>
          ) : (
            'No cryptocurrency data available at the moment.'
          )}
        </p>

        {/* Clear Search Button */}
        {searchTerm && (
          <button
            onClick={onClear}
            className="px-6 py-2.5 bg-dark-tertiary hover:bg-dark-border text-text-primary font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-dark-primary"
          >
            Clear Search
          </button>
        )}

        {/* Help Text */}
        <p className="text-xs text-text-tertiary mt-6">
          💡 Tip: Try searching by cryptocurrency name or symbol
        </p>
      </div>
    </div>
  );
};

export default EmptyState;