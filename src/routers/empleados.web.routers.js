const express = require("express");
const router = express.Router();

const empleadosController = require("../controllers/empleados.web.controllers");
const { verificarSesion } = require("../../middlewares/authMiddelwares");


// ===============================
// RUTAS WEB DE EMPLEADOS
// La API JSON de empleados sigue disponible en /api/empleados
// ===============================

router.get("/empleados", verificarSesion, empleadosController.mostrarEmpleados);

router.get("/registrar-empleado", verificarSesion, empleadosController.formularioRegistrar);

router.post("/empleados", verificarSesion, empleadosController.registrarEmpleado);

router.get("/eliminar-empleado/:id", verificarSesion, empleadosController.eliminarEmpleado);


module.exports = router;
