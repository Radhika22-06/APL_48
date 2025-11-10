import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [quotes, setQuotes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.quotable.io/quotes?limit=50')
      .then(res => res.json())
      .then(data => {
        setQuotes(data.results);
        setLoading(false);
      })
      .catch(() => {
        // Fallback quotes if API fails
        setQuotes([
          { _id: '1', content: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
          { _id: '2', content: 'Life is what happens to you while you\'re busy making other plans.', author: 'John Lennon' },
          { _id: '3', content: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
          { _id: '4', content: 'It is during our darkest moments that we must focus to see the light.', author: 'Aristotle' },
          { _id: '5', content: 'The way to get started is to quit talking and begin doing.', author: 'Walt Disney' }
        ]);
        setLoading(false);
      });
  }, []);

  const filteredQuotes = quotes.filter(quote =>
    quote.content.toLowerCase().includes(search.toLowerCase()) ||
    quote.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Inspirational Quotes</h1>
      <input
        type="text"
        placeholder="Search quotes or authors..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />
      {loading ? (
        <div className="loading">Loading quotes...</div>
      ) : (
        <div className="quotes">
          {filteredQuotes.map(quote => (
            <div key={quote._id} className="quote">
              <p>"{quote.content}"</p>
              <span>— {quote.author}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;