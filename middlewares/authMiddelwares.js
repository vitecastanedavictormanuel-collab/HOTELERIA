// =================================
// MIDDLEWARE: VERIFICAR SESIÓN
// =================================
// Protege rutas que requieren estar logueado.
// Si no hay sesión activa, redirige al login.

exports.verificarSesion = (req, res, next) => {

    if (req.session && req.session.usuario) {
        return next();
    }

    return res.redirect("/login");

};


// =================================
// MIDDLEWARE: SOLO ADMIN
// =================================
// Protege rutas que solo puede usar un usuario con rol "admin".

exports.soloAdmin = (req, res, next) => {

    if (req.session && req.session.usuario && req.session.usuario.rol === "admin") {
        return next();
    }

    return res.status(403).send("No tienes permisos para acceder a esta sección");

};
