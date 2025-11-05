import { useState, useEffect } from 'react';

const Signals = () => {
  const [signals, setSignals] = useState([]);

  useEffect(() => {
    // Mock data
    setSignals([
      { symbol: 'AAPL', change: 1.42 },
      { symbol: 'TSLA', change: -0.73 },
      { symbol: 'RELIANCE.NS', change: 0.51 },
    ]);
  }, []);

  const getSignal = (change) => {
    if (change > 1) return { signal: 'Bullish', icon: '📈', reason: 'Strong upward move' };
    if (change < -1) return { signal: 'Bearish', icon: '📉', reason: 'Sharp decline' };
    return { signal: 'Neutral', icon: '⚖️', reason: 'Sideways trend' };
  };

  return (
    <section className="bg-gray-800 border border-gray-700 rounded-xl p-4">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-blue-400">Signals</h2>
      </div>
      <div className="space-y-3">
        {signals.map((stock) => {
          const { signal, icon, reason } = getSignal(stock.change);
          return (
            <div key={stock.symbol} className="flex justify-between items-center bg-gray-700 border border-gray-600 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <span className="font-bold">{stock.symbol}</span>
                <span className="text-lg">{icon}</span>
                <span className="font-semibold">{signal}</span>
              </div>
              <span className="text-sm text-gray-400">{reason}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Signals;
