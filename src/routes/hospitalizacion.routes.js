const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validator.middleware');
const { authMiddleware } = require('../middleware/auth.middleware');
const { 
  getAll, 
  getById, 
  create, 
  update, 
  finalizar 
} = require('../controllers/hospitalizacion.controller');

router.use(authMiddleware);

router.get('/', getAll);
router.get('/:id', getById);

router.post('/', [
  body('paciente_id').isInt().withMessage('Paciente ID debe ser un número'),
  body('cama_id').isInt().withMessage('Cama ID debe ser un número'),
  body('diagnostico').notEmpty().withMessage('Diagnóstico es requerido'),
  body('medico_responsable').notEmpty().withMessage('Médico responsable es requerido'),
  validate
], create);

router.put('/:id', [
  body('diagnostico').notEmpty().withMessage('Diagnóstico es requerido'),
  body('medico_responsable').notEmpty().withMessage('Médico responsable es requerido'),
  validate
], update);

router.post('/:id/finalizar', [
  body('motivo_alta').notEmpty().withMessage('Motivo de alta es requerido'),
  validate
], finalizar);

module.exports = router;
