const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const routes = require('./routes/index.routes');
const { errorHandler } = require('./middleware/error.middleware');

const app = express();

// Middlewares de seguridad y optimización
app.use(helmet({
  contentSecurityPolicy: false,  // Desactivar CSP para desarrollo
  crossOriginEmbedderPolicy: false
}));
app.use(cors());
app.use(compression());
app.use(morgan('dev'));

// Parseo de JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta raíz - Página de bienvenida
app.get('/', (req, res) => {
  res.json({
    message: '🏥 API Hospital - Sistema de Gestión de Camas',
    version: '1.0.0',
    status: 'online',
    endpoints: {
      health: '/health',
      api: '/api',
      documentation: {
        auth: '/api/auth/login - POST',
        areas: '/api/areas - GET',
        camas: '/api/camas - GET',
        pacientes: '/api/pacientes - GET',
        dashboard: '/api/dashboard/estadisticas - GET'
      }
    },
    docs: 'Ver README.md y EJEMPLOS_API.md para más información'
  });
});

// Rutas
app.use('/api', routes);

// Ruta de salud
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API Hospital Camas funcionando correctamente' });
});

// Manejador de errores
app.use(errorHandler);

module.exports = app;
