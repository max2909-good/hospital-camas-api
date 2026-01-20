const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validator.middleware');
const { login, register, getProfile } = require('../controllers/auth.controller');
const { authMiddleware } = require('../middleware/auth.middleware');

// Login
router.post('/login', [
  body('username').notEmpty().withMessage('Username es requerido'),
  body('password').notEmpty().withMessage('Password es requerido'),
  validate
], login);

// Registro
router.post('/register', [
  body('username').notEmpty().withMessage('Username es requerido'),
  body('email').isEmail().withMessage('Email inválido'),
  body('password').isLength({ min: 6 }).withMessage('Password debe tener al menos 6 caracteres'),
  body('nombres').notEmpty().withMessage('Nombres son requeridos'),
  body('apellidos').notEmpty().withMessage('Apellidos son requeridos'),
  validate
], register);

// Perfil (requiere autenticación)
router.get('/profile', authMiddleware, getProfile);

module.exports = router;
