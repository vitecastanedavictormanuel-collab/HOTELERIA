const express = require("express");
const router = express.Router();

const serviciosController = require("../controllers/servicios.controllers");
const { verificarSesion } = require("../../middlewares/authMiddelwares");


// ===============================
// RUTAS DE SERVICIOS
// ===============================

router.get("/servicios", verificarSesion, serviciosController.mostrarServicios);

router.get("/registrar-servicio", verificarSesion, serviciosController.formularioRegistrar);

router.post("/servicios", verificarSesion, serviciosController.registrarServicio);

router.get("/eliminar-servicio/:id", verificarSesion, serviciosController.eliminarServicio);


module.exports = router;
