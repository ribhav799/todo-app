const express = require('express');
const app = express();
const port = 3001;

// This is a route - when someone visits /api/hello, send back a message
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
