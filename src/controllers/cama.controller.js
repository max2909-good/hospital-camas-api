const Cama = require('../models/cama.model');
const { successResponse, errorResponse } = require('../utils/response.util');

const getAll = async (req, res) => {
  try {
    const { servicio_id, estado } = req.query;
    const camas = await Cama.findAll({ servicio_id, estado });
    successResponse(res, camas);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getById = async (req, res) => {
  try {
    const cama = await Cama.findById(req.params.id);
    
    if (!cama) {
      return errorResponse(res, 'Cama no encontrada', 404);
    }
    
    successResponse(res, cama);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const { numero, servicio_id, tipo, caracteristicas } = req.body;
    
    const id = await Cama.create({ 
      numero, 
      servicio_id, 
      tipo, 
      caracteristicas,
      estado: 'disponible'
    });
    
    successResponse(res, { id }, 'Cama creada exitosamente', 201);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const { numero, servicio_id, tipo, caracteristicas } = req.body;
    
    const affected = await Cama.update(req.params.id, { 
      numero, 
      servicio_id, 
      tipo, 
      caracteristicas 
    });
    
    if (affected === 0) {
      return errorResponse(res, 'Cama no encontrada', 404);
    }
    
    successResponse(res, null, 'Cama actualizada exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const updateEstado = async (req, res) => {
  try {
    const { estado } = req.body;
    
    const affected = await Cama.updateEstado(req.params.id, estado);
    
    if (affected === 0) {
      return errorResponse(res, 'Cama no encontrada', 404);
    }
    
    successResponse(res, null, 'Estado de cama actualizado exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const remove = async (req, res) => {
  try {
    const affected = await Cama.delete(req.params.id);
    
    if (affected === 0) {
      return errorResponse(res, 'Cama no encontrada', 404);
    }
    
    successResponse(res, null, 'Cama eliminada exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getEstadisticas = async (req, res) => {
  try {
    const estadisticas = await Cama.getEstadisticas();
    
    const resumen = {
      total: 0,
      disponibles: 0,
      ocupadas: 0,
      mantenimiento: 0,
      reservadas: 0
    };
    
    estadisticas.forEach(item => {
      resumen.total += item.cantidad;
      resumen[item.estado] = item.cantidad;
    });
    
    successResponse(res, resumen);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = { 
  getAll, 
  getById, 
  create, 
  update, 
  updateEstado, 
  remove, 
  getEstadisticas 
};
