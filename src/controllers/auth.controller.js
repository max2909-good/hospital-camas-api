const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario.model');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/auth');
const { successResponse, errorResponse } = require('../utils/response.util');

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const usuario = await Usuario.findByUsername(username);
    
    if (!usuario) {
      return errorResponse(res, 'Credenciales inválidas', 401);
    }

    const isValidPassword = await Usuario.verifyPassword(password, usuario.password);
    
    if (!isValidPassword) {
      return errorResponse(res, 'Credenciales inválidas', 401);
    }

    const token = jwt.sign(
      { id: usuario.id, username: usuario.username, rol: usuario.rol },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    successResponse(res, {
      token,
      usuario: {
        id: usuario.id,
        username: usuario.username,
        email: usuario.email,
        nombres: usuario.nombres,
        apellidos: usuario.apellidos,
        rol: usuario.rol
      }
    }, 'Login exitoso');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const register = async (req, res) => {
  try {
    const { username, email, password, nombres, apellidos, rol } = req.body;

    const existeUsername = await Usuario.findByUsername(username);
    if (existeUsername) {
      return errorResponse(res, 'El username ya existe', 400);
    }

    const existeEmail = await Usuario.findByEmail(email);
    if (existeEmail) {
      return errorResponse(res, 'El email ya existe', 400);
    }

    const usuarioId = await Usuario.create({
      username,
      email,
      password,
      nombres,
      apellidos,
      rol: rol || 'usuario'
    });

    successResponse(res, { id: usuarioId }, 'Usuario registrado exitosamente', 201);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getProfile = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.user.id);
    
    if (!usuario) {
      return errorResponse(res, 'Usuario no encontrado', 404);
    }

    successResponse(res, usuario);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = { login, register, getProfile };
