const db = require('../config/database');

class Auditoria {
  static async findAll(filters = {}) {
    let query = `
      SELECT a.*, u.username, u.nombres, u.apellidos
      FROM auditoria a
      LEFT JOIN usuarios u ON a.usuario_id = u.id
      WHERE 1=1
    `;
    
    const params = [];
    
    if (filters.usuario_id) {
      query += ' AND a.usuario_id = ?';
      params.push(filters.usuario_id);
    }
    
    if (filters.accion) {
      query += ' AND a.accion = ?';
      params.push(filters.accion);
    }
    
    if (filters.fecha_desde) {
      query += ' AND a.fecha >= ?';
      params.push(filters.fecha_desde);
    }
    
    if (filters.fecha_hasta) {
      query += ' AND a.fecha <= ?';
      params.push(filters.fecha_hasta);
    }
    
    query += ' ORDER BY a.fecha DESC LIMIT 1000';
    
    const [rows] = await db.query(query, params);
    return rows;
  }

  static async create(data) {
    const [result] = await db.query('INSERT INTO auditoria SET ?', data);
    return result.insertId;
  }
}

module.exports = Auditoria;
