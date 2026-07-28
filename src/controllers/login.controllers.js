const bcrypt = require("bcrypt");
const { buscarPorUsuario, crearUsuario, obtenerUsuarios } = require("../../models/usuariosModel");


// =================================
// FORMULARIO DE LOGIN
// =================================

exports.formularioLogin = (req, res) => {

    res.render("login", {
        error: null
    });

};


// =================================
// PROCESAR LOGIN
// =================================

exports.login = (req, res) => {

    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.render("login", {
            error: "Debes ingresar usuario y contraseña"
        });
    }

    buscarPorUsuario(usuario, (error, usuarioEncontrado) => {

        if (error) {
            console.error(error);
            return res.render("login", {
                error: "Error en la base de datos"
            });
        }

        if (!usuarioEncontrado) {
            return res.render("login", {
                error: "Usuario o contraseña incorrectos"
            });
        }

        bcrypt.compare(password, usuarioEncontrado.password, (errCompare, coincide) => {

            if (errCompare || !coincide) {
                return res.render("login", {
                    error: "Usuario o contraseña incorrectos"
                });
            }

            req.session.usuario = {
                id_usuario: usuarioEncontrado.id_usuario,
                nombre: usuarioEncontrado.nombre,
                usuario: usuarioEncontrado.usuario,
                rol: usuarioEncontrado.rol
            };

            res.redirect("/panel");

        });

    });

};


// =================================
// CERRAR SESIÓN
// =================================

exports.logout = (req, res) => {

    req.session.destroy(() => {
        res.redirect("/");
    });

};


// =================================
// FORMULARIO REGISTRAR USUARIO
// =================================

exports.formularioRegistrarUsuario = (req, res) => {

    res.render("registrar_usuario", {
        error: null
    });

};


// =================================
// REGISTRAR USUARIO
// =================================

exports.registrarUsuario = (req, res) => {

    const { nombre, usuario, password, rol } = req.body;

    if (!nombre || !usuario || !password) {
        return res.render("registrar_usuario", {
            error: "Todos los campos son obligatorios"
        });
    }

    bcrypt.hash(password, 10, (errHash, hash) => {

        if (errHash) {
            console.error(errHash);
            return res.render("registrar_usuario", {
                error: "Error al procesar la contraseña"
            });
        }

        crearUsuario({ nombre, usuario, password: hash, rol }, (error) => {

            if (error) {
                console.error(error);

                if (error.code === "ER_DUP_ENTRY") {
                    return res.render("registrar_usuario", {
                        error: "Ese nombre de usuario ya está registrado"
                    });
                }

                return res.render("registrar_usuario", {
                    error: "Error al registrar usuario"
                });
            }

            res.redirect("/login");

        });

    });

};


// =================================
// LISTAR USUARIOS (solo admin)
// =================================

exports.mostrarUsuarios = (req, res) => {

    obtenerUsuarios((error, usuarios) => {

        if (error) {
            console.error(error);
            return res.send("Error al obtener usuarios");
        }

        res.render("usuarios", {
            usuarios: usuarios
        });

    });

};
