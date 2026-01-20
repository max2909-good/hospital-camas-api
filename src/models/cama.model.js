const db = require('../config/database');

class Cama {
  static async findAll(filters = {}) {
    let query = `
      SELECT c.*, s.nombre as servicio_nombre, a.nombre as area_nombre,
             p.nombres as paciente_nombres, p.apellidos as paciente_apellidos
      FROM camas c
      LEFT JOIN servicios s ON c.servicio_id = s.id
      LEFT JOIN areas a ON s.area_id = a.id
      LEFT JOIN hospitalizaciones h ON c.id = h.cama_id AND h.estado = 'activa'
      LEFT JOIN pacientes p ON h.paciente_id = p.id
      WHERE c.activo = 1
    `;
    
    const params = [];
    
    if (filters.servicio_id) {
      query += ' AND c.servicio_id = ?';
      params.push(filters.servicio_id);
    }
    
    if (filters.estado) {
      query += ' AND c.estado = ?';
      params.push(filters.estado);
    }
    
    const [rows] = await db.query(query, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query(`
      SELECT c.*, s.nombre as servicio_nombre, a.nombre as area_nombre
      FROM camas c
      LEFT JOIN servicios s ON c.servicio_id = s.id
      LEFT JOIN areas a ON s.area_id = a.id
      WHERE c.id = ?
    `, [id]);
    return rows[0];
  }

  static async create(data) {
    const [result] = await db.query('INSERT INTO camas SET ?', data);
    return result.insertId;
  }

  static async update(id, data) {
    const [result] = await db.query('UPDATE camas SET ? WHERE id = ?', [data, id]);
    return result.affectedRows;
  }

  static async updateEstado(id, estado) {
    const [result] = await db.query(
      'UPDATE camas SET estado = ?, fecha_actualizacion = NOW() WHERE id = ?',
      [estado, id]
    );
    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await db.query('UPDATE camas SET activo = 0 WHERE id = ?', [id]);
    return result.affectedRows;
  }

  static async getEstadisticas() {
    const [rows] = await db.query(`
      SELECT 
        estado,
        COUNT(*) as cantidad
      FROM camas
      WHERE activo = 1
      GROUP BY estado
    `);
    return rows;
  }
}

module.exports = Cama;
