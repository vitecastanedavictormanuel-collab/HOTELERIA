const db = require("../../bd");


// =================================
// MOSTRAR DETALLE DE SERVICIOS
// =================================

exports.mostrarDetalle = (req, res) => {

    const sql = `

        SELECT

            detalle_servicio.id_detalle,
            detalle_servicio.id_reserva,
            detalle_servicio.cantidad,
            detalle_servicio.subtotal,

            servicios.nombre AS nombre_servicio,

            clientes.nombres,
            clientes.apellidos

        FROM detalle_servicio

        LEFT JOIN servicios
            ON detalle_servicio.id_servicio = servicios.id_servicio

        LEFT JOIN reservas
            ON detalle_servicio.id_reserva = reservas.id_reserva

        LEFT JOIN clientes
            ON reservas.id_cliente = clientes.id_cliente

        ORDER BY detalle_servicio.id_detalle DESC

    `;

    db.query(sql, (error, resultados) => {

        if (error) {
            console.error(error);
            return res.send("Error al obtener el detalle de servicios");
        }

        res.render("detalle_servicio", {
            detalles: resultados
        });

    });

};


// =================================
// FORMULARIO REGISTRAR DETALLE
// =================================

exports.formularioRegistrar = (req, res) => {

    const sqlReservas = `
        SELECT reservas.id_reserva, clientes.nombres, clientes.apellidos
        FROM reservas
        LEFT JOIN clientes ON reservas.id_cliente = clientes.id_cliente
        ORDER BY reservas.id_reserva DESC
    `;

    const sqlServicios = "SELECT id_servicio, nombre, precio FROM servicios ORDER BY nombre ASC";

    db.query(sqlReservas, (error, reservas) => {

        if (error) {
            console.error(error);
            return res.send("Error al obtener reservas");
        }

        db.query(sqlServicios, (error2, servicios) => {

            if (error2) {
                console.error(error2);
                return res.send("Error al obtener servicios");
            }

            res.render("registrar_detalle_servicio", {
                reservas: reservas,
                servicios: servicios
            });

        });

    });

};


// =================================
// REGISTRAR DETALLE (servicio consumido en una reserva)
// =================================

exports.registrarDetalle = (req, res) => {

    const { id_reserva, id_servicio, cantidad } = req.body;

    db.query(
        "SELECT precio FROM servicios WHERE id_servicio = ?",
        [id_servicio],
        (error, resultado) => {

            if (error || resultado.length === 0) {
                console.error(error);
                return res.send("Error: servicio no encontrado");
            }

            const precio = resultado[0].precio;
            const subtotal = precio * cantidad;

            db.query(
                `INSERT INTO detalle_servicio (id_reserva, id_servicio, cantidad, subtotal)
                 VALUES (?, ?, ?, ?)`,
                [id_reserva, id_servicio, cantidad, subtotal],
                (error2) => {

                    if (error2) {
                        console.error(error2);
                        return res.send("Error al registrar el detalle del servicio");
                    }

                    res.redirect("/detalle-servicio");

                }
            );

        }
    );

};


// =================================
// ELIMINAR DETALLE
// =================================

exports.eliminarDetalle = (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM detalle_servicio WHERE id_detalle = ?",
        [id],
        (error) => {

            if (error) {
                console.error(error);
                return res.send("Error al eliminar el detalle");
            }

            res.redirect("/detalle-servicio");

        }
    );

};
