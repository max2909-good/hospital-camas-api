-- =====================================================
-- SCRIPT DE CREACIÓN DE BASE DE DATOS
-- Sistema de Gestión de Camas Hospitalarias
-- =====================================================

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS hospital_camas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hospital_camas;

-- =====================================================
-- TABLA: areas
-- =====================================================
CREATE TABLE IF NOT EXISTS areas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  activo TINYINT(1) DEFAULT 1,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: servicios
-- =====================================================
CREATE TABLE IF NOT EXISTS servicios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  area_id INT NOT NULL,
  descripcion TEXT,
  activo TINYINT(1) DEFAULT 1,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (area_id) REFERENCES areas(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: camas
-- =====================================================
CREATE TABLE IF NOT EXISTS camas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  numero VARCHAR(20) NOT NULL,
  servicio_id INT NOT NULL,
  tipo ENUM('general', 'uci', 'intermedia') DEFAULT 'general',
  estado ENUM('disponible', 'ocupada', 'mantenimiento', 'reservada') DEFAULT 'disponible',
  caracteristicas TEXT,
  activo TINYINT(1) DEFAULT 1,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (servicio_id) REFERENCES servicios(id) ON DELETE RESTRICT,
  UNIQUE KEY unique_numero_servicio (numero, servicio_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: pacientes
-- =====================================================
CREATE TABLE IF NOT EXISTS pacientes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tipo_documento ENUM('DNI', 'CE', 'Pasaporte') NOT NULL,
  numero_documento VARCHAR(20) NOT NULL,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  fecha_nacimiento DATE NOT NULL,
  genero ENUM('M', 'F', 'Otro') NOT NULL,
  telefono VARCHAR(20),
  direccion TEXT,
  contacto_emergencia VARCHAR(100),
  telefono_emergencia VARCHAR(20),
  activo TINYINT(1) DEFAULT 1,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_documento (tipo_documento, numero_documento)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: usuarios
-- =====================================================
CREATE TABLE IF NOT EXISTS usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  rol ENUM('admin', 'supervisor', 'usuario') DEFAULT 'usuario',
  activo TINYINT(1) DEFAULT 1,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: hospitalizaciones
-- =====================================================
CREATE TABLE IF NOT EXISTS hospitalizaciones (
  id INT PRIMARY KEY AUTO_INCREMENT,
  paciente_id INT NOT NULL,
  cama_id INT NOT NULL,
  diagnostico TEXT NOT NULL,
  medico_responsable VARCHAR(100) NOT NULL,
  fecha_ingreso TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_egreso TIMESTAMP NULL,
  motivo_alta VARCHAR(255),
  observaciones TEXT,
  observaciones_egreso TEXT,
  estado ENUM('activa', 'finalizada') DEFAULT 'activa',
  usuario_registro_id INT,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (paciente_id) REFERENCES pacientes(id) ON DELETE RESTRICT,
  FOREIGN KEY (cama_id) REFERENCES camas(id) ON DELETE RESTRICT,
  FOREIGN KEY (usuario_registro_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: transferencias
-- =====================================================
CREATE TABLE IF NOT EXISTS transferencias (
  id INT PRIMARY KEY AUTO_INCREMENT,
  paciente_id INT NOT NULL,
  cama_origen_id INT NOT NULL,
  cama_destino_id INT NOT NULL,
  motivo TEXT NOT NULL,
  prioridad ENUM('baja', 'normal', 'alta', 'urgente') DEFAULT 'normal',
  estado ENUM('pendiente', 'aprobada', 'rechazada') DEFAULT 'pendiente',
  usuario_solicita_id INT NOT NULL,
  fecha_solicitud TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  usuario_aprueba_id INT,
  fecha_aprobacion TIMESTAMP NULL,
  motivo_rechazo TEXT,
  FOREIGN KEY (paciente_id) REFERENCES pacientes(id) ON DELETE RESTRICT,
  FOREIGN KEY (cama_origen_id) REFERENCES camas(id) ON DELETE RESTRICT,
  FOREIGN KEY (cama_destino_id) REFERENCES camas(id) ON DELETE RESTRICT,
  FOREIGN KEY (usuario_solicita_id) REFERENCES usuarios(id) ON DELETE RESTRICT,
  FOREIGN KEY (usuario_aprueba_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: alertas
-- =====================================================
CREATE TABLE IF NOT EXISTS alertas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tipo ENUM('ocupacion_alta', 'cama_mantenimiento', 'transferencia_pendiente', 'otro') NOT NULL,
  mensaje TEXT NOT NULL,
  prioridad ENUM('baja', 'media', 'alta') DEFAULT 'media',
  estado ENUM('pendiente', 'leida') DEFAULT 'pendiente',
  usuario_id INT,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  fecha_lectura TIMESTAMP NULL,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- TABLA: auditoria
-- =====================================================
CREATE TABLE IF NOT EXISTS auditoria (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT,
  accion VARCHAR(50) NOT NULL,
  entidad VARCHAR(50) NOT NULL,
  entidad_id INT,
  ip VARCHAR(45),
  user_agent TEXT,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  INDEX idx_usuario (usuario_id),
  INDEX idx_fecha (fecha),
  INDEX idx_entidad (entidad, entidad_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- DATOS DE PRUEBA
-- =====================================================

-- Usuario administrador por defecto (password: admin123)
INSERT INTO usuarios (username, email, password, nombres, apellidos, rol) VALUES
('admin', 'admin@hospital.com', '$2b$10$xJddOUuNDvkSlBH9M4cv9e8eIxNw/pjL/6eL5ZqKYAzxJq6SMzzuu', 'Administrador', 'Sistema', 'admin');

-- Áreas
INSERT INTO areas (nombre, descripcion) VALUES
('Medicina Interna', 'Área de medicina interna general'),
('Cirugía', 'Área de cirugía general y especializada'),
('Pediatría', 'Área de atención pediátrica'),
('Cuidados Intensivos', 'Área de cuidados intensivos');

-- Servicios
INSERT INTO servicios (nombre, area_id, descripcion) VALUES
('Medicina General', 1, 'Servicio de medicina general'),
('Cardiología', 1, 'Servicio de cardiología'),
('Cirugía General', 2, 'Servicio de cirugía general'),
('UCI Adultos', 4, 'Unidad de cuidados intensivos para adultos'),
('Pediatría General', 3, 'Servicio de pediatría general');

-- Camas de ejemplo
INSERT INTO camas (numero, servicio_id, tipo, estado) VALUES
('101', 1, 'general', 'disponible'),
('102', 1, 'general', 'disponible'),
('103', 1, 'general', 'ocupada'),
('201', 2, 'general', 'disponible'),
('202', 2, 'general', 'disponible'),
('301', 4, 'uci', 'disponible'),
('302', 4, 'uci', 'disponible'),
('401', 3, 'general', 'disponible');

-- =====================================================
-- ÍNDICES ADICIONALES PARA OPTIMIZACIÓN
-- =====================================================

CREATE INDEX idx_camas_servicio_estado ON camas(servicio_id, estado);
CREATE INDEX idx_hospitalizaciones_paciente ON hospitalizaciones(paciente_id);
CREATE INDEX idx_hospitalizaciones_estado ON hospitalizaciones(estado);
CREATE INDEX idx_transferencias_estado ON transferencias(estado);
CREATE INDEX idx_alertas_estado ON alertas(estado);

-- =====================================================
-- FIN DEL SCRIPT
-- =====================================================

-- Mostrar resumen de tablas creadas
SELECT 
    'Base de datos creada exitosamente' as mensaje,
    COUNT(*) as total_tablas
FROM information_schema.tables 
WHERE table_schema = 'hospital_camas';
