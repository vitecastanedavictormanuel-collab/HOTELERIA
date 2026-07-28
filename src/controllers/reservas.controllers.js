const db = require("../../bd");


// =================================
// MOSTRAR RESERVAS
// =================================

exports.mostrarReservas = (req, res) => {

    const sql = `

        SELECT

            reservas.id_reserva,
            reservas.id_cliente,
            reservas.id_habitacion,
            reservas.fecha_entrada,
            reservas.fecha_salida,
            reservas.estado,

            clientes.nombres,
            clientes.apellidos,

            habitaciones.numero

        FROM reservas

        LEFT JOIN clientes
            ON reservas.id_cliente =
               clientes.id_cliente

        LEFT JOIN habitaciones
            ON reservas.id_habitacion =
               habitaciones.id_habitacion

        ORDER BY reservas.id_reserva DESC

    `;


    db.query(

        sql,

        (error, resultados) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error al obtener reservas"
                );

            }


            res.render(

                "reservas",

                {
                    reservas: resultados
                }

            );

        }

    );

};


// =================================
// FORMULARIO REGISTRAR RESERVA
// =================================

exports.formularioRegistrar = (req, res) => {

    const sqlClientes =
        "SELECT * FROM clientes";


    const sqlHabitaciones = `

        SELECT *

        FROM habitaciones

        WHERE estado = 'Disponible'

    `;


    db.query(

        sqlClientes,

        (errorClientes, clientes) => {

            if (errorClientes) {

                console.error(errorClientes);

                return res.send(
                    "Error al obtener clientes"
                );

            }


            db.query(

                sqlHabitaciones,

                (errorHabitaciones, habitaciones) => {

                    if (errorHabitaciones) {

                        console.error(
                            errorHabitaciones
                        );

                        return res.send(
                            "Error al obtener habitaciones"
                        );

                    }


                    res.render(

                        "registrar_reservas",

                        {

                            clientes: clientes,

                            habitaciones:
                                habitaciones

                        }

                    );

                }

            );

        }

    );

};


// =================================
// REGISTRAR RESERVA
// =================================

exports.registrarReserva = (req, res) => {

    const {

        id_cliente,
        id_habitacion,
        fecha_entrada,
        fecha_salida,
        estado

    } = req.body;


    const sql = `

        INSERT INTO reservas

        (

            id_cliente,

            id_habitacion,

            fecha_entrada,

            fecha_salida,

            estado

        )

        VALUES (?, ?, ?, ?, ?)

    `;


    db.query(

        sql,

        [

            id_cliente,

            id_habitacion,

            fecha_entrada,

            fecha_salida,

            estado

        ],

        (error) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error al registrar reserva"
                );

            }


            // Cambiar habitación a ocupada

            const sqlHabitacion = `

                UPDATE habitaciones

                SET estado = 'Ocupada'

                WHERE id_habitacion = ?

            `;


            db.query(

                sqlHabitacion,

                [id_habitacion],

                (errorHabitacion) => {

                    if (errorHabitacion) {

                        console.error(
                            errorHabitacion
                        );

                    }


                    res.redirect(
                        "/reservas"
                    );

                }

            );

        }

    );

};


// =================================
// CANCELAR RESERVA
// =================================

exports.cancelarReserva = (req, res) => {

    const idReserva =
        req.params.id;


    const sqlBuscar = `

        SELECT id_habitacion

        FROM reservas

        WHERE id_reserva = ?

    `;


    db.query(

        sqlBuscar,

        [idReserva],

        (error, resultado) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error al buscar reserva"
                );

            }


            if (resultado.length === 0) {

                return res.send(
                    "Reserva no encontrada"
                );

            }


            const idHabitacion =
                resultado[0].id_habitacion;


            const sqlCancelar = `

                UPDATE reservas

                SET estado = 'Cancelada'

                WHERE id_reserva = ?

            `;


            db.query(

                sqlCancelar,

                [idReserva],

                (errorReserva) => {

                    if (errorReserva) {

                        console.error(
                            errorReserva
                        );

                        return res.send(
                            "Error al cancelar reserva"
                        );

                    }


                    const sqlDisponible = `

                        UPDATE habitaciones

                        SET estado = 'Disponible'

                        WHERE id_habitacion = ?

                    `;


                    db.query(

                        sqlDisponible,

                        [idHabitacion],

                        (errorHabitacion) => {

                            if (errorHabitacion) {

                                console.error(
                                    errorHabitacion
                                );

                            }


                            res.redirect(
                                "/reservas"
                            );

                        }

                    );

                }

            );

        }

    );

};