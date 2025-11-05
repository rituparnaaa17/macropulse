import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MarketSnapshot = () => {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    // Mock data
    setStocks([
      { symbol: 'AAPL', price: 184.31, change: 1.42 },
      { symbol: 'TSLA', price: 257.84, change: -0.73 },
      { symbol: 'RELIANCE.NS', price: 2398.0, change: 0.51 },
    ]);
  }, []);

  return (
    <section className="bg-gray-800 border border-gray-700 rounded-xl p-4">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-blue-400">Market Snapshot</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {stocks.map((stock) => (
          <Link
            key={stock.symbol}
            to={`/stocks?symbol=${stock.symbol}`}
            className="bg-gray-700 border border-gray-600 rounded-lg p-3 hover:bg-gray-600 transition"
          >
            <div className="font-bold text-lg">{stock.symbol}</div>
            <div className="text-sm">${stock.price.toFixed(2)}</div>
            <div className={`text-sm ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {stock.change >= 0 ? '▲' : '▼'} {stock.change}%
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default MarketSnapshot;
