const express = require("express");
const router = express.Router();

const clientesController = require("../controllers/clientes.controllers");
const { verificarSesion } = require("../../middlewares/authMiddelwares");


// ===============================
// RUTAS DE CLIENTES
// ===============================

router.get("/clientes", verificarSesion, clientesController.mostrarClientes);

router.get("/registrar-cliente", verificarSesion, clientesController.formularioRegistrar);

router.post("/clientes", verificarSesion, clientesController.registrarCliente);

router.get("/eliminar-cliente/:id", verificarSesion, clientesController.eliminarCliente);


// ===============================
// EXPORTAR ROUTER
// ===============================

module.exports = router;
