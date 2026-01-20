const db = require('../config/database');

class Hospitalizacion {
  static async findAll(filters = {}) {
    let query = `
      SELECT h.*, 
             p.nombres as paciente_nombres, p.apellidos as paciente_apellidos,
             p.tipo_documento, p.numero_documento,
             c.numero as cama_numero, s.nombre as servicio_nombre
      FROM hospitalizaciones h
      LEFT JOIN pacientes p ON h.paciente_id = p.id
      LEFT JOIN camas c ON h.cama_id = c.id
      LEFT JOIN servicios s ON c.servicio_id = s.id
      WHERE 1=1
    `;
    
    const params = [];
    
    if (filters.estado) {
      query += ' AND h.estado = ?';
      params.push(filters.estado);
    }
    
    if (filters.servicio_id) {
      query += ' AND c.servicio_id = ?';
      params.push(filters.servicio_id);
    }
    
    query += ' ORDER BY h.fecha_ingreso DESC';
    
    const [rows] = await db.query(query, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query(`
      SELECT h.*, 
             p.nombres as paciente_nombres, p.apellidos as paciente_apellidos,
             p.tipo_documento, p.numero_documento,
             c.numero as cama_numero, s.nombre as servicio_nombre
      FROM hospitalizaciones h
      LEFT JOIN pacientes p ON h.paciente_id = p.id
      LEFT JOIN camas c ON h.cama_id = c.id
      LEFT JOIN servicios s ON c.servicio_id = s.id
      WHERE h.id = ?
    `, [id]);
    return rows[0];
  }

  static async create(data) {
    const connection = await db.getConnection();
    
    try {
      await connection.beginTransaction();
      
      // Crear hospitalización
      const [result] = await connection.query('INSERT INTO hospitalizaciones SET ?', data);
      const hospitalizacionId = result.insertId;
      
      // Actualizar estado de la cama
      await connection.query(
        'UPDATE camas SET estado = ?, fecha_actualizacion = NOW() WHERE id = ?',
        ['ocupada', data.cama_id]
      );
      
      await connection.commit();
      return hospitalizacionId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async update(id, data) {
    const [result] = await db.query('UPDATE hospitalizaciones SET ? WHERE id = ?', [data, id]);
    return result.affectedRows;
  }

  static async finalizarHospitalizacion(id, motivoAlta, observaciones) {
    const connection = await db.getConnection();
    
    try {
      await connection.beginTransaction();
      
      // Obtener información de la hospitalización
      const [hospitalizacion] = await connection.query(
        'SELECT cama_id FROM hospitalizaciones WHERE id = ?',
        [id]
      );
      
      if (!hospitalizacion[0]) {
        throw new Error('Hospitalización no encontrada');
      }
      
      // Actualizar hospitalización
      await connection.query(
        'UPDATE hospitalizaciones SET estado = ?, fecha_egreso = NOW(), motivo_alta = ?, observaciones_egreso = ? WHERE id = ?',
        ['finalizada', motivoAlta, observaciones, id]
      );
      
      // Liberar cama
      await connection.query(
        'UPDATE camas SET estado = ?, fecha_actualizacion = NOW() WHERE id = ?',
        ['disponible', hospitalizacion[0].cama_id]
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
}

module.exports = Hospitalizacion;
