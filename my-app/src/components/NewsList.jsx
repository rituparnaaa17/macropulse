import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const NewsList = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    // Mock data
    setNews([
      {
        title: "Oil Prices Surge Amid Middle East Tensions",
        source: "Reuters",
        url: "https://www.reuters.com/",
        time: "2 hours ago",
        impact: 'red', // red, yellow, green
      },
      {
        title: "Tech Stocks Lead Market Recovery",
        source: "Bloomberg",
        url: "https://www.bloomberg.com/",
        time: "4 hours ago",
        impact: 'green',
      },
      {
        title: "RBI Keeps Interest Rates Unchanged",
        source: "Economic Times",
        url: "https://economictimes.indiatimes.com/",
        time: "6 hours ago",
        impact: 'yellow',
      },
    ]);
  }, []);

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'green': return 'text-green-400';
      case 'yellow': return 'text-yellow-400';
      case 'red': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <section className="bg-gray-800 border border-gray-700 rounded-xl p-4 col-span-full">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-blue-400">Latest Headlines</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {news.map((article, index) => (
          <Link
            key={index}
            to={`/news?id=${index}`}
            className="bg-gray-700 border border-gray-600 rounded-lg p-3 hover:bg-gray-600 transition block"
          >
            <h3 className="font-bold mb-2">{article.title}</h3>
            <div className="flex justify-between items-center text-sm text-gray-400">
              <span>{article.source} • {article.time}</span>
              <span className={`font-semibold ${getImpactColor(article.impact)}`}>
                Impact: {article.impact.toUpperCase()}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default NewsList;
