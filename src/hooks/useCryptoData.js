import { useState, useEffect, useCallback } from 'react';
import { getCryptoList, getGlobalMarketData } from '../services/coinGeckoApi';

/**
 * Custom hook for fetching and managing cryptocurrency data
 * @returns {Object} Crypto data, loading state, error, and refetch function
 */
export const useCryptoData = () => {
  const [cryptos, setCryptos] = useState([]);
  const [globalData, setGlobalData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch both crypto list and global data in parallel
      const [cryptoData, globalMarketData] = await Promise.all([
        getCryptoList('usd', 100),
        getGlobalMarketData(),
      ]);

      setCryptos(cryptoData);
      setGlobalData(globalMarketData);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial fetch
    fetchData();

    // Auto-refresh every 60 seconds
    const interval = setInterval(() => {
      fetchData();
    }, 60000);

    return () => clearInterval(interval);
  }, [fetchData]);

  return {
    cryptos,
    globalData,
    loading,
    error,
    refetch: fetchData,
  };
};