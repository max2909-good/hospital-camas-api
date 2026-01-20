const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validator.middleware');
const { authMiddleware, checkRole } = require('../middleware/auth.middleware');
const { getAll, getById, getByArea, create, update, remove } = require('../controllers/servicio.controller');

router.use(authMiddleware);

router.get('/', getAll);
router.get('/:id', getById);
router.get('/area/:areaId', getByArea);

router.post('/', [
  checkRole('admin', 'supervisor'),
  body('nombre').notEmpty().withMessage('Nombre es requerido'),
  body('area_id').isInt().withMessage('Área ID debe ser un número'),
  validate
], create);

router.put('/:id', [
  checkRole('admin', 'supervisor'),
  body('nombre').notEmpty().withMessage('Nombre es requerido'),
  body('area_id').isInt().withMessage('Área ID debe ser un número'),
  validate
], update);

router.delete('/:id', checkRole('admin'), remove);

module.exports = router;
