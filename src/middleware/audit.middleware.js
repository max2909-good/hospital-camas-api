const db = require('../config/database');
const { logger } = require('../utils/logger.util');

const auditMiddleware = (accion) => {
  return async (req, res, next) => {
    const originalJson = res.json.bind(res);
    
    res.json = function (data) {
      // Registrar auditoría si la operación fue exitosa
      if (data.success && req.user) {
        const auditData = {
          usuario_id: req.user.id,
          accion,
          entidad: req.baseUrl.split('/').pop(),
          entidad_id: data.data?.id || null,
          ip: req.ip,
          user_agent: req.get('user-agent')
        };
        
        db.query(
          'INSERT INTO auditoria SET ?',
          auditData
        ).catch(err => logger.error('Error en auditoría:', err));
      }
      
      return originalJson(data);
    };
    
    next();
  };
};

module.exports = { auditMiddleware };
