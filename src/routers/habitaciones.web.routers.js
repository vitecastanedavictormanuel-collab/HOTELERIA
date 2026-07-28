const express = require("express");
const router = express.Router();

const habitacionesController = require("../controllers/habitacioncontrollers");
const { verificarSesion } = require("../../middlewares/authMiddelwares");


// ===============================
// RUTAS WEB DE HABITACIONES (vistas EJS)
// La API JSON de habitaciones sigue disponible en /api/habitaciones
// ===============================

router.get("/habitaciones", verificarSesion, habitacionesController.mostrarHabitaciones);

router.get("/registrar-habitacion", verificarSesion, habitacionesController.formularioRegistrar);

router.post("/habitaciones", verificarSesion, habitacionesController.registrarHabitacion);

router.get("/eliminar-habitacion/:id", verificarSesion, habitacionesController.eliminarHabitacion);

router.post("/cambiar-estado-habitacion/:id", verificarSesion, habitacionesController.cambiarEstadoHabitacion);


// ===============================
// EXPORTAR ROUTER
// ===============================

module.exports = router;
