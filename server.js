const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 18789;

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Route to serve the main dashboard
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Additional route to handle any API endpoints if needed
app.get('/api/status', (req, res) => {
  res.json({
    status: 'running',
    timestamp: new Date().toISOString(),
    service: 'OpenClaw Dashboard'
  });
});

app.listen(PORT, () => {
  console.log(`OpenClaw Dashboard server running on port ${PORT}`);
});