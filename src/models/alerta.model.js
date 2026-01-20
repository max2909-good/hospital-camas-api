const db = require('../config/database');

class Alerta {
  static async findAll(filters = {}) {
    let query = `
      SELECT a.*, u.nombres as usuario_nombres, u.apellidos as usuario_apellidos
      FROM alertas a
      LEFT JOIN usuarios u ON a.usuario_id = u.id
      WHERE 1=1
    `;
    
    const params = [];
    
    if (filters.tipo) {
      query += ' AND a.tipo = ?';
      params.push(filters.tipo);
    }
    
    if (filters.estado) {
      query += ' AND a.estado = ?';
      params.push(filters.estado);
    }
    
    query += ' ORDER BY a.fecha_creacion DESC';
    
    const [rows] = await db.query(query, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM alertas WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const [result] = await db.query('INSERT INTO alertas SET ?', data);
    return result.insertId;
  }

  static async marcarComoLeida(id, usuarioId) {
    const [result] = await db.query(
      'UPDATE alertas SET estado = ?, usuario_id = ?, fecha_lectura = NOW() WHERE id = ?',
      ['leida', usuarioId, id]
    );
    return result.affectedRows;
  }

  static async getActivas() {
    const [rows] = await db.query(`
      SELECT * FROM alertas 
      WHERE estado = 'pendiente' 
      ORDER BY prioridad DESC, fecha_creacion DESC
    `);
    return rows;
  }
}

module.exports = Alerta;
