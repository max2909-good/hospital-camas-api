const app = require('./src/app');
const { PORT } = require('./src/config/server');

app.listen(PORT, () => {
  console.log(`🏥 Servidor corriendo en puerto ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});
