import React from 'react';

/**
 * ErrorMessage Component - Display errors with retry option
 * 
 * @param {String} message - Error message to display
 * @param {Function} onRetry - Callback to retry the action
 */
const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="bg-accent-danger/10 border border-accent-danger/30 rounded-2xl p-8 max-w-md w-full text-center">
        
        {/* Error Icon */}
        <div className="w-16 h-16 bg-accent-danger/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-accent-danger"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        {/* Error Title */}
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Oops! Something went wrong
        </h3>

        {/* Error Message */}
        <p className="text-text-secondary mb-6 leading-relaxed">
          {message || 'Unable to fetch cryptocurrency data. Please check your connection and try again.'}
        </p>

        {/* Retry Button */}
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-accent-primary hover:bg-accent-primary/80 text-white font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-dark-primary shadow-lg hover:shadow-xl"
        >
          <span className="flex items-center justify-center space-x-2">
            <svg
              className="w-5 h-5"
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
            <span>Try Again</span>
          </span>
        </button>

        {/* Help Text */}
        <p className="text-xs text-text-tertiary mt-4">
          If the problem persists, please try again later
        </p>
      </div>
    </div>
  );
};

export default ErrorMessage;