# 🏥 API Hospital - Sistema de Gestión de Camas

API RESTful para la gestión integral de camas hospitalarias, desarrollada con Node.js, Express y MySQL.

## 📋 Características

- ✅ Gestión de áreas y servicios hospitalarios
- ✅ Control de camas (disponibilidad, ocupación, mantenimiento)
- ✅ Registro de pacientes
- ✅ Gestión de hospitalizaciones
- ✅ Sistema de transferencias entre servicios
- ✅ Dashboard con estadísticas en tiempo real
- ✅ Sistema de alertas
- ✅ Auditoría de acciones
- ✅ Autenticación JWT
- ✅ Control de roles y permisos

## 🛠️ Tecnologías

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **MySQL** - Base de datos
- **JWT** - Autenticación
- **bcryptjs** - Encriptación de contraseñas
- **Winston** - Sistema de logging
- **Express Validator** - Validación de datos

## 📦 Instalación

1. **Clonar el repositorio**
```bash
git clone <tu-repositorio>
cd hospital-camas-api
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

4. **Crear la base de datos**
```sql
-- Ejecutar el script SQL proporcionado para crear las tablas
```

5. **Iniciar el servidor**
```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## 🚀 Scripts disponibles

```bash
npm start       # Iniciar servidor en producción
npm run dev     # Iniciar servidor en desarrollo con nodemon
```

## 📁 Estructura del proyecto

```
hospital-camas-api/
├── src/
│   ├── config/          # Configuraciones (DB, servidor, auth)
│   ├── controllers/     # Controladores de rutas
│   ├── middleware/      # Middlewares (auth, errores, validación)
│   ├── models/          # Modelos de datos
│   ├── routes/          # Definición de rutas
│   └── utils/           # Utilidades (respuestas, validación, logs)
├── logs/                # Archivos de log
├── .env                 # Variables de entorno
├── .gitignore          
├── package.json
├── server.js           # Punto de entrada
└── README.md
```

## 🔌 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `GET /api/auth/profile` - Obtener perfil (requiere auth)

### Áreas
- `GET /api/areas` - Listar áreas
- `POST /api/areas` - Crear área (admin/supervisor)
- `PUT /api/areas/:id` - Actualizar área (admin/supervisor)
- `DELETE /api/areas/:id` - Eliminar área (admin)

### Servicios
- `GET /api/servicios` - Listar servicios
- `GET /api/servicios/area/:areaId` - Servicios por área
- `POST /api/servicios` - Crear servicio (admin/supervisor)

### Camas
- `GET /api/camas` - Listar camas
- `GET /api/camas/estadisticas` - Estadísticas de camas
- `POST /api/camas` - Crear cama (admin/supervisor)
- `PATCH /api/camas/:id/estado` - Actualizar estado

### Pacientes
- `GET /api/pacientes` - Listar pacientes
- `GET /api/pacientes/:id/historial` - Historial del paciente
- `POST /api/pacientes` - Registrar paciente

### Hospitalizaciones
- `GET /api/hospitalizaciones` - Listar hospitalizaciones
- `POST /api/hospitalizaciones` - Crear hospitalización
- `POST /api/hospitalizaciones/:id/finalizar` - Dar de alta

### Transferencias
- `GET /api/transferencias` - Listar transferencias
- `POST /api/transferencias` - Solicitar transferencia
- `POST /api/transferencias/:id/aprobar` - Aprobar (admin/supervisor)

### Dashboard
- `GET /api/dashboard/estadisticas` - Estadísticas generales
- `GET /api/dashboard/ocupacion-area` - Ocupación por área
- `GET /api/dashboard/historial-ocupacion` - Historial de ocupación

## 🔐 Roles de usuario

- **admin** - Acceso total al sistema
- **supervisor** - Gestión de áreas, servicios y camas
- **usuario** - Operaciones básicas (lectura, hospitalizaciones)

## 📊 Base de datos

El proyecto requiere las siguientes tablas:
- `areas`
- `servicios`
- `camas`
- `pacientes`
- `usuarios`
- `hospitalizaciones`
- `transferencias`
- `alertas`
- `auditoria`

## 🔧 Configuración

Editar el archivo `.env` con tus configuraciones:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=hospital_camas
JWT_SECRET=tu_clave_secreta
```

## 📝 Notas importantes

- Asegúrate de tener MySQL instalado y corriendo
- Crear la base de datos antes de iniciar el servidor
- Cambiar el JWT_SECRET en producción
- Los logs se guardan en la carpeta `logs/`

## 👨‍💻 Desarrollo

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crea un Pull Request

## 📄 Licencia

ISC

## 👥 Autor

Tu nombre/organización

---

**¿Necesitas ayuda?** Abre un issue en el repositorio.
