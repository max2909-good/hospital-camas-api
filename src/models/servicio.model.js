const db = require('../config/database');

class Servicio {
  static async findAll() {
    const [rows] = await db.query(`
      SELECT s.*, a.nombre as area_nombre 
      FROM servicios s
      LEFT JOIN areas a ON s.area_id = a.id
      WHERE s.activo = 1
    `);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query(`
      SELECT s.*, a.nombre as area_nombre 
      FROM servicios s
      LEFT JOIN areas a ON s.area_id = a.id
      WHERE s.id = ?
    `, [id]);
    return rows[0];
  }

  static async findByArea(areaId) {
    const [rows] = await db.query(
      'SELECT * FROM servicios WHERE area_id = ? AND activo = 1',
      [areaId]
    );
    return rows;
  }

  static async create(data) {
    const [result] = await db.query('INSERT INTO servicios SET ?', data);
    return result.insertId;
  }

  static async update(id, data) {
    const [result] = await db.query('UPDATE servicios SET ? WHERE id = ?', [data, id]);
    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await db.query('UPDATE servicios SET activo = 0 WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Servicio;
