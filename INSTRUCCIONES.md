# 🎯 INSTRUCCIONES RÁPIDAS - Hospital Camas API

## ✅ Estructura creada exitosamente

**Total de archivos:** 48+
**Dependencias instaladas:** 11
**Estado:** ✅ Listo para usar

---

## 📋 PASOS PARA INICIAR

### 1️⃣ Configurar Base de Datos

```bash
# Opción A: Desde MySQL Workbench
# - Abre MySQL Workbench
# - Ejecuta el archivo database.sql

# Opción B: Desde terminal
mysql -u root -p < database.sql
```

### 2️⃣ Configurar Variables de Entorno

Edita el archivo `.env` con tus datos:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=TU_PASSWORD_AQUI
DB_NAME=hospital_camas
JWT_SECRET=cambia_esta_clave_secreta_por_una_segura
```

### 3️⃣ Iniciar el Servidor

```bash
# Desarrollo (con auto-reload)
npm run dev

# Producción
npm start
```

### 4️⃣ Probar la API

Abre tu navegador o Postman:
- **Health Check:** http://localhost:3000/health
- **API Base:** http://localhost:3000/api

---

## 🔑 USUARIO ADMINISTRADOR INICIAL

Para crear el primer usuario administrador, actualiza el archivo `database.sql` 
línea 176 con un hash de bcrypt válido, o crea el usuario desde código.

**Opción rápida:** Ejecutar este código Node.js:

```javascript
const bcrypt = require('bcryptjs');
const password = bcrypt.hashSync('admin123', 10);
console.log(password);
```

Luego actualiza la consulta INSERT de usuarios en database.sql.

---

## 📡 ENDPOINTS PRINCIPALES

### Autenticación
```
POST /api/auth/login
POST /api/auth/register
GET  /api/auth/profile (requiere token)
```

### Gestión de Camas
```
GET    /api/camas
GET    /api/camas/estadisticas
POST   /api/camas
PATCH  /api/camas/:id/estado
```

### Pacientes
```
GET    /api/pacientes
POST   /api/pacientes
GET    /api/pacientes/:id/historial
```

### Hospitalizaciones
```
GET    /api/hospitalizaciones
POST   /api/hospitalizaciones
POST   /api/hospitalizaciones/:id/finalizar
```

### Dashboard
```
GET    /api/dashboard/estadisticas
GET    /api/dashboard/ocupacion-area
GET    /api/dashboard/historial-ocupacion
```

---

## 🧪 PROBAR LA API CON POSTMAN

### 1. Login
```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

### 2. Usar el token en las siguientes peticiones
```
Authorization: Bearer TU_TOKEN_AQUI
```

---

## 📁 ESTRUCTURA DEL PROYECTO

```
hospital-camas-api/
├── src/
│   ├── config/              # Configuraciones
│   │   ├── auth.js          # Config de JWT
│   │   ├── database.js      # Conexión MySQL
│   │   └── server.js        # Config del servidor
│   │
│   ├── controllers/         # Lógica de negocio
│   │   ├── auth.controller.js
│   │   ├── cama.controller.js
│   │   ├── paciente.controller.js
│   │   ├── hospitalizacion.controller.js
│   │   └── ... (9 controladores)
│   │
│   ├── middleware/          # Middlewares
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   ├── validator.middleware.js
│   │   └── audit.middleware.js
│   │
│   ├── models/              # Modelos de datos
│   │   ├── cama.model.js
│   │   ├── paciente.model.js
│   │   ├── hospitalizacion.model.js
│   │   └── ... (9 modelos)
│   │
│   ├── routes/              # Rutas de la API
│   │   ├── index.routes.js  # Router principal
│   │   ├── auth.routes.js
│   │   ├── cama.routes.js
│   │   └── ... (9 archivos)
│   │
│   ├── utils/               # Utilidades
│   │   ├── response.util.js
│   │   ├── validation.util.js
│   │   └── logger.util.js
│   │
│   └── app.js               # Configuración Express
│
├── logs/                    # Logs del sistema
├── .env                     # Variables de entorno
├── .env.example             # Ejemplo de variables
├── .gitignore              
├── database.sql             # Script de base de datos
├── package.json            
├── server.js                # Punto de entrada
└── README.md                # Documentación completa
```

---

## 🔧 COMANDOS ÚTILES

```bash
# Instalar dependencias
npm install

# Iniciar en desarrollo
npm run dev

# Iniciar en producción
npm start

# Ver logs en tiempo real
tail -f logs/combined.log

# Limpiar node_modules
rm -rf node_modules
npm install
```

---

## ⚠️ SOLUCIÓN DE PROBLEMAS

### Error: Cannot connect to database
- Verifica que MySQL esté corriendo
- Revisa las credenciales en .env
- Confirma que la base de datos exista

### Error: Port 3000 already in use
- Cambia el puerto en .env
- O detén el proceso: `netstat -ano | findstr :3000`

### Error: Module not found
```bash
npm install
```

---

## 📚 RECURSOS

- **Documentación completa:** Ver README.md
- **Script SQL:** database.sql
- **Postman Collection:** (Crear y compartir)

---

## 🚀 PRÓXIMOS PASOS RECOMENDADOS

1. ✅ Crear la base de datos
2. ✅ Configurar .env
3. ✅ Crear usuario administrador
4. ✅ Iniciar servidor
5. 📝 Probar endpoints con Postman
6. 🎨 Conectar con frontend (opcional)
7. 🔐 Implementar más validaciones
8. 📊 Agregar más reportes

---

**¡Todo listo para empezar a desarrollar! 🎉**
