import express from 'express';
import cors from 'cors';
import pool from './database.js';

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get all bookings
app.get('/bookings', async (req, res) => {
  const result = await pool.query(
    'SELECT * FROM bookings ORDER BY id DESC'
  );
  res.json(result.rows);
});

// Create a booking
app.post('/bookings', async (req, res) => {
  const { name, service, date } = req.body;

  if (!name || !service || !date) {
    return res.status(400).json({
      error: 'All fields are required'
    });
  }

  const result = await pool.query(
    'INSERT INTO bookings (name, service, date) VALUES ($1, $2, $3) RETURNING *',
    [name, service, date]
  );

  res.status(201).json(result.rows[0]);
});

// Cancel a booking
app.delete('/bookings/:id', async (req, res) => {
  const result = await pool.query(
    'DELETE FROM bookings WHERE id = $1',
    [req.params.id]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({
      error: 'Booking not found'
    });
  }

  res.json({ message: 'Booking cancelled' });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});