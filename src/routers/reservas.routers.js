const express = require("express");
const router = express.Router();

const reservasController = require("../controllers/reservas.controllers");
const { verificarSesion } = require("../../middlewares/authMiddelwares");


// ===============================
// RUTAS DE RESERVAS
// ===============================

router.get("/reservas", verificarSesion, reservasController.mostrarReservas);

router.get("/registrar-reserva", verificarSesion, reservasController.formularioRegistrar);

router.post("/reservas", verificarSesion, reservasController.registrarReserva);

router.get("/cancelar-reserva/:id", verificarSesion, reservasController.cancelarReserva);


// ===============================
// EXPORTAR ROUTER
// ===============================

module.exports = router;
