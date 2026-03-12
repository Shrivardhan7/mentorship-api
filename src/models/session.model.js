const pool = require('../config/db');

const SessionModel = {
  async create({ lessonId, date, topic, summary }) {
    const { rows } = await pool.query(
      `INSERT INTO sessions (lesson_id, date, topic, summary)
       VALUES ($1, $2, $3, $4)
       RETURNING id, lesson_id, date, topic, summary, created_at`,
      [lessonId, date, topic, summary || null]
    );
    return rows[0];
  },

  async findByLessonId(lessonId) {
    const { rows } = await pool.query(
      `SELECT id, lesson_id, date, topic, summary, created_at
       FROM sessions
       WHERE lesson_id = $1
       ORDER BY date ASC`,
      [lessonId]
    );
    return rows;
  },
};

module.exports = SessionModel;
