const db = require('../config/database');

class Transferencia {
  static async findAll() {
    const [rows] = await db.query(`
      SELECT t.*,
             p.nombres as paciente_nombres, p.apellidos as paciente_apellidos,
             co.numero as cama_origen_numero, so.nombre as servicio_origen_nombre,
             cd.numero as cama_destino_numero, sd.nombre as servicio_destino_nombre,
             u.nombres as solicitante_nombres, u.apellidos as solicitante_apellidos
      FROM transferencias t
      LEFT JOIN pacientes p ON t.paciente_id = p.id
      LEFT JOIN camas co ON t.cama_origen_id = co.id
      LEFT JOIN servicios so ON co.servicio_id = so.id
      LEFT JOIN camas cd ON t.cama_destino_id = cd.id
      LEFT JOIN servicios sd ON cd.servicio_id = sd.id
      LEFT JOIN usuarios u ON t.usuario_solicita_id = u.id
      ORDER BY t.fecha_solicitud DESC
    `);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query(`
      SELECT t.*,
             p.nombres as paciente_nombres, p.apellidos as paciente_apellidos,
             co.numero as cama_origen_numero, so.nombre as servicio_origen_nombre,
             cd.numero as cama_destino_numero, sd.nombre as servicio_destino_nombre
      FROM transferencias t
      LEFT JOIN pacientes p ON t.paciente_id = p.id
      LEFT JOIN camas co ON t.cama_origen_id = co.id
      LEFT JOIN servicios so ON co.servicio_id = so.id
      LEFT JOIN camas cd ON t.cama_destino_id = cd.id
      LEFT JOIN servicios sd ON cd.servicio_id = sd.id
      WHERE t.id = ?
    `, [id]);
    return rows[0];
  }

  static async create(data) {
    const [result] = await db.query('INSERT INTO transferencias SET ?', data);
    return result.insertId;
  }

  static async aprobar(id, usuarioId) {
    const connection = await db.getConnection();
    
    try {
      await connection.beginTransaction();
      
      // Obtener información de la transferencia
      const [transferencia] = await connection.query(
        'SELECT * FROM transferencias WHERE id = ?',
        [id]
      );
      
      if (!transferencia[0]) {
        throw new Error('Transferencia no encontrada');
      }
      
      const t = transferencia[0];
      
      // Actualizar hospitalización con nueva cama
      await connection.query(
        'UPDATE hospitalizaciones SET cama_id = ? WHERE paciente_id = ? AND estado = "activa"',
        [t.cama_destino_id, t.paciente_id]
      );
      
      // Liberar cama origen
      await connection.query(
        'UPDATE camas SET estado = ?, fecha_actualizacion = NOW() WHERE id = ?',
        ['disponible', t.cama_origen_id]
      );
      
      // Ocupar cama destino
      await connection.query(
        'UPDATE camas SET estado = ?, fecha_actualizacion = NOW() WHERE id = ?',
        ['ocupada', t.cama_destino_id]
      );
      
      // Actualizar transferencia
      await connection.query(
        'UPDATE transferencias SET estado = ?, usuario_aprueba_id = ?, fecha_aprobacion = NOW() WHERE id = ?',
        ['aprobada', usuarioId, id]
      );
      
      await connection.commit();
      return true;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async rechazar(id, usuarioId, motivo) {
    const [result] = await db.query(
      'UPDATE transferencias SET estado = ?, usuario_aprueba_id = ?, fecha_aprobacion = NOW(), motivo_rechazo = ? WHERE id = ?',
      ['rechazada', usuarioId, motivo, id]
    );
    return result.affectedRows;
  }
}

module.exports = Transferencia;
