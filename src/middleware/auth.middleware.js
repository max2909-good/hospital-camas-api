const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/auth');
const { errorResponse } = require('../utils/response.util');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return errorResponse(res, 'Token no proporcionado', 401);
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return errorResponse(res, 'Token inválido o expirado', 401);
  }
};

const checkRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.rol)) {
      return errorResponse(res, 'No tienes permisos para esta acción', 403);
    }
    next();
  };
};

module.exports = { authMiddleware, checkRole };
