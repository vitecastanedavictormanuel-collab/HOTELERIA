const express = require("express");
const router = express.Router();

const pagosController = require("../controllers/pagos.controllers");
const { verificarSesion } = require("../../middlewares/authMiddelwares");


// ===============================
// RUTAS DE PAGOS
// ===============================

router.get("/pagos", verificarSesion, pagosController.mostrarPagos);

router.get("/registrar-pago", verificarSesion, pagosController.formularioRegistrar);

router.post("/pagos", verificarSesion, pagosController.registrarPago);

router.get("/eliminar-pago/:id", verificarSesion, pagosController.eliminarPago);


// ===============================
// EXPORTAR ROUTER
// ===============================

module.exports = router;
