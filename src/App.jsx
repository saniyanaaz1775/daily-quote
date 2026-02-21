import { useState } from "react";
import "./App.css";

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" }
];

function App() {
  const [quote, setQuote] = useState(quotes[0]);

  const newQuote = () => {
    const random = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[random]);
  };

  return (
    <div className="app">
      <div className="quote-box">
        <div className="quote-mark">“</div>
        <p className="quote-text">{quote.text}</p>
        <p className="quote-author">— {quote.author}</p>
        <button onClick={newQuote}>New Quote</button>
      </div>
    </div>
  );
}

export default App;