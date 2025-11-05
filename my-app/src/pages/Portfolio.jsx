import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const Portfolio = () => {
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    if (user) {
      // Mock portfolio data
      setPortfolio([
        { symbol: 'AAPL', shares: 10, avgPrice: 180.00, currentPrice: 184.31 },
        { symbol: 'TSLA', shares: 5, avgPrice: 250.00, currentPrice: 257.84 },
      ]);
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" />;
  }

  const totalValue = portfolio.reduce((sum, stock) => sum + stock.shares * stock.currentPrice, 0);
  const totalCost = portfolio.reduce((sum, stock) => sum + stock.shares * stock.avgPrice, 0);
  const totalGain = totalValue - totalCost;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-400">My Portfolio</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <h3 className="font-semibold mb-2">Total Value</h3>
          <p className="text-2xl font-bold">${totalValue.toFixed(2)}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <h3 className="font-semibold mb-2">Total Cost</h3>
          <p className="text-2xl font-bold">${totalCost.toFixed(2)}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <h3 className="font-semibold mb-2">Total Gain/Loss</h3>
          <p className={`text-2xl font-bold ${totalGain >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            ${totalGain.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-4">Holdings</h2>
        <div className="space-y-3">
          {portfolio.map((stock) => {
            const gain = (stock.currentPrice - stock.avgPrice) * stock.shares;
            return (
              <div key={stock.symbol} className="flex justify-between items-center bg-gray-700 border border-gray-600 rounded-lg p-3">
                <div>
                  <span className="font-bold">{stock.symbol}</span>
                  <span className="text-sm text-gray-400 ml-2">{stock.shares} shares</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">${(stock.shares * stock.currentPrice).toFixed(2)}</div>
                  <div className={`text-sm ${gain >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    ${gain.toFixed(2)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
