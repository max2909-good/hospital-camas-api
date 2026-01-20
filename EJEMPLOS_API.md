# 🧪 Ejemplos de Uso - API Hospital Camas

## 📌 URL Base
```
http://localhost:3000/api
```

---

## 🔐 AUTENTICACIÓN

### 1. Registro de Usuario
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "usuario1",
  "email": "usuario1@hospital.com",
  "password": "password123",
  "nombres": "Juan",
  "apellidos": "Pérez",
  "rol": "usuario"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "data": {
    "id": 2
  }
}
```

---

### 2. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "usuario": {
      "id": 1,
      "username": "admin",
      "email": "admin@hospital.com",
      "nombres": "Administrador",
      "apellidos": "Sistema",
      "rol": "admin"
    }
  }
}
```

**⚠️ IMPORTANTE:** Guarda el token para usarlo en las siguientes peticiones.

---

## 🏥 ÁREAS

### 3. Listar Áreas
```http
GET /api/areas
Authorization: Bearer {tu_token}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": [
    {
      "id": 1,
      "nombre": "Medicina Interna",
      "descripcion": "Área de medicina interna general",
      "activo": 1
    }
  ]
}
```

---

### 4. Crear Área (Admin/Supervisor)
```http
POST /api/areas
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "nombre": "Emergencia",
  "descripcion": "Área de atención de emergencias"
}
```

---

## 🛏️ CAMAS

### 5. Listar Todas las Camas
```http
GET /api/camas
Authorization: Bearer {tu_token}
```

---

### 6. Filtrar Camas por Estado
```http
GET /api/camas?estado=disponible
Authorization: Bearer {tu_token}
```

---

### 7. Obtener Estadísticas de Camas
```http
GET /api/camas/estadisticas
Authorization: Bearer {tu_token}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": {
    "total": 50,
    "disponibles": 20,
    "ocupadas": 25,
    "mantenimiento": 3,
    "reservadas": 2
  }
}
```

---

### 8. Crear Cama (Admin/Supervisor)
```http
POST /api/camas
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "numero": "205",
  "servicio_id": 1,
  "tipo": "general",
  "caracteristicas": "Cama eléctrica con monitor"
}
```

---

### 9. Actualizar Estado de Cama
```http
PATCH /api/camas/3/estado
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "estado": "mantenimiento"
}
```

---

## 👨‍⚕️ PACIENTES

### 10. Registrar Paciente
```http
POST /api/pacientes
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "tipo_documento": "DNI",
  "numero_documento": "12345678",
  "nombres": "María",
  "apellidos": "García López",
  "fecha_nacimiento": "1985-03-15",
  "genero": "F",
  "telefono": "987654321",
  "direccion": "Av. Principal 123",
  "contacto_emergencia": "José García",
  "telefono_emergencia": "987654322"
}
```

---

### 11. Buscar Paciente por Documento
```http
GET /api/pacientes/documento/DNI/12345678
Authorization: Bearer {tu_token}
```

---

### 12. Ver Historial de Paciente
```http
GET /api/pacientes/1/historial
Authorization: Bearer {tu_token}
```

---

## 🏨 HOSPITALIZACIONES

### 13. Registrar Hospitalización
```http
POST /api/hospitalizaciones
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "paciente_id": 1,
  "cama_id": 3,
  "diagnostico": "Neumonía adquirida en la comunidad",
  "medico_responsable": "Dr. Pedro Martínez",
  "observaciones": "Paciente ingresa con fiebre alta y dificultad respiratoria"
}
```

**Efecto:** 
- Crea la hospitalización
- Cambia automáticamente el estado de la cama a "ocupada"

---

### 14. Listar Hospitalizaciones Activas
```http
GET /api/hospitalizaciones?estado=activa
Authorization: Bearer {tu_token}
```

---

### 15. Finalizar Hospitalización (Alta)
```http
POST /api/hospitalizaciones/1/finalizar
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "motivo_alta": "Mejoría clínica",
  "observaciones": "Paciente estable, continuar tratamiento ambulatorio"
}
```

