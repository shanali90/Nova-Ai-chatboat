// server.js
// Quick server to host the HTML files

const express = require('express');
const app = express();
const PORT = 3000;

// Serve static files from the current folder (HTML, CSS, JS)
app.use(express.static('./'));

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Open this link in your browser: http://localhost:3000`);
});