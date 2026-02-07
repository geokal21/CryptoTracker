import React from 'react';
import CryptoCard from './CryptoCard';

/**
 * CryptoGrid Component - Mobile/Tablet card grid view
 * 
 * @param {Array} cryptos - Array of cryptocurrency data
 */
const CryptoGrid = ({ cryptos }) => {
  return (
    <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
      {cryptos.map((crypto) => (
        <CryptoCard key={crypto.id} crypto={crypto} />
      ))}
    </div>
  );
};

export default CryptoGrid;