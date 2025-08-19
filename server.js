const express = require('express');
const cors = require('cors');
const path = require('path');

// API Routers
const studentsRouter = require('./api/students');
const companiesRouter = require('./api/companies');
const internshipsRouter = require('./api/internships');
const applicationsRouter = require('./api/applications');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json()); // for parsing application/json
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/students', studentsRouter);
app.use('/api/companies', companiesRouter);
app.use('/api/internships', internshipsRouter);
app.use('/api/applications', applicationsRouter);

// Simple route for the root to redirect or serve a landing page info
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Centralized Error Handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'An internal server error occurred.' });
});

// 404 Handler for API routes
app.use('/api/*', (req, res) => {
    res.status(404).json({ message: 'API endpoint not found.' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
