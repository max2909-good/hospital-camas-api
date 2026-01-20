const Area = require('../models/area.model');
const { successResponse, errorResponse } = require('../utils/response.util');

const getAll = async (req, res) => {
  try {
    const areas = await Area.findAll();
    successResponse(res, areas);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getById = async (req, res) => {
  try {
    const area = await Area.findById(req.params.id);
    
    if (!area) {
      return errorResponse(res, 'Área no encontrada', 404);
    }
    
    successResponse(res, area);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    
    const id = await Area.create({ nombre, descripcion });
    
    successResponse(res, { id }, 'Área creada exitosamente', 201);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    
    const affected = await Area.update(req.params.id, { nombre, descripcion });
    
    if (affected === 0) {
      return errorResponse(res, 'Área no encontrada', 404);
    }
    
    successResponse(res, null, 'Área actualizada exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const remove = async (req, res) => {
  try {
    const affected = await Area.delete(req.params.id);
    
    if (affected === 0) {
      return errorResponse(res, 'Área no encontrada', 404);
    }
    
    successResponse(res, null, 'Área eliminada exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = { getAll, getById, create, update, remove };
