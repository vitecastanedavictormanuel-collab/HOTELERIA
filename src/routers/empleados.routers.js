const express = require('express');
const router = express.Router();
const empleadosController = require('../controllers/empleados.controllers');

// ============================================
// RUTAS PARA EMPLEADOS
// ============================================

// Obtener todos los empleados
router.get('/', empleadosController.getAll);

// Obtener empleados por cargo
router.get('/cargo/:cargo', empleadosController.getByCargo);

// Buscar empleados por nombre
router.get('/search', empleadosController.search);

// Obtener un empleado por ID
router.get('/:id', empleadosController.getById);

// Crear un nuevo empleado
router.post('/', empleadosController.create);

// Actualizar un empleado
router.put('/:id', empleadosController.update);

// Cambiar estado de un empleado (activo/inactivo)
router.patch('/:id/estado', empleadosController.cambiarEstado);

// Eliminar un empleado
router.delete('/:id', empleadosController.delete);

module.exports = router;