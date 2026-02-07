import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import MarketStats from './components/MarketStats';
import SearchBar from './components/SearchBar';
import CryptoList from './components/CryptoList';
import { useCryptoData } from './hooks/useCryptoData';

function App() {
  const { cryptos, globalData, loading, error, refetch } = useCryptoData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter cryptos based on search term
  const filteredCryptos = useMemo(() => {
    if (!searchTerm) return cryptos;

    const lowerSearch = searchTerm.toLowerCase();
    return cryptos.filter(
      (crypto) =>
        crypto.name.toLowerCase().includes(lowerSearch) ||
        crypto.symbol.toLowerCase().includes(lowerSearch)
    );
  }, [cryptos, searchTerm]);

  // Handle manual refresh
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  // Handle search
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-dark-primary">
      {/* Header */}
      <Header onRefresh={handleRefresh} isRefreshing={isRefreshing} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Market Stats */}
        <MarketStats globalData={globalData} isLoading={loading} />

        {/* Search Bar */}
        {!loading && !error && (
          <SearchBar onSearch={handleSearch} />
        )}

        {/* Crypto List - handles all states internally */}
        <CryptoList 
          cryptos={filteredCryptos}
          loading={loading}
          error={error}
          onRetry={refetch}
          searchTerm={searchTerm}
          onClearSearch={handleClearSearch}
        />
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-12 border-t border-dark-border">
        <div className="text-center">
          <p className="text-sm text-text-tertiary">
            Data provided by{' '}
            <a
              href="https://www.coingecko.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-primary hover:underline"
            >
              CoinGecko
            </a>
          </p>
          <p className="text-xs text-text-tertiary mt-2">
            Prices update every 60 seconds
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;