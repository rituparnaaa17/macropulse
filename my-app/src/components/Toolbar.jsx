import { useState } from 'react';

const Toolbar = () => {
  const [tickers, setTickers] = useState('AAPL, MSFT, RELIANCE.NS');
  const [region, setRegion] = useState('us');
  const [newsQuery, setNewsQuery] = useState('oil, sanctions, election');
  const [lookback, setLookback] = useState('3');

  const handleAnalyze = () => {
    // TODO: Implement analyze functionality
    console.log('Analyzing:', { tickers, region, newsQuery, lookback });
  };

  return (
    <section className="flex gap-4 items-center p-4 border-b border-gray-700 bg-gray-800 flex-wrap">
      <input
        className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 min-w-64"
        placeholder="AAPL, MSFT, RELIANCE.NS"
        value={tickers}
        onChange={(e) => setTickers(e.target.value)}
      />
      <select
        className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2"
        value={region}
        onChange={(e) => setRegion(e.target.value)}
      >
        <option value="us">United States</option>
        <option value="india">India</option>
        <option value="europe">Europe</option>
        <option value="global">Global</option>
      </select>
      <input
        className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2 flex-1 min-w-64"
        placeholder="oil, sanctions, election"
        value={newsQuery}
        onChange={(e) => setNewsQuery(e.target.value)}
      />
      <select
        className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2"
        value={lookback}
        onChange={(e) => setLookback(e.target.value)}
      >
        <option value="1">1d</option>
        <option value="3">3d</option>
        <option value="7">7d</option>
      </select>
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 font-semibold transition"
        onClick={handleAnalyze}
      >
        Analyze
      </button>
    </section>
  );
};

export default Toolbar;
