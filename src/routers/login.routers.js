const express = require("express");
const router = express.Router();

const loginController = require("../controllers/login.controllers");
const { verificarSesion, soloAdmin } = require("../../middlewares/authMiddelwares");


// ===============================
// LOGIN
// ===============================

router.get("/login", loginController.formularioLogin);

router.post("/login", loginController.login);

router.get("/logout", loginController.logout);


// ===============================
// PANEL PRINCIPAL (tras iniciar sesión)
// ===============================

router.get("/panel", verificarSesion, (req, res) => {
    res.render("panel");
});


// ===============================
// REGISTRAR NUEVO USUARIO
// (solo un usuario ya logueado puede crear otros usuarios)
// ===============================

router.get("/registrar-usuario", verificarSesion, soloAdmin, loginController.formularioRegistrarUsuario);

router.post("/registrar-usuario", verificarSesion, soloAdmin, loginController.registrarUsuario);


// ===============================
// LISTADO DE USUARIOS (solo admin)
// ===============================

router.get("/usuarios", verificarSesion, soloAdmin, loginController.mostrarUsuarios);


// ===============================
// EXPORTAR ROUTER
// ===============================

module.exports = router;
