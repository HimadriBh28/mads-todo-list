import React from 'react';
import './MotivationalQuote.css';

function MotivationalQuote({ completionPercentage }) {
  const quotes = [
    { min: 0, max: 0, text: "Every masterpiece begins with a single stroke. Add your first task." },
    { min: 1, max: 24, text: "Small steps lead to great distances. Keep moving forward." },
    { min: 25, max: 49, text: "Consistency is the bridge between goals and achievement." },
    { min: 50, max: 74, text: "You're building momentum. Excellence is becoming a habit." },
    { min: 75, max: 99, text: "The summit is within sight. One final push." },
    { min: 100, max: 100, text: "Perfection is not attainable, but if we chase perfection we can catch excellence." }
  ];
  
  const currentQuote = quotes.find(q => completionPercentage >= q.min && completionPercentage <= q.max);
  const quote = currentQuote ? currentQuote.text : quotes[0].text;
  
  return (
    <div className="quote-container">
      <p className="motivational-quote">"{quote}"</p>
    </div>
  );
}

export default MotivationalQuote;
