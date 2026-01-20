const Paciente = require('../models/paciente.model');
const { successResponse, errorResponse } = require('../utils/response.util');

const getAll = async (req, res) => {
  try {
    const pacientes = await Paciente.findAll();
    successResponse(res, pacientes);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getById = async (req, res) => {
  try {
    const paciente = await Paciente.findById(req.params.id);
    
    if (!paciente) {
      return errorResponse(res, 'Paciente no encontrado', 404);
    }
    
    successResponse(res, paciente);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getByDocumento = async (req, res) => {
  try {
    const { tipo, numero } = req.params;
    
    const paciente = await Paciente.findByDocumento(tipo, numero);
    
    if (!paciente) {
      return errorResponse(res, 'Paciente no encontrado', 404);
    }
    
    successResponse(res, paciente);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getHistorial = async (req, res) => {
  try {
    const historial = await Paciente.getHistorial(req.params.id);
    successResponse(res, historial);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const {
      tipo_documento,
      numero_documento,
      nombres,
      apellidos,
      fecha_nacimiento,
      genero,
      telefono,
      direccion,
      contacto_emergencia,
      telefono_emergencia
    } = req.body;
    
    // Verificar si ya existe
    const existe = await Paciente.findByDocumento(tipo_documento, numero_documento);
    if (existe) {
      return errorResponse(res, 'El paciente ya está registrado', 400);
    }
    
    const id = await Paciente.create({
      tipo_documento,
      numero_documento,
      nombres,
      apellidos,
      fecha_nacimiento,
      genero,
      telefono,
      direccion,
      contacto_emergencia,
      telefono_emergencia
    });
    
    successResponse(res, { id }, 'Paciente creado exitosamente', 201);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const {
      nombres,
      apellidos,
      fecha_nacimiento,
      genero,
      telefono,
      direccion,
      contacto_emergencia,
      telefono_emergencia
    } = req.body;
    
    const affected = await Paciente.update(req.params.id, {
      nombres,
      apellidos,
      fecha_nacimiento,
      genero,
      telefono,
      direccion,
      contacto_emergencia,
      telefono_emergencia
    });
    
    if (affected === 0) {
      return errorResponse(res, 'Paciente no encontrado', 404);
    }
    
    successResponse(res, null, 'Paciente actualizado exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const remove = async (req, res) => {
  try {
    const affected = await Paciente.delete(req.params.id);
    
    if (affected === 0) {
      return errorResponse(res, 'Paciente no encontrado', 404);
    }
    
    successResponse(res, null, 'Paciente eliminado exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = { 
  getAll, 
  getById, 
  getByDocumento, 
  getHistorial, 
  create, 
  update, 
  remove 
};
