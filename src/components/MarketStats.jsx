import React from 'react';
import { formatMarketCap, formatPercentage } from '../utils/formatters';

const StatCard = ({ label, value, change, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-dark-secondary border border-dark-border rounded-xl p-6">
        <div className="h-4 w-32 bg-dark-tertiary rounded shimmer mb-3"></div>
        <div className="h-8 w-24 bg-dark-tertiary rounded shimmer mb-2"></div>
        <div className="h-4 w-16 bg-dark-tertiary rounded shimmer"></div>
      </div>
    );
  }

  const isPositive = change >= 0;

  return (
    <div className="bg-dark-secondary border border-dark-border rounded-xl p-6 hover:border-accent-primary transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg hover:shadow-accent-primary/20">
      <p className="text-xs text-text-secondary mb-2 font-medium uppercase tracking-wider">
        {label}
      </p>
      <p className="text-2xl font-bold text-text-primary mb-2 tabular-nums">
        {value}
      </p>
      <div className="flex items-center space-x-1">
        <span
          className={`text-sm font-medium ${
            isPositive ? 'text-accent-success' : 'text-accent-danger'
          }`}
        >
          {formatPercentage(change)}
        </span>
        <span className="text-xs text-text-tertiary">(24h)</span>
      </div>
    </div>
  );
};

const MarketStats = ({ globalData, isLoading }) => {
  const stats = globalData
    ? [
        {
          label: 'Total Market Cap',
          value: formatMarketCap(globalData.total_market_cap?.usd || 0),
          change: globalData.market_cap_change_percentage_24h_usd || 0,
        },
        {
          label: '24h Trading Volume',
          value: formatMarketCap(globalData.total_volume?.usd || 0),
          change: 0, // Not provided by API
        },
        {
          label: 'BTC Dominance',
          value: `${globalData.market_cap_percentage?.btc?.toFixed(1) || 0}%`,
          change: 0, // Not provided by API
        },
      ]
    : [];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      {isLoading
        ? Array(3)
            .fill(0)
            .map((_, idx) => <StatCard key={idx} isLoading={true} />)
        : stats.map((stat, idx) => (
            <StatCard
              key={idx}
              label={stat.label}
              value={stat.value}
              change={stat.change}
              isLoading={false}
            />
          ))}
    </div>
  );
};

export default MarketStats;