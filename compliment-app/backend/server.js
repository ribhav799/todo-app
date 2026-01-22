// Get the 'express' toy we installed.
const express = require('express');
// Get the 'cors' toy we installed.
const cors = require('cors');

// Create our app's brain.
const app = express();
// This is the "address" our brain will live at.
const port = 5000;

// Use the cors toy to allow our frontend to talk to us.
app.use(cors());

// A list of compliments our brain can choose from.
const compliments = [
  "You're an awesome friend.",
  "You're a gift to those around you.",
  "You're a smart cookie.",
  "You have a great sense of humor.",
  "You are creative and clever."
];

// Create a special "phone number" for our frontend to call.
// When it calls '/api/compliment', we'll run this code.
app.get('/api/compliment', (req, res) => {
  // Pick a random compliment from our list.
  const randomIndex = Math.floor(Math.random() * compliments.length);
  const compliment = compliments[randomIndex];

  // Send the chosen compliment back to the frontend.
  res.json({ compliment: compliment });
});

// Turn on our brain and have it listen at its address.
app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
