const db = require("../bd");

const obtenerHabitaciones = (callback) => {
    const sql = "SELECT * FROM habitaciones";

    db.query(sql, (err, resultados) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, resultados);
    });
};

const obtenerHabitacionPorId = (id, callback) => {
    const sql = "SELECT * FROM habitaciones WHERE id_habitacion = ?";

    db.query(sql, [id], (err, resultado) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, resultado[0]);
    });
};

const registrarHabitacion = (habitacion, callback) => {
    const sql = `
        INSERT INTO habitaciones
        (numero, tipo, precio, estado)
        VALUES (?, ?, ?, ?)
    `;

    const valores = [
        habitacion.numero,
        habitacion.tipo,
        habitacion.precio,
        habitacion.estado
    ];

    db.query(sql, valores, (err, resultado) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, resultado);
    });
};

const actualizarHabitacion = (id, habitacion, callback) => {
    const sql = `
        UPDATE habitaciones
        SET numero = ?, tipo = ?, precio = ?, estado = ?
        WHERE id_habitacion = ?
    `;

    const valores = [
        habitacion.numero,
        habitacion.tipo,
        habitacion.precio,
        habitacion.estado,
        id
    ];

    db.query(sql, valores, (err, resultado) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, resultado);
    });
};

const eliminarHabitacion = (id, callback) => {
    const sql = `
        DELETE FROM habitaciones
        WHERE id_habitacion = ?
    `;

    db.query(sql, [id], (err, resultado) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, resultado);
    });
};

module.exports = {
    obtenerHabitaciones,
    obtenerHabitacionPorId,
    registrarHabitacion,
    actualizarHabitacion,
    eliminarHabitacion
};