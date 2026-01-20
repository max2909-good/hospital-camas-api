const { body, param, query } = require('express-validator');

const validationRules = {
  // Validaciones comunes
  id: param('id').isInt().withMessage('ID debe ser un número entero'),
  
  // Validaciones de usuario
  username: body('username')
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Username debe tener entre 3 y 50 caracteres'),
  
  email: body('email')
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
  
  password: body('password')
    .isLength({ min: 6 })
    .withMessage('Password debe tener al menos 6 caracteres'),
  
  // Validaciones de paciente
  documento: body('numero_documento')
    .trim()
    .isLength({ min: 8, max: 20 })
    .withMessage('Número de documento inválido'),
  
  nombres: body('nombres')
    .trim()
    .notEmpty()
    .withMessage('Nombres son requeridos'),
  
  apellidos: body('apellidos')
    .trim()
    .notEmpty()
    .withMessage('Apellidos son requeridos'),
  
  // Validaciones de cama
  estadoCama: body('estado')
    .isIn(['disponible', 'ocupada', 'mantenimiento', 'reservada'])
    .withMessage('Estado de cama inválido'),
  
  tipoCama: body('tipo')
    .isIn(['general', 'uci', 'intermedia'])
    .withMessage('Tipo de cama inválido')
};

module.exports = validationRules;
