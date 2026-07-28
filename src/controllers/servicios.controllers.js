const db = require("../../bd");


// =================================
// MOSTRAR SERVICIOS
// =================================

exports.mostrarServicios = (req, res) => {

    db.query(
        "SELECT * FROM servicios ORDER BY id_servicio ASC",
        (error, resultados) => {

            if (error) {
                console.error(error);
                return res.send("Error al obtener servicios");
            }

            res.render("servicios", {
                servicios: resultados
            });

        }
    );

};


// =================================
// FORMULARIO REGISTRAR SERVICIO
// =================================

exports.formularioRegistrar = (req, res) => {

    res.render("registrar_servicio");

};


// =================================
// REGISTRAR SERVICIO
// =================================

exports.registrarServicio = (req, res) => {

    const { nombre, precio } = req.body;

    db.query(
        "INSERT INTO servicios (nombre, precio) VALUES (?, ?)",
        [nombre, precio],
        (error) => {

            if (error) {
                console.error(error);
                return res.send("Error al registrar servicio");
            }

            res.redirect("/servicios");

        }
    );

};


// =================================
// ELIMINAR SERVICIO
// =================================

exports.eliminarServicio = (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM servicios WHERE id_servicio = ?",
        [id],
        (error) => {

            if (error) {
                console.error(error);
                return res.send("Error al eliminar servicio (puede estar en uso en alguna reserva)");
            }

            res.redirect("/servicios");

        }
    );

};
