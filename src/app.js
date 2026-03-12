require('dotenv').config();

const express = require('express');
const app = express();

// ── Body parsers ───────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health check ───────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

// ── Routes ─────────────────────────────────────────────────────────────────────
app.use('/auth',     require('./routes/auth.routes'));
app.use('/students', require('./routes/student.routes'));
app.use('/lessons',  require('./routes/lesson.routes'));
app.use('/lessons',  require('./routes/session.routes'));  // GET /lessons/:id/sessions
app.use('/bookings', require('./routes/booking.routes'));
app.use('/sessions', require('./routes/session.routes'));  // POST /sessions
app.use('/llm',      require('./routes/llm.routes'));

// ── 404 handler ────────────────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ error: 'Route not found.' }));

// ── Global error handler ───────────────────────────────────────────────────────
app.use(require('./middleware/error.middleware'));

module.exports = app;
