const { pool } = require('../config/database');

class Note {
  static async findAll() {
    const [rows] = await pool.query(
      'SELECT * FROM notes ORDER BY tanggal_dibuat DESC'
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM notes WHERE id = ?', [id]);
    return rows[0] || null;
  }

  static async create({ judul, isi }) {
    const [result] = await pool.query(
      'INSERT INTO notes (judul, isi) VALUES (?, ?)',
      [judul, isi]
    );
    return this.findById(result.insertId);
  }

  static async update(id, { judul, isi }) {
    await pool.query(
      'UPDATE notes SET judul = ?, isi = ? WHERE id = ?',
      [judul, isi, id]
    );
    return this.findById(id);
  }

  static async delete(id) {
    const [result] = await pool.query('DELETE FROM notes WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Note;
