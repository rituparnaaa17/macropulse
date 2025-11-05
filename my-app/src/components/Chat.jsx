import { useState } from 'react';

const Chat = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! Ask me about stocks or market trends.", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { text: input, sender: 'user' }];
    setMessages(newMessages);
    setInput('');

    // Mock bot response
    setTimeout(() => {
      setMessages([...newMessages, {
        text: "This is a demo response. In a real app, this would analyze your query.",
        sender: 'bot'
      }]);
    }, 1000);
  };

  return (
    <section className="bg-gray-800 border border-gray-700 rounded-xl p-4">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-blue-400">AI Chat — Stock Q&A</h2>
      </div>
      <div className="h-48 bg-gray-900 border border-gray-600 rounded-lg p-3 overflow-auto mb-3">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-2 ${msg.sender === 'user' ? 'text-right' : ''}`}>
            <div className={`inline-block p-2 rounded-lg max-w-xs ${
              msg.sender === 'user' ? 'bg-blue-600' : 'bg-gray-700'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className="flex-1 bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2"
          placeholder="Where to invest today? (war, oil, sanctions…)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 font-semibold transition"
          onClick={handleSend}
        >
          Send
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-2">Educational demo. Not investment advice.</p>
    </section>
  );
};

export default Chat;
