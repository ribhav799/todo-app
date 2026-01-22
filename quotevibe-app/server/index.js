const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Sample quotes database (in real app, this would be a database)
const quotes = [
  {
    id: 1,
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "motivation",
    rating: 0,
    saves: 0
  },
  {
    id: 2,
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs", 
    category: "innovation",
    rating: 0,
    saves: 0
  },
  {
    id: 3,
    text: "Life is what happens to you while you're busy making other plans.",
    author: "John Lennon",
    category: "life",
    rating: 0,
    saves: 0
  },
  {
    id: 4,
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    category: "dreams",
    rating: 0,
    saves: 0
  },
  {
    id: 5,
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    category: "success",
    rating: 0,
    saves: 0
  }
];

// Store user's saved quotes and ratings
let savedQuotes = [];

// API Routes

// Get a random quote
app.get('/api/quote/random', (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  res.json({
    success: true,
    quote: randomQuote
  });
});

// Get all saved quotes
app.get('/api/quotes/saved', (req, res) => {
  res.json({
    success: true,
    quotes: savedQuotes
  });
});

// Save a quote
app.post('/api/quotes/save', (req, res) => {
  const { quoteId } = req.body;
  const quote = quotes.find(q => q.id === quoteId);
  
  if (quote && !savedQuotes.find(q => q.id === quoteId)) {
    savedQuotes.push(quote);
    quote.saves += 1;
    res.json({
      success: true,
      message: 'Quote saved successfully!',
      savedQuotes: savedQuotes
    });
  } else {
    res.json({
      success: false,
      message: 'Quote already saved or not found'
    });
  }
});

// Rate a quote
app.post('/api/quotes/rate', (req, res) => {
  const { quoteId, rating } = req.body;
  const quote = quotes.find(q => q.id === quoteId);
  
  if (quote) {
    quote.rating = rating;
    res.json({
      success: true,
      message: 'Quote rated successfully!',
      quote: quote
    });
  } else {
    res.json({
      success: false,
      message: 'Quote not found'
    });
  }
});

// Get quotes by category
app.get('/api/quotes/category/:category', (req, res) => {
  const category = req.params.category;
  const categoryQuotes = quotes.filter(q => q.category === category);
  res.json({
    success: true,
    quotes: categoryQuotes
  });
});

app.listen(port, () => {
  console.log(`🚀 QuoteVibe server running on port ${port}`);
  console.log(`📡 API available at http://localhost:${port}/api`);
});
