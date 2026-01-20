const db = require('../config/database');

class Area {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM areas WHERE activo = 1');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM areas WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const [result] = await db.query('INSERT INTO areas SET ?', data);
    return result.insertId;
  }

  static async update(id, data) {
    const [result] = await db.query('UPDATE areas SET ? WHERE id = ?', [data, id]);
    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await db.query('UPDATE areas SET activo = 0 WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Area;
