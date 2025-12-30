const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// ✅ Serve frontend correctly
app.use(express.static(path.join(__dirname, '../frontend')));

// ================= ROUTES =================

// Get all expenses
app.get('/expenses', (req, res) => {
  db.query('SELECT * FROM expenses', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database error');
    }
    res.json(results);
  });
});

// Add expense
app.post('/add', (req, res) => {
  const { title, amount, category, date } = req.body;

  const sql = 'INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)';
  db.query(sql, [title, amount, category, date], err => {
    if (err) {
      console.error(err);
      return res.status(500).send('Insert failed');
    }
    res.send('Expense added successfully');
  });
});

// Delete expense
app.delete('/delete/:id', (req, res) => {
  const id = req.params.id;

  db.query('DELETE FROM expenses WHERE id = ?', [id], err => {
    if (err) {
      console.error(err);
      return res.status(500).send('Delete failed');
    }
    res.send('Expense deleted successfully');
  });
});

// ================= SERVER =================

// ✅ Use port 4000 (safe)
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`MySQL Connected`);
  console.log(`Server running on http://localhost:${PORT}`);
});
