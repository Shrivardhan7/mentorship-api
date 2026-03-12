const pool = require('../config/db');

const LessonModel = {
  async create({ title, description, mentorId }) {
    const { rows } = await pool.query(
      `INSERT INTO lessons (title, description, mentor_id)
       VALUES ($1, $2, $3)
       RETURNING id, title, description, mentor_id, created_at`,
      [title, description, mentorId]
    );
    return rows[0];
  },

  async findById(id) {
    const { rows } = await pool.query(
      'SELECT * FROM lessons WHERE id = $1',
      [id]
    );
    return rows[0] || null;
  },

  async findAll() {
    const { rows } = await pool.query(
      `SELECT l.id, l.title, l.description, l.created_at,
              u.name AS mentor_name
       FROM lessons l
       JOIN users u ON u.id = l.mentor_id
       ORDER BY l.created_at DESC`
    );
    return rows;
  },
};

module.exports = LessonModel;
