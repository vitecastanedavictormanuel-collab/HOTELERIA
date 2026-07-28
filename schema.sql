-- ============================================
-- Esquema de base de datos - Hotel La Unión
-- Refleja la estructura REAL de tu base "hotellaunion"
-- (tomada de tu propio export de phpMyAdmin).
-- Es seguro volver a ejecutar este script: usa
-- CREATE TABLE IF NOT EXISTS, no borra ni duplica tus datos.
-- ============================================

CREATE DATABASE IF NOT EXISTS hotellaunion
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_general_ci;

USE hotellaunion;

-- ============================================
-- Tabla: clientes
-- ============================================
CREATE TABLE IF NOT EXISTS clientes (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nombres VARCHAR(100),
    apellidos VARCHAR(100),
    dni VARCHAR(8),
    telefono VARCHAR(15),
    correo VARCHAR(100)
);

-- ============================================
-- Tabla: habitaciones
-- ============================================
CREATE TABLE IF NOT EXISTS habitaciones (
    id_habitacion INT AUTO_INCREMENT PRIMARY KEY,
    numero VARCHAR(10),
    tipo VARCHAR(50),
    precio DECIMAL(8, 2),
    estado VARCHAR(20)
);

-- ============================================
-- Tabla: reservas
-- ============================================
CREATE TABLE IF NOT EXISTS reservas (
    id_reserva INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT,
    id_habitacion INT,
    fecha_entrada DATE,
    fecha_salida DATE,
    estado VARCHAR(20),
    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
    FOREIGN KEY (id_habitacion) REFERENCES habitaciones(id_habitacion)
);

-- ============================================
-- Tabla: pagos  (OJO: no tiene columna "estado")
-- ============================================
CREATE TABLE IF NOT EXISTS pagos (
    id_pago INT AUTO_INCREMENT PRIMARY KEY,
    id_reserva INT,
    monto DECIMAL(10, 2),
    metodo_pago VARCHAR(30),
    fecha_pago DATE,
    FOREIGN KEY (id_reserva) REFERENCES reservas(id_reserva)
);

-- ============================================
-- Tabla: servicios
-- ============================================
CREATE TABLE IF NOT EXISTS servicios (
    id_servicio INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    precio DECIMAL(8, 2)
);

-- ============================================
-- Tabla: detalle_servicio
-- ============================================
CREATE TABLE IF NOT EXISTS detalle_servicio (
    id_detalle INT AUTO_INCREMENT PRIMARY KEY,
    id_reserva INT,
    id_servicio INT,
    cantidad INT,
    subtotal DECIMAL(8, 2),
    FOREIGN KEY (id_reserva) REFERENCES reservas(id_reserva),
    FOREIGN KEY (id_servicio) REFERENCES servicios(id_servicio)
);

-- ============================================
-- Tabla: empleados
-- ============================================
CREATE TABLE IF NOT EXISTS empleados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    documento VARCHAR(20) NOT NULL UNIQUE,
    cargo VARCHAR(50) NOT NULL,
    salario DECIMAL(10, 2),
    fecha_contratacion DATE,
    direccion VARCHAR(150),
    estado ENUM('activo','inactivo') NOT NULL DEFAULT 'activo'
);

-- ============================================
-- Tabla: usuarios (login del sistema)
-- ============================================
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin','recepcionista') NOT NULL DEFAULT 'recepcionista'
);

-- ============================================
-- Nota: tu base ya tiene datos reales cargados
-- (clientes, habitaciones, reservas, pagos, empleados y un usuario admin).
-- Este script NO inserta datos de ejemplo para no duplicar nada;
-- solo garantiza que la estructura de las tablas exista.
-- ============================================
