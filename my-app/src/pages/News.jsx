import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const News = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const [article, setArticle] = useState(null);

  useEffect(() => {
    // Mock detailed article
    if (id) {
      setArticle({
        title: "Oil Prices Surge Amid Middle East Tensions",
        source: "Reuters",
        time: "2 hours ago",
        content: "Oil prices have surged to new highs as tensions in the Middle East continue to escalate. Analysts predict further increases if the situation deteriorates.",
        impact: 'red',
        relatedStocks: ['XOM', 'CVX', 'BP'],
      });
    }
  }, [id]);

  if (!article) {
    return <div className="text-center py-8">Select a news article to view details.</div>;
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'green': return 'text-green-400';
      case 'yellow': return 'text-yellow-400';
      case 'red': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-2">{article.title}</h1>
        <div className="flex justify-between items-center text-sm text-gray-400 mb-4">
          <span>{article.source} • {article.time}</span>
          <span className={`font-semibold ${getImpactColor(article.impact)}`}>
            Market Impact: {article.impact.toUpperCase()}
          </span>
        </div>
        <p className="text-lg leading-relaxed mb-6">{article.content}</p>
        <div className="border-t border-gray-700 pt-4">
          <h3 className="font-semibold mb-2">Related Stocks:</h3>
          <div className="flex gap-2">
            {article.relatedStocks.map((stock) => (
              <span key={stock} className="bg-gray-700 px-3 py-1 rounded-full text-sm">
                {stock}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
