const pool = require('../config/db');

const BookingModel = {
  async create({ studentId, lessonId }) {
    const { rows } = await pool.query(
      `INSERT INTO bookings (student_id, lesson_id)
       VALUES ($1, $2)
       RETURNING id, student_id, lesson_id, created_at`,
      [studentId, lessonId]
    );
    return rows[0];
  },

  async findDuplicate({ studentId, lessonId }) {
    const { rows } = await pool.query(
      'SELECT id FROM bookings WHERE student_id = $1 AND lesson_id = $2',
      [studentId, lessonId]
    );
    return rows[0] || null;
  },
};

module.exports = BookingModel;
