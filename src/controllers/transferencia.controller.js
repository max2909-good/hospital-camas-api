const Transferencia = require('../models/transferencia.model');
const { successResponse, errorResponse } = require('../utils/response.util');

const getAll = async (req, res) => {
  try {
    const transferencias = await Transferencia.findAll();
    successResponse(res, transferencias);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getById = async (req, res) => {
  try {
    const transferencia = await Transferencia.findById(req.params.id);
    
    if (!transferencia) {
      return errorResponse(res, 'Transferencia no encontrada', 404);
    }
    
    successResponse(res, transferencia);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const create = async (req, res) => {
  try {
    const {
      paciente_id,
      cama_origen_id,
      cama_destino_id,
      motivo,
      prioridad
    } = req.body;
    
    const id = await Transferencia.create({
      paciente_id,
      cama_origen_id,
      cama_destino_id,
      motivo,
      prioridad: prioridad || 'normal',
      estado: 'pendiente',
      usuario_solicita_id: req.user.id
    });
    
    successResponse(res, { id }, 'Transferencia solicitada exitosamente', 201);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const aprobar = async (req, res) => {
  try {
    await Transferencia.aprobar(req.params.id, req.user.id);
    successResponse(res, null, 'Transferencia aprobada exitosamente');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const rechazar = async (req, res) => {
  try {
    const { motivo } = req.body;
    
    await Transferencia.rechazar(req.params.id, req.user.id, motivo);
    successResponse(res, null, 'Transferencia rechazada');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = { 
  getAll, 
  getById, 
  create, 
  aprobar, 
  rechazar 
};
