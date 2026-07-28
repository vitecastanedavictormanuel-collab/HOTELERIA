const db = require("../../bd");


// =================================
// MOSTRAR PAGOS
// =================================

exports.mostrarPagos = (req, res) => {

    const sql = `

        SELECT

            pagos.id_pago,
            pagos.id_reserva,
            pagos.monto,
            pagos.metodo_pago,
            pagos.fecha_pago,

            clientes.nombres,
            clientes.apellidos

        FROM pagos

        LEFT JOIN reservas
            ON pagos.id_reserva = reservas.id_reserva

        LEFT JOIN clientes
            ON reservas.id_cliente = clientes.id_cliente

        ORDER BY pagos.id_pago DESC

    `;

    db.query(sql, (error, resultados) => {

        if (error) {
            console.error(error);
            return res.send("Error al obtener pagos");
        }

        res.render("pagos", {
            pagos: resultados
        });

    });

};


// =================================
// FORMULARIO REGISTRAR PAGO
// =================================

exports.formularioRegistrar = (req, res) => {

    const sqlReservas = `

        SELECT

            reservas.id_reserva,
            reservas.fecha_entrada,
            reservas.fecha_salida,

            clientes.nombres,
            clientes.apellidos

        FROM reservas

        LEFT JOIN clientes
            ON reservas.id_cliente = clientes.id_cliente

        WHERE reservas.estado != 'Cancelada'

    `;

    db.query(sqlReservas, (error, reservas) => {

        if (error) {
            console.error(error);
            return res.send("Error al obtener reservas");
        }

        res.render("registrar_pago", {
            reservas: reservas
        });

    });

};


// =================================
// REGISTRAR PAGO
// =================================

exports.registrarPago = (req, res) => {

    const {
        id_reserva,
        monto,
        metodo_pago,
        fecha_pago
    } = req.body;

    const sql = `

        INSERT INTO pagos

        (
            id_reserva,
            monto,
            metodo_pago,
            fecha_pago
        )

        VALUES (?, ?, ?, ?)

    `;

    db.query(

        sql,

        [
            id_reserva,
            monto,
            metodo_pago,
            fecha_pago || new Date().toISOString().split("T")[0]
        ],

        (error) => {

            if (error) {
                console.error(error);
                return res.send("Error al registrar pago");
            }

            res.redirect("/pagos");

        }

    );

};


// =================================
// ELIMINAR PAGO
// =================================

exports.eliminarPago = (req, res) => {

    const id = req.params.id;

    db.query(

        "DELETE FROM pagos WHERE id_pago = ?",

        [id],

        (error) => {

            if (error) {
                console.error(error);
                return res.send("Error al eliminar pago");
            }

            res.redirect("/pagos");

        }

    );

};
