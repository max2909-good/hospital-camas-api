const Hospitalizacion = require('../models/hospitalizacion.model');
const { successResponse, errorResponse } = require('../utils/response.util');

const getAll = async (req, res) => {
  try {
    const { estado, servicio_id } = req.query;
    const hospitalizaciones = await Hospitalizacion.findAll({ estado, servicio_id });
    successResponse(res, hospitalizaciones);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getById = async (req, res) => {
  try {
    const hospitalizacion = await Hospitalizacion.findById(req.params.id);
    
    if (!hospitalizacion) {
      return errorResponse(res, 'Hospitalización no encontrada', 404);
    }
    
    successResponse(res, hospitalizacion);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const {
      paciente_id,
      cama_id,
      diagnostico,
      medico_responsable,
      observaciones
    } = req.body;
    
    const id = await Hospitalizacion.create({
      paciente_id,
      cama_id,
      diagnostico,
      medico_responsable,
      observaciones,
      estado: 'activa',
      usuario_registro_id: req.user.id
    });
    
    successResponse(res, { id }, 'Hospitalización registrada exitosamente', 201);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const update = async (req, res) => {
  try {
    const {
      diagnostico,
      medico_responsable,
      observaciones
    } = req.body;
    
    const affected = await Hospitalizacion.update(req.params.id, {
      diagnostico,
      medico_responsable,
      observaciones
    });
    
    if (affected === 0) {
      return errorResponse(res, 'Hospitalización no encontrada', 404);
    }
    
    successResponse(res, null, 'Hospitalización actualizada exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const finalizar = async (req, res) => {
  try {
    const { motivo_alta, observaciones } = req.body;
    
    await Hospitalizacion.finalizarHospitalizacion(
      req.params.id,
      motivo_alta,
      observaciones
    );
    
    successResponse(res, null, 'Hospitalización finalizada exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = { 
  getAll, 
  getById, 
  create, 
  update, 
  finalizar 
};
