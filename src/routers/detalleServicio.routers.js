const express = require("express");
const router = express.Router();

const detalleController = require("../controllers/detalleServicio.controllers");
const { verificarSesion } = require("../../middlewares/authMiddelwares");


// ===============================
// RUTAS DE DETALLE DE SERVICIOS
// ===============================

router.get("/detalle-servicio", verificarSesion, detalleController.mostrarDetalle);

router.get("/registrar-detalle-servicio", verificarSesion, detalleController.formularioRegistrar);

router.post("/detalle-servicio", verificarSesion, detalleController.registrarDetalle);

router.get("/eliminar-detalle-servicio/:id", verificarSesion, detalleController.eliminarDetalle);


module.exports = router;