**Efecto:**
- Marca la hospitalización como finalizada
- Libera la cama (estado: disponible)

---

## 🔄 TRANSFERENCIAS

### 16. Solicitar Transferencia
```http
POST /api/transferencias
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "paciente_id": 1,
  "cama_origen_id": 3,
  "cama_destino_id": 7,
  "motivo": "Requerimiento de cuidados intensivos",
  "prioridad": "alta"
}
```

---

### 17. Aprobar Transferencia (Admin/Supervisor)
```http
POST /api/transferencias/1/aprobar
Authorization: Bearer {tu_token}
```

**Efecto:**
- Actualiza la cama del paciente
- Libera cama origen
- Ocupa cama destino

---

### 18. Rechazar Transferencia (Admin/Supervisor)
```http
POST /api/transferencias/1/rechazar
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "motivo": "No hay disponibilidad en el servicio destino"
}
```

---

## 📊 DASHBOARD

### 19. Estadísticas Generales
```http
GET /api/dashboard/estadisticas
Authorization: Bearer {tu_token}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "camas": {
      "total": 50,
      "porEstado": [
        { "estado": "disponible", "cantidad": 20 },
        { "estado": "ocupada", "cantidad": 25 }
      ]
    },
    "hospitalizaciones_activas": 25,
    "transferencias_pendientes": 3,
    "alertas_activas": 2,
    "ocupacion_por_servicio": [
      {
        "servicio": "Medicina General",
        "total_camas": 15,
        "ocupadas": 10,
        "disponibles": 5
      }
    ]
  }
}
```

---

### 20. Ocupación por Área
```http
GET /api/dashboard/ocupacion-area
Authorization: Bearer {tu_token}
```

---

### 21. Historial de Ocupación (últimos 7 días)
```http
GET /api/dashboard/historial-ocupacion?dias=7
Authorization: Bearer {tu_token}
```

---

## 🎯 FLUJO COMPLETO DE USO

### Escenario: Ingresar un nuevo paciente

**Paso 1: Verificar camas disponibles**
```http
GET /api/camas?estado=disponible&servicio_id=1
Authorization: Bearer {tu_token}
```

**Paso 2: Registrar o buscar paciente**
```http
GET /api/pacientes/documento/DNI/12345678
Authorization: Bearer {tu_token}
```

**Paso 3: Crear hospitalización**
```http
POST /api/hospitalizaciones
Authorization: Bearer {tu_token}
Content-Type: application/json

{
  "paciente_id": 1,
  "cama_id": 5,
  "diagnostico": "Apendicitis aguda",
  "medico_responsable": "Dra. Ana Silva"
}
```

**Paso 4: Verificar el dashboard**
```http
GET /api/dashboard/estadisticas
Authorization: Bearer {tu_token}
```

---

## 🧪 TESTING CON CURL

### Ejemplo con cURL:

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'

# Listar camas (con token)
curl -X GET http://localhost:3000/api/camas \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## 🔍 CÓDIGOS DE ESTADO HTTP

- **200** - Operación exitosa
- **201** - Recurso creado exitosamente
- **400** - Error de validación
- **401** - No autenticado
- **403** - Sin permisos
- **404** - Recurso no encontrado
- **500** - Error del servidor

---

## 💡 TIPS

1. **Siempre incluye el token** en el header `Authorization: Bearer {token}`
2. **Verifica el rol del usuario** - algunas operaciones requieren admin/supervisor
3. **Los estados de cama se actualizan automáticamente** al crear/finalizar hospitalizaciones
4. **Las transferencias requieren aprobación** de admin o supervisor
5. **Usa los filtros** en las consultas para optimizar resultados

---

## 🐛 SOLUCIÓN DE ERRORES COMUNES

### Error 401: "Token inválido o expirado"
- Genera un nuevo token haciendo login

### Error 403: "No tienes permisos"
- Tu rol no permite esta acción
- Contacta al administrador

### Error 400: "Errores de validación"
- Verifica que todos los campos requeridos estén presentes
- Revisa el formato de los datos

---

**¡Listo para probar la API! 🚀**
