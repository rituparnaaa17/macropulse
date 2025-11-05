// Mock API functions for stock analysis

export const analyzeStocks = async (tickers, region, newsQuery, lookback) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const tickerArray = tickers.split(',').map(t => t.trim().toUpperCase());

  // Generate mock analysis data
  const analysis = tickerArray.map(symbol => {
    const basePrice = 100 + Math.random() * 200;
    const change = (Math.random() - 0.5) * 10; // -5% to +5%
    const volume = Math.floor(Math.random() * 100000000) + 10000000; // 10M to 110M

    // Generate historical data points
    const historicalData = [];
    for (let i = parseInt(lookback); i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      historicalData.push({
        date: date.toISOString().split('T')[0],
        price: basePrice + (Math.random() - 0.5) * 20,
        volume: Math.floor(Math.random() * 50000000) + 10000000,
      });
    }

    // Generate signals based on change
    let signal, icon, reason;
    if (change > 2) {
      signal = 'Bullish';
      icon = '📈';
      reason = 'Strong upward momentum';
    } else if (change < -2) {
      signal = 'Bearish';
      icon = '📉';
      reason = 'Significant price decline';
    } else {
      signal = 'Neutral';
      icon = '⚖️';
      reason = 'Consolidation phase';
    }

    return {
      symbol,
      currentPrice: basePrice + change,
      change: parseFloat(change.toFixed(2)),
      volume,
      historicalData,
      signal: { signal, icon, reason },
    };
  });

  // Generate mock news based on query
  const mockNews = [];
  const newsKeywords = newsQuery.split(',').map(k => k.trim());
  const impacts = ['green', 'yellow', 'red'];

  for (let i = 0; i < 5; i++) {
    const keyword = newsKeywords[Math.floor(Math.random() * newsKeywords.length)];
    const impact = impacts[Math.floor(Math.random() * impacts.length)];
    mockNews.push({
      title: `${keyword.charAt(0).toUpperCase() + keyword.slice(1)} Market Impact: ${impact === 'green' ? 'Positive' : impact === 'yellow' ? 'Neutral' : 'Negative'} Developments`,
      source: ['Reuters', 'Bloomberg', 'CNBC', 'WSJ'][Math.floor(Math.random() * 4)],
      url: '#',
      time: `${Math.floor(Math.random() * 24)} hours ago`,
      impact,
      content: `Detailed analysis of how ${keyword} developments are affecting market sentiment and stock performance across ${region} markets.`,
    });
  }

  return {
    stocks: analysis,
    news: mockNews,
    region,
    timestamp: new Date().toISOString(),
  };
};

export const getStockDetails = async (symbol) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const basePrice = 100 + Math.random() * 200;
  const change = (Math.random() - 0.5) * 10;

  // Generate 30 days of historical data
  const historicalData = [];
  for (let i = 30; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    historicalData.push({
      date: date.toISOString().split('T')[0],
      price: basePrice + (Math.random() - 0.5) * 30,
      volume: Math.floor(Math.random() * 50000000) + 10000000,
    });
  }

  return {
    symbol,
    currentPrice: basePrice + change,
    change: parseFloat(change.toFixed(2)),
    volume: Math.floor(Math.random() * 100000000) + 10000000,
    historicalData,
    marketCap: Math.floor(Math.random() * 2000000000000) + 100000000000,
    peRatio: Math.random() * 50 + 10,
    dividendYield: Math.random() * 5,
  };
};
