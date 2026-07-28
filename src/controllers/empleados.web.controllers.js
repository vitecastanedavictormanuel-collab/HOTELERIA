const db = require("../../bd");


// =================================
// MOSTRAR EMPLEADOS
// =================================

exports.mostrarEmpleados = (req, res) => {

    db.query(
        "SELECT * FROM empleados ORDER BY nombre ASC",
        (error, resultados) => {

            if (error) {
                console.error(error);
                return res.send("Error al obtener empleados");
            }

            res.render("empleados", {
                empleados: resultados
            });

        }
    );

};


// =================================
// FORMULARIO REGISTRAR EMPLEADO
// =================================

exports.formularioRegistrar = (req, res) => {

    res.render("registrar_empleado");

};


// =================================
// REGISTRAR EMPLEADO
// =================================

exports.registrarEmpleado = (req, res) => {

    const {
        nombre,
        email,
        telefono,
        documento,
        cargo,
        salario,
        fecha_contratacion,
        direccion,
        estado
    } = req.body;

    const sql = `
        INSERT INTO empleados
        (nombre, email, telefono, documento, cargo, salario, fecha_contratacion, direccion, estado)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            nombre,
            email,
            telefono || null,
            documento,
            cargo,
            salario || null,
            fecha_contratacion || null,
            direccion || null,
            estado || "activo"
        ],
        (error) => {

            if (error) {
                console.error(error);
                return res.send("Error al registrar empleado (verifica que el email y documento no estén repetidos)");
            }

            res.redirect("/empleados");

        }
    );

};


// =================================
// ELIMINAR EMPLEADO
// =================================

exports.eliminarEmpleado = (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM empleados WHERE id = ?",
        [id],
        (error) => {

            if (error) {
                console.error(error);
                return res.send("Error al eliminar empleado");
            }

            res.redirect("/empleados");

        }
    );

};
