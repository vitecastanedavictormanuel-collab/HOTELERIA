const db =
    require("../../bd");


// =================================
// MOSTRAR HABITACIONES
// =================================

exports.mostrarHabitaciones =
(req, res) => {

    db.query(

        "SELECT * FROM habitaciones",

        (error, resultados) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error en la base de datos"
                );

            }

            res.render(

                "habitaciones",

                {
                    habitaciones:
                        resultados
                }

            );

        }

    );

};


// =================================
// FORMULARIO
// =================================

exports.formularioRegistrar =
(req, res) => {

    res.render(
        "registrar_habitacion"
    );

};


// =================================
// REGISTRAR
// =================================

exports.registrarHabitacion =
(req, res) => {

    const {

        numero,
        tipo,
        precio,
        estado

    } = req.body;


    const sql = `

        INSERT INTO habitaciones

        (
            numero,
            tipo,
            precio,
            estado
        )

        VALUES (?, ?, ?, ?)

    `;


    db.query(

        sql,

        [
            numero,
            tipo,
            precio,
            estado
        ],

        (error) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error al registrar habitación"
                );

            }

            res.redirect(
                "/habitaciones"
            );

        }

    );

};


// =================================
// CAMBIAR ESTADO
// =================================

exports.cambiarEstadoHabitacion =
(req, res) => {

    const id =
        req.params.id;

    const {
        estado
    } = req.body;

    db.query(

        "UPDATE habitaciones SET estado = ? WHERE id_habitacion = ?",

        [estado, id],

        (error) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error al cambiar estado de la habitación"
                );

            }

            res.redirect(
                "/habitaciones"
            );

        }

    );

};


// =================================
// ELIMINAR
// =================================

exports.eliminarHabitacion =
(req, res) => {

    const id =
        req.params.id;


    db.query(

        `

        DELETE FROM habitaciones

        WHERE id_habitacion = ?

        `,

        [id],

        (error) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error al eliminar habitación"
                );

            }

            res.redirect(
                "/habitaciones"
            );

        }

    );

};