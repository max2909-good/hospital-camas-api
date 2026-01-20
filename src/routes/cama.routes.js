const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validator.middleware');
const { authMiddleware, checkRole } = require('../middleware/auth.middleware');
const { 
  getAll, 
  getById, 
  create, 
  update, 
  updateEstado, 
  remove, 
  getEstadisticas 
} = require('../controllers/cama.controller');

router.use(authMiddleware);

router.get('/', getAll);
router.get('/estadisticas', getEstadisticas);
router.get('/:id', getById);

router.post('/', [
  checkRole('admin', 'supervisor'),
  body('numero').notEmpty().withMessage('Número de cama es requerido'),
  body('servicio_id').isInt().withMessage('Servicio ID debe ser un número'),
  body('tipo').isIn(['general', 'uci', 'intermedia']).withMessage('Tipo de cama inválido'),
  validate
], create);

router.put('/:id', [
  checkRole('admin', 'supervisor'),
  body('numero').notEmpty().withMessage('Número de cama es requerido'),
  body('servicio_id').isInt().withMessage('Servicio ID debe ser un número'),
  body('tipo').isIn(['general', 'uci', 'intermedia']).withMessage('Tipo de cama inválido'),
  validate
], update);

router.patch('/:id/estado', [
  body('estado').isIn(['disponible', 'ocupada', 'mantenimiento', 'reservada']).withMessage('Estado inválido'),
  validate
], updateEstado);

router.delete('/:id', checkRole('admin'), remove);

module.exports = router;
