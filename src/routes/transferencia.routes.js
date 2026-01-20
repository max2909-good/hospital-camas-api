const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validator.middleware');
const { authMiddleware, checkRole } = require('../middleware/auth.middleware');
const { 
  getAll, 
  getById, 
  create, 
  aprobar, 
  rechazar 
} = require('../controllers/transferencia.controller');

router.use(authMiddleware);

router.get('/', getAll);
router.get('/:id', getById);

router.post('/', [
  body('paciente_id').isInt().withMessage('Paciente ID debe ser un número'),
  body('cama_origen_id').isInt().withMessage('Cama origen ID debe ser un número'),
  body('cama_destino_id').isInt().withMessage('Cama destino ID debe ser un número'),
  body('motivo').notEmpty().withMessage('Motivo es requerido'),
  validate
], create);

router.post('/:id/aprobar', checkRole('admin', 'supervisor'), aprobar);

router.post('/:id/rechazar', [
  checkRole('admin', 'supervisor'),
  body('motivo').notEmpty().withMessage('Motivo de rechazo es requerido'),
  validate
], rechazar);

module.exports = router;
