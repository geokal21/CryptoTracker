import React from 'react';
import CryptoRow from './CryptoRow';

/**
 * CryptoTable Component - Desktop table view
 * 
 * @param {Array} cryptos - Array of cryptocurrency data
 */
const CryptoTable = ({ cryptos }) => {
  return (
    <div className="hidden lg:block overflow-x-auto bg-dark-secondary rounded-xl border border-dark-border">
      <table className="w-full">
        {/* Table Header */}
        <thead className="bg-dark-tertiary">
          <tr className="border-b border-dark-border">
            <th className="text-left py-4 px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider">
              Rank
            </th>
            <th className="text-left py-4 px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider">
              Name
            </th>
            <th className="text-right py-4 px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider">
              Price
            </th>
            <th className="text-right py-4 px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider">
              24h Change
            </th>
            <th className="text-right py-4 px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider">
              7d Change
            </th>
            <th className="text-right py-4 px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider">
              Market Cap
            </th>
            <th className="text-right py-4 px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider">
              Volume (24h)
            </th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-dark-border">
          {cryptos.map((crypto) => (
            <CryptoRow key={crypto.id} crypto={crypto} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CryptoTable;