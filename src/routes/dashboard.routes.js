const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth.middleware');
const {
  getEstadisticasGenerales,
  getOcupacionPorArea,
  getHistorialOcupacion
} = require('../controllers/dashboard.controller');

router.use(authMiddleware);

router.get('/estadisticas', getEstadisticasGenerales);
router.get('/ocupacion-area', getOcupacionPorArea);
router.get('/historial-ocupacion', getHistorialOcupacion);

module.exports = router;
