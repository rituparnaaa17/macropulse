import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Stocks = () => {
  const [searchParams] = useSearchParams();
  const symbol = searchParams.get('symbol') || 'AAPL';
  const [data, setData] = useState([]);

  useEffect(() => {
    // Mock historical data
    const mockData = [];
    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      mockData.push({
        date: date.toISOString().split('T')[0],
        price: 180 + Math.random() * 20,
      });
    }
    setData(mockData);
  }, [symbol]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-400">Stock Analytics: {symbol}</h1>
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-4">Price History</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: '1px solid #374151',
                borderRadius: '8px',
              }}
            />
            <Line type="monotone" dataKey="price" stroke="#3B82F6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <h3 className="font-semibold mb-2">Current Price</h3>
          <p className="text-2xl font-bold">$184.31</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <h3 className="font-semibold mb-2">Change</h3>
          <p className="text-2xl font-bold text-green-400">+1.42%</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4">
          <h3 className="font-semibold mb-2">Volume</h3>
          <p className="text-2xl font-bold">45.2M</p>
        </div>
      </div>
    </div>
  );
};

export default Stocks;
