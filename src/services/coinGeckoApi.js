import axios from 'axios';

// Base URL for CoinGecko API
const BASE_URL = 'https://api.coingecko.com/api/v3';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor - logs outgoing requests (useful for debugging)
api.interceptors.request.use(
  (config) => {
    console.log(`📡 API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - handles errors globally
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.url}`, response.status);
    return response;
  },
  (error) => {
    // Handle different error types
    if (error.code === 'ECONNABORTED') {
      console.error('⏱️ Request timeout - API took too long to respond');
      return Promise.reject(new Error('Request timeout. Please try again.'));
    }
    
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      console.error(`❌ API Error [${status}]:`, error.response.data);
      
      switch (status) {
        case 429:
          return Promise.reject(new Error('Rate limit exceeded. Please wait a moment.'));
        case 500:
        case 502:
        case 503:
          return Promise.reject(new Error('Server error. Please try again later.'));
        case 404:
          return Promise.reject(new Error('Data not found.'));
        default:
          return Promise.reject(new Error(`API Error: ${status}`));
      }
    } else if (error.request) {
      // Request made but no response
      console.error('🌐 Network Error - No response received');
      return Promise.reject(new Error('Network error. Check your connection.'));
    } else {
      // Something else happened
      console.error('❌ Error:', error.message);
      return Promise.reject(error);
    }
  }
);

/**
 * Fetch list of cryptocurrencies with market data
 * 
 * @param {string} currency - Currency for prices (default: 'usd')
 * @param {number} perPage - Number of results (1-250)
 * @param {number} page - Page number
 * @returns {Promise<Array>} Array of cryptocurrency objects
 * 
 * Example response object:
 * {
 *   id: "bitcoin",
 *   symbol: "btc",
 *   name: "Bitcoin",
 *   image: "https://...",
 *   current_price: 45234.21,
 *   market_cap: 880234567890,
 *   market_cap_rank: 1,
 *   total_volume: 28456789012,
 *   price_change_percentage_24h: 2.34,
 *   price_change_percentage_7d_in_currency: 5.67
 * }
 */
export const getCryptoList = async (currency = 'usd', perPage = 20, page = 1) => {
  try {
    const response = await api.get('/coins/markets', {
      params: {
        vs_currency: currency,           // Currency: usd, eur, etc.
        order: 'market_cap_desc',        // Sort by market cap (highest first)
        per_page: perPage,               // Number of results (max 250)
        page: page,                      // Page number
        sparkline: false,                // Don't include sparkline data
        price_change_percentage: '24h,7d', // Include 24h and 7d changes
        locale: 'en',                    // Language
      },
    });

    // Validate response data
    if (!response.data || !Array.isArray(response.data)) {
      throw new Error('Invalid response format from API');
    }

    return response.data;
  } catch (error) {
    // Error already handled by interceptor
    throw error;
  }
};

/**
 * Fetch global market statistics
 * 
 * @returns {Promise<Object>} Global market data
 * 
 * Example response:
 * {
 *   total_market_cap: { usd: 2100000000000 },
 *   total_volume: { usd: 80000000000 },
 *   market_cap_percentage: { btc: 42.5, eth: 18.3 },
 *   market_cap_change_percentage_24h_usd: 2.4
 * }
 */
export const getGlobalMarketData = async () => {
  try {
    const response = await api.get('/global');
    
    if (!response.data || !response.data.data) {
      throw new Error('Invalid global data format');
    }
    
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Search cryptocurrencies by query
 * 
 * @param {string} query - Search term
 * @returns {Promise<Array>} Array of search results
 */
export const searchCrypto = async (query) => {
  try {
    if (!query || query.trim().length === 0) {
      return [];
    }

    const response = await api.get('/search', {
      params: { query: query.trim() },
    });

    return response.data.coins || [];
  } catch (error) {
    console.error('Search failed:', error);
    return []; // Return empty array on search failure
  }
};

/**
 * Fetch detailed data for a single cryptocurrency
 * 
 * @param {string} coinId - Coin ID (e.g., 'bitcoin')
 * @returns {Promise<Object>} Detailed coin data
 */
export const getCoinDetails = async (coinId) => {
  try {
    const response = await api.get(`/coins/${coinId}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false,
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

// Export axios instance for custom requests
export default api;