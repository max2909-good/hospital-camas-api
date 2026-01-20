const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const areaRoutes = require('./area.routes');
const servicioRoutes = require('./servicio.routes');
const camaRoutes = require('./cama.routes');
const pacienteRoutes = require('./paciente.routes');
const hospitalizacionRoutes = require('./hospitalizacion.routes');
const transferenciaRoutes = require('./transferencia.routes');
const dashboardRoutes = require('./dashboard.routes');

// Rutas públicas
router.use('/auth', authRoutes);

// Rutas protegidas
router.use('/areas', areaRoutes);
router.use('/servicios', servicioRoutes);
router.use('/camas', camaRoutes);
router.use('/pacientes', pacienteRoutes);
router.use('/hospitalizaciones', hospitalizacionRoutes);
router.use('/transferencias', transferenciaRoutes);
router.use('/dashboard', dashboardRoutes);

module.exports = router;
