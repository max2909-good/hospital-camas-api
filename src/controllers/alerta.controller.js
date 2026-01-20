const Alerta = require('../models/alerta.model');
const { successResponse, errorResponse } = require('../utils/response.util');

const getAll = async (req, res) => {
  try {
    const { tipo, estado } = req.query;
    const alertas = await Alerta.findAll({ tipo, estado });
    successResponse(res, alertas);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const getActivas = async (req, res) => {
  try {
    const alertas = await Alerta.getActivas();
    successResponse(res, alertas);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

const marcarLeida = async (req, res) => {
  try {
    await Alerta.marcarComoLeida(req.params.id, req.user.id);
    successResponse(res, null, 'Alerta marcada como leída');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

module.exports = { 
  getAll, 
  getActivas, 
  marcarLeida 
};
