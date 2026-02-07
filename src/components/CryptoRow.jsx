import React from 'react';
import { formatPrice, formatPercentage, formatMarketCap } from '../utils/formatters';

/**
 * CryptoRow Component - Single table row
 * 
 * @param {Object} crypto - Cryptocurrency data object
 */
const CryptoRow = ({ crypto }) => {
  const isPositive24h = crypto.price_change_percentage_24h >= 0;
  const isPositive7d = crypto.price_change_percentage_7d_in_currency >= 0;

  return (
    <tr className="hover:bg-dark-tertiary transition-colors duration-150 cursor-pointer group">
      {/* Rank */}
      <td className="py-4 px-6">
        <span className="text-text-tertiary font-medium text-sm">
          {crypto.market_cap_rank || '—'}
        </span>
      </td>

      {/* Name & Icon */}
      <td className="py-4 px-6">
        <div className="flex items-center space-x-3">
          {/* Coin Icon */}
          <img
            src={crypto.image}
            alt={`${crypto.name} logo`}
            className="w-8 h-8 rounded-full"
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/32?text=?';
            }}
          />
          
          {/* Name & Symbol */}
          <div className="flex flex-col">
            <span className="font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
              {crypto.name}
            </span>
            <span className="text-xs text-text-tertiary uppercase">
              {crypto.symbol}
            </span>
          </div>
        </div>
      </td>

      {/* Current Price */}
      <td className="py-4 px-6 text-right">
        <span className="font-semibold text-text-primary tabular-nums">
          {formatPrice(crypto.current_price)}
        </span>
      </td>

      {/* 24h Change */}
      <td className="py-4 px-6 text-right">
        <div className="flex items-center justify-end">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-md text-sm font-medium ${
              isPositive24h
                ? 'bg-accent-success/10 text-accent-success'
                : 'bg-accent-danger/10 text-accent-danger'
            }`}
          >
            {formatPercentage(crypto.price_change_percentage_24h)}
            <span className="ml-1 text-xs">
              {isPositive24h ? '↗' : '↘'}
            </span>
          </span>
        </div>
      </td>

      {/* 7d Change */}
      <td className="py-4 px-6 text-right">
        <div className="flex items-center justify-end">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-md text-sm font-medium ${
              isPositive7d
                ? 'bg-accent-success/10 text-accent-success'
                : 'bg-accent-danger/10 text-accent-danger'
            }`}
          >
            {formatPercentage(crypto.price_change_percentage_7d_in_currency || 0)}
          </span>
        </div>
      </td>

      {/* Market Cap */}
      <td className="py-4 px-6 text-right">
        <span className="text-text-secondary tabular-nums text-sm">
          {formatMarketCap(crypto.market_cap)}
        </span>
      </td>

      {/* 24h Volume */}
      <td className="py-4 px-6 text-right">
        <span className="text-text-secondary tabular-nums text-sm">
          {formatMarketCap(crypto.total_volume)}
        </span>
      </td>
    </tr>
  );
};

export default CryptoRow;