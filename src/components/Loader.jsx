import React from 'react';

/**
 * Loader Component - Loading skeleton for crypto list
 * Shows different layouts for mobile and desktop
 */
const Loader = () => {
  return (
    <div className="space-y-4 animate-pulse">
      
      {/* Mobile Card Skeletons */}
      <div className="lg:hidden space-y-4">
        {Array(6)
          .fill(0)
          .map((_, idx) => (
            <div
              key={idx}
              className="bg-dark-secondary border border-dark-border rounded-2xl p-5"
            >
              {/* Header skeleton */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-dark-tertiary rounded-full shimmer"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-5 w-24 bg-dark-tertiary rounded shimmer"></div>
                  <div className="h-4 w-16 bg-dark-tertiary rounded shimmer"></div>
                </div>
                <div className="h-6 w-10 bg-dark-tertiary rounded shimmer"></div>
              </div>

              {/* Price skeleton */}
              <div className="h-8 w-32 bg-dark-tertiary rounded shimmer mb-3"></div>

              {/* Badge skeleton */}
              <div className="h-7 w-20 bg-dark-tertiary rounded-lg shimmer mb-4"></div>

              {/* Stats skeleton */}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-dark-border">
                <div className="space-y-2">
                  <div className="h-3 w-16 bg-dark-tertiary rounded shimmer"></div>
                  <div className="h-4 w-20 bg-dark-tertiary rounded shimmer"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-16 bg-dark-tertiary rounded shimmer"></div>
                  <div className="h-4 w-20 bg-dark-tertiary rounded shimmer"></div>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Desktop Table Skeleton */}
      <div className="hidden lg:block bg-dark-secondary rounded-xl border border-dark-border overflow-hidden">
        {/* Table header skeleton */}
        <div className="bg-dark-tertiary border-b border-dark-border px-6 py-4">
          <div className="flex space-x-4">
            {Array(7)
              .fill(0)
              .map((_, idx) => (
                <div
                  key={idx}
                  className="h-4 bg-dark-border rounded shimmer"
                  style={{ width: `${Math.random() * 40 + 60}px` }}
                ></div>
              ))}
          </div>
        </div>

        {/* Table rows skeleton */}
        {Array(10)
          .fill(0)
          .map((_, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-4 px-6 py-4 border-b border-dark-border last:border-b-0"
            >
              {/* Rank */}
              <div className="h-4 w-8 bg-dark-tertiary rounded shimmer"></div>

              {/* Icon + Name */}
              <div className="flex items-center space-x-3 flex-1">
                <div className="w-8 h-8 bg-dark-tertiary rounded-full shimmer"></div>
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-dark-tertiary rounded shimmer"></div>
                  <div className="h-3 w-16 bg-dark-tertiary rounded shimmer"></div>
                </div>
              </div>

              {/* Price */}
              <div className="h-4 w-24 bg-dark-tertiary rounded shimmer"></div>

              {/* 24h Change */}
              <div className="h-6 w-20 bg-dark-tertiary rounded shimmer"></div>

              {/* 7d Change */}
              <div className="h-6 w-20 bg-dark-tertiary rounded shimmer"></div>

              {/* Market Cap */}
              <div className="h-4 w-24 bg-dark-tertiary rounded shimmer"></div>

              {/* Volume */}
              <div className="h-4 w-24 bg-dark-tertiary rounded shimmer"></div>
            </div>
          ))}
      </div>

      {/* Loading text */}
      <div className="text-center py-4">
        <p className="text-sm text-text-tertiary">Loading cryptocurrency data...</p>
      </div>
    </div>
  );
};

export default Loader;