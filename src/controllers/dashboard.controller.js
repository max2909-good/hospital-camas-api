const db = require('../config/database');
const { successResponse, errorResponse } = require('../utils/response.util');

const getEstadisticasGenerales = async (req, res) => {
  try {
    // Estadísticas de camas
    const [camas] = await db.query(`
      SELECT estado, COUNT(*) as cantidad 
      FROM camas 
      WHERE activo = 1 
      GROUP BY estado
    `);
    
    // Hospitalizaciones activas
    const [hospitalizaciones] = await db.query(`
      SELECT COUNT(*) as total 
      FROM hospitalizaciones 
      WHERE estado = 'activa'
    `);
    
    // Transferencias pendientes
    const [transferencias] = await db.query(`
      SELECT COUNT(*) as total 
      FROM transferencias 
      WHERE estado = 'pendiente'
    `);
    
    // Alertas activas
    const [alertas] = await db.query(`
      SELECT COUNT(*) as total 
      FROM alertas 
      WHERE estado = 'pendiente'
    `);
    
    // Ocupación por servicio
    const [ocupacionServicios] = await db.query(`
      SELECT 
        s.nombre as servicio,
        COUNT(c.id) as total_camas,
        SUM(CASE WHEN c.estado = 'ocupada' THEN 1 ELSE 0 END) as ocupadas,
        SUM(CASE WHEN c.estado = 'disponible' THEN 1 ELSE 0 END) as disponibles
      FROM servicios s
      LEFT JOIN camas c ON s.id = c.servicio_id AND c.activo = 1
      WHERE s.activo = 1
      GROUP BY s.id, s.nombre
    `);
    
    const data = {
      camas: {
        total: camas.reduce((acc, c) => acc + c.cantidad, 0),
        porEstado: camas
      },
      hospitalizaciones_activas: hospitalizaciones[0].total,
      transferencias_pendientes: transferencias[0].total,
      alertas_activas: alertas[0].total,
      ocupacion_por_servicio: ocupacionServicios
    };
    
    successResponse(res, data);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getOcupacionPorArea = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        a.nombre as area,
        COUNT(c.id) as total_camas,
        SUM(CASE WHEN c.estado = 'ocupada' THEN 1 ELSE 0 END) as ocupadas,
        SUM(CASE WHEN c.estado = 'disponible' THEN 1 ELSE 0 END) as disponibles,
        ROUND((SUM(CASE WHEN c.estado = 'ocupada' THEN 1 ELSE 0 END) / COUNT(c.id)) * 100, 2) as porcentaje_ocupacion
      FROM areas a
      LEFT JOIN servicios s ON a.id = s.area_id AND s.activo = 1
      LEFT JOIN camas c ON s.id = c.servicio_id AND c.activo = 1
      WHERE a.activo = 1
      GROUP BY a.id, a.nombre
    `);
    
    successResponse(res, rows);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getHistorialOcupacion = async (req, res) => {
  try {
    const { dias = 7 } = req.query;
    
    const [rows] = await db.query(`
      SELECT 
        DATE(fecha_registro) as fecha,
        COUNT(*) as hospitalizaciones
      FROM hospitalizaciones
      WHERE fecha_registro >= DATE_SUB(NOW(), INTERVAL ? DAY)
      GROUP BY DATE(fecha_registro)
      ORDER BY fecha
    `, [dias]);
    
    successResponse(res, rows);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = {
  getEstadisticasGenerales,
  getOcupacionPorArea,
  getHistorialOcupacion
};
