import React from 'react';

/**
 * Header Component
 * 
 * @param {Function} onRefresh - Callback to refresh data
 * @param {Boolean} isRefreshing - Loading state for refresh button
 */
const Header = ({ onRefresh, isRefreshing }) => {
  return (
    <header className="sticky top-0 z-50 bg-dark-primary border-b border-dark-border backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo and Title Section */}
          <div className="flex items-center space-x-3">
            {/* Logo */}
            <div className="w-10 h-10 bg-gradient-to-br from-accent-primary to-accent-warning rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold">₿</span>
            </div>
            
            {/* Title and Tagline */}
            <div>
              <h1 className="text-xl font-bold text-text-primary tracking-tight">
                CryptoTracker
              </h1>
              <p className="text-xs text-text-tertiary hidden sm:block">
                Real-time cryptocurrency prices
              </p>
            </div>
          </div>

          {/* Actions Section */}
          <div className="flex items-center space-x-4">
            {/* Refresh Button */}
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="flex items-center space-x-2 px-4 py-2 bg-dark-secondary hover:bg-dark-tertiary border border-dark-border rounded-lg transition-all duration-200 hover:border-accent-primary disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-dark-primary"
              aria-label="Refresh cryptocurrency data"
            >
              {/* Refresh Icon */}
              <svg
                className={`w-5 h-5 transition-transform ${
                  isRefreshing ? 'animate-spin' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              
              {/* Button Text - Hidden on Mobile */}
              <span className="hidden sm:inline text-sm font-medium">
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;