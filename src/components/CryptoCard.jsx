import React from 'react';
import { formatPrice, formatPercentage, formatMarketCap } from '../utils/formatters';

/**
 * CryptoCard Component - Mobile card view
 * 
 * @param {Object} crypto - Cryptocurrency data object
 */
const CryptoCard = ({ crypto }) => {
  const isPositive = crypto.price_change_percentage_24h >= 0;

  return (
    <div className="bg-dark-secondary border border-dark-border rounded-2xl p-5 hover:border-accent-primary hover:shadow-lg hover:shadow-accent-primary/10 transition-all duration-300 cursor-pointer">
      
      {/* Header: Rank, Icon, Name */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3 flex-1">
          {/* Coin Icon */}
          <img
            src={crypto.image}
            alt={`${crypto.name} logo`}
            className="w-10 h-10 rounded-full flex-shrink-0"
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/40?text=?';
            }}
          />
          
          {/* Name & Symbol */}
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-text-primary text-base truncate">
              {crypto.name}
            </span>
            <span className="text-sm text-text-tertiary uppercase">
              {crypto.symbol}
            </span>
          </div>
        </div>

        {/* Rank Badge */}
        <span className="text-xs text-text-tertiary font-medium bg-dark-tertiary px-2.5 py-1 rounded-lg flex-shrink-0">
          #{crypto.market_cap_rank || '—'}
        </span>
      </div>

      {/* Price */}
      <div className="mb-3">
        <p className="text-2xl sm:text-3xl font-bold text-text-primary tabular-nums">
          {formatPrice(crypto.current_price)}
        </p>
      </div>

      {/* 24h Change Badge */}
      <div className="mb-4">
        <span
          className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-semibold ${
            isPositive
              ? 'bg-accent-success/10 text-accent-success'
              : 'bg-accent-danger/10 text-accent-danger'
          }`}
        >
          {formatPercentage(crypto.price_change_percentage_24h)}
          <span className="ml-1.5 text-xs font-bold">
            {isPositive ? '↗' : '↘'}
          </span>
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-dark-border">
        {/* Market Cap */}
        <div>
          <p className="text-xs text-text-tertiary mb-1 uppercase tracking-wide">
            Market Cap
          </p>
          <p className="text-sm font-semibold text-text-secondary tabular-nums">
            {formatMarketCap(crypto.market_cap)}
          </p>
        </div>

        {/* Volume */}
        <div>
          <p className="text-xs text-text-tertiary mb-1 uppercase tracking-wide">
            Volume (24h)
          </p>
          <p className="text-sm font-semibold text-text-secondary tabular-nums">
            {formatMarketCap(crypto.total_volume)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CryptoCard;