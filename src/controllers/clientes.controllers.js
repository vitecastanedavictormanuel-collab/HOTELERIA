const db = require("../../bd");


// =================================
// MOSTRAR CLIENTES
// =================================

exports.mostrarClientes = (req, res) => {

    db.query(
        "SELECT * FROM clientes",

        (error, resultados) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error en la base de datos"
                );
            }

            res.render(
                "clientes",
                {
                    clientes: resultados
                }
            );

        }
    );

};


// =================================
// FORMULARIO REGISTRAR
// =================================

exports.formularioRegistrar = (req, res) => {

    res.render(
        "registrar_cliente"
    );

};


// =================================
// REGISTRAR CLIENTE
// =================================

exports.registrarCliente = (req, res) => {

    const {

        nombres,
        apellidos,
        dni,
        telefono,
        correo

    } = req.body;


    const sql = `

        INSERT INTO clientes

        (
            nombres,
            apellidos,
            dni,
            telefono,
            correo
        )

        VALUES (?, ?, ?, ?, ?)

    `;


    db.query(

        sql,

        [
            nombres,
            apellidos,
            dni,
            telefono,
            correo
        ],

        (error) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error al registrar cliente"
                );

            }

            res.redirect(
                "/clientes"
            );

        }

    );

};


// =================================
// ELIMINAR CLIENTE
// =================================

exports.eliminarCliente = (req, res) => {

    const id =
        req.params.id;


    db.query(

        "DELETE FROM clientes WHERE id_cliente = ?",

        [id],

        (error) => {

            if (error) {

                console.error(error);

                return res.send(
                    "Error al eliminar cliente"
                );

            }

            res.redirect(
                "/clientes"
            );

        }

    );

};