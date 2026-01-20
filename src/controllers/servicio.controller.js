const Servicio = require('../models/servicio.model');
const { successResponse, errorResponse } = require('../utils/response.util');

const getAll = async (req, res) => {
  try {
    const servicios = await Servicio.findAll();
    successResponse(res, servicios);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getById = async (req, res) => {
  try {
    const servicio = await Servicio.findById(req.params.id);
    
    if (!servicio) {
      return errorResponse(res, 'Servicio no encontrado', 404);
    }
    
    successResponse(res, servicio);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getByArea = async (req, res) => {
  try {
    const servicios = await Servicio.findByArea(req.params.areaId);
    successResponse(res, servicios);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const { nombre, area_id, descripcion } = req.body;
    
    const id = await Servicio.create({ nombre, area_id, descripcion });
    
    successResponse(res, { id }, 'Servicio creado exitosamente', 201);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const { nombre, area_id, descripcion } = req.body;
    
    const affected = await Servicio.update(req.params.id, { nombre, area_id, descripcion });
    
    if (affected === 0) {
      return errorResponse(res, 'Servicio no encontrado', 404);
    }
    
    successResponse(res, null, 'Servicio actualizado exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const remove = async (req, res) => {
  try {
    const affected = await Servicio.delete(req.params.id);
    
    if (affected === 0) {
      return errorResponse(res, 'Servicio no encontrado', 404);
    }
    
    successResponse(res, null, 'Servicio eliminado exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = { getAll, getById, getByArea, create, update, remove };
