# Crypto Tracker

A modern, real-time cryptocurrency tracking application built with React and Vite. Track live prices, market data, and search through hundreds of cryptocurrencies.

## Features

- 📊 **Real-time Crypto Data** - Live cryptocurrency prices and market information powered by CoinGecko API
- 🔍 **Advanced Search** - Quickly find cryptocurrencies by name or symbol
- 📈 **Market Statistics** - View overall market cap, 24h volume, and market dominance
- 💳 **Multiple View Options** - Switch between grid and table layouts
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Fast Performance** - Built with Vite for lightning-fast load times
- 🎨 **Tailwind CSS** - Modern, clean UI with utility-first styling

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **API**: CoinGecko API (free, no authentication required)
- **Linting**: ESLint

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── CryptoCard.jsx   # Card component for grid view
│   ├── CryptoGrid.jsx   # Grid layout component
│   ├── CryptoTable.jsx  # Table layout component
│   ├── Header.jsx       # App header
│   ├── SearchBar.jsx    # Search functionality
│   ├── Loader.jsx       # Loading spinner
│   └── ...
├── hooks/               # Custom React hooks
│   ├── useCryptoData.js # Fetch and manage crypto data
│   └── useSearch.js     # Handle search logic
├── services/
│   └── coinGeckoApi.js  # API integration
├── utils/               # Utility functions
│   ├── formatters.js    # Format prices and values
│   └── searchHelpers.js # Search utilities
├── App.jsx              # Main app component
└── main.jsx             # Entry point
```

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd crypto-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## API Reference

This app uses the **CoinGecko API** (free tier):
- Base URL: `https://api.coingecko.com/api/v3`
- No authentication required
- Rate limits: 10-50 calls/minute (free tier)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
