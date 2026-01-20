const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validator.middleware');
const { authMiddleware } = require('../middleware/auth.middleware');
const { 
  getAll, 
  getById, 
  getByDocumento, 
  getHistorial, 
  create, 
  update, 
  remove 
} = require('../controllers/paciente.controller');

router.use(authMiddleware);

router.get('/', getAll);
router.get('/:id', getById);
router.get('/:id/historial', getHistorial);
router.get('/documento/:tipo/:numero', getByDocumento);

router.post('/', [
  body('tipo_documento').isIn(['DNI', 'CE', 'Pasaporte']).withMessage('Tipo de documento inválido'),
  body('numero_documento').notEmpty().withMessage('Número de documento es requerido'),
  body('nombres').notEmpty().withMessage('Nombres son requeridos'),
  body('apellidos').notEmpty().withMessage('Apellidos son requeridos'),
  body('fecha_nacimiento').isDate().withMessage('Fecha de nacimiento inválida'),
  body('genero').isIn(['M', 'F', 'Otro']).withMessage('Género inválido'),
  validate
], create);

router.put('/:id', [
  body('nombres').notEmpty().withMessage('Nombres son requeridos'),
  body('apellidos').notEmpty().withMessage('Apellidos son requeridos'),
  body('fecha_nacimiento').isDate().withMessage('Fecha de nacimiento inválida'),
  body('genero').isIn(['M', 'F', 'Otro']).withMessage('Género inválido'),
  validate
], update);

router.delete('/:id', remove);

module.exports = router;
