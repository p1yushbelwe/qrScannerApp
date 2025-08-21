// index.js
const express = require('express');
const mysql = require('mysql2');
const app = express();

// Port on which APIs will be ON
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// Create MySQL connection
const db = mysql.createConnection({
  host: 'localhost',     // replace with your host
  user: 'root',          // replace with your username
  password: '123456789',  // replace with your password
  database: 'main' // replace with your database name
});

// Connect to MySQL
db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('Connected to MySQL database!');
  }
});

// Route 1: /check
app.get('/check', (req, res) => {
  res.json({ status: 'Server is running!' });
});

// Route 2: /userId/:userId
app.get('/userId/:userId', (req, res) => {
  const userId = req.params.userId;
  const query = 'SELECT * FROM login WHERE userId = ?';
  db.query(query, [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(results[0]);
  });
});

// Route 3: /qrId/:qrId
app.get('/qrId/:qrId', (req, res) => {
  const qrId = req.params.qrId;
  const query = 'SELECT * FROM attendanceinfo WHERE uniqueMainQrId = ?';
  db.query(query, [qrId], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(results[0]);
  });
});

// Route 3: /users
app.get('/users', (req, res) => {
  const query = 'SELECT * FROM login';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});