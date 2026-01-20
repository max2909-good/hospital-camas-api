const db = require('../config/database');

class Paciente {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM pacientes WHERE activo = 1');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM pacientes WHERE id = ?', [id]);
    return rows[0];
  }

  static async findByDocumento(tipo_documento, numero_documento) {
    const [rows] = await db.query(
      'SELECT * FROM pacientes WHERE tipo_documento = ? AND numero_documento = ?',
      [tipo_documento, numero_documento]
    );
    return rows[0];
  }

  static async create(data) {
    const [result] = await db.query('INSERT INTO pacientes SET ?', data);
    return result.insertId;
  }

  static async update(id, data) {
    const [result] = await db.query('UPDATE pacientes SET ? WHERE id = ?', [data, id]);
    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await db.query('UPDATE pacientes SET activo = 0 WHERE id = ?', [id]);
    return result.affectedRows;
  }

  static async getHistorial(id) {
    const [rows] = await db.query(`
      SELECT h.*, c.numero as cama_numero, s.nombre as servicio_nombre
      FROM hospitalizaciones h
      LEFT JOIN camas c ON h.cama_id = c.id
      LEFT JOIN servicios s ON c.servicio_id = s.id
      WHERE h.paciente_id = ?
      ORDER BY h.fecha_ingreso DESC
    `, [id]);
    return rows;
  }
}

module.exports = Paciente;
