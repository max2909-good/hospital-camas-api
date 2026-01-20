const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validator.middleware');
const { authMiddleware, checkRole } = require('../middleware/auth.middleware');
const { getAll, getById, create, update, remove } = require('../controllers/area.controller');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

router.get('/', getAll);
router.get('/:id', getById);

router.post('/', [
  checkRole('admin', 'supervisor'),
  body('nombre').notEmpty().withMessage('Nombre es requerido'),
  validate
], create);

router.put('/:id', [
  checkRole('admin', 'supervisor'),
  body('nombre').notEmpty().withMessage('Nombre es requerido'),
  validate
], update);

router.delete('/:id', checkRole('admin'), remove);

module.exports = router;
