const db = require("../bd");

// =================================
// BUSCAR USUARIO POR NOMBRE DE USUARIO
// =================================
const buscarPorUsuario = (usuario, callback) => {
    const sql = "SELECT * FROM usuarios WHERE usuario = ?";

    db.query(sql, [usuario], (err, resultado) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, resultado[0]);
    });
};

// =================================
// CREAR USUARIO
// =================================
const crearUsuario = (datos, callback) => {
    const sql = `
        INSERT INTO usuarios
        (nombre, usuario, password, rol)
        VALUES (?, ?, ?, ?)
    `;

    const valores = [
        datos.nombre,
        datos.usuario,
        datos.password,
        datos.rol || "recepcionista"
    ];

    db.query(sql, valores, (err, resultado) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, resultado);
    });
};

// =================================
// LISTAR USUARIOS
// =================================
const obtenerUsuarios = (callback) => {
    const sql = "SELECT id_usuario, nombre, usuario, rol FROM usuarios";

    db.query(sql, (err, resultados) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, resultados);
    });
};

module.exports = {
    buscarPorUsuario,
    crearUsuario,
    obtenerUsuarios
};
