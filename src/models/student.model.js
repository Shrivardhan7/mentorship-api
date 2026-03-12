const pool = require('../config/db');

const StudentModel = {
  async create({ name, parentId }) {
    const { rows } = await pool.query(
      `INSERT INTO students (name, parent_id)
       VALUES ($1, $2)
       RETURNING id, name, parent_id, created_at`,
      [name, parentId]
    );
    return rows[0];
  },

  async findByParentId(parentId) {
    const { rows } = await pool.query(
      'SELECT id, name, parent_id, created_at FROM students WHERE parent_id = $1 ORDER BY created_at DESC',
      [parentId]
    );
    return rows;
  },

  async findById(id) {
    const { rows } = await pool.query(
      'SELECT * FROM students WHERE id = $1',
      [id]
    );
    return rows[0] || null;
  },
};

module.exports = StudentModel;
