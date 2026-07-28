const express = require("express");

const router = express.Router();

// ======================================
// LISTAR HABITACIONES
// ======================================
router.get("/", (req, res) => {
    res.json({
        mensaje: "Lista de habitaciones del Hotel La Unión"
    });
});

// ======================================
// OBTENER UNA HABITACIÓN
// ======================================
router.get("/:id", (req, res) => {
    const id = req.params.id;

    res.json({
        mensaje: "Información de la habitación",
        id: id
    });
});

// ======================================
// REGISTRAR HABITACIÓN
// ======================================
router.post("/", (req, res) => {
    const { numero, tipo, precio, estado } = req.body;

    res.json({
        mensaje: "Habitación registrada correctamente",
        habitacion: {
            numero,
            tipo,
            precio,
            estado
        }
    });
});

// ======================================
// ACTUALIZAR HABITACIÓN
// ======================================
router.put("/:id", (req, res) => {
    const id = req.params.id;

    res.json({
        mensaje: "Habitación actualizada correctamente",
        id: id,
        datos: req.body
    });
});

// ======================================
// ELIMINAR HABITACIÓN
// ======================================
router.delete("/:id", (req, res) => {
    const id = req.params.id;

    res.json({
        mensaje: "Habitación eliminada correctamente",
        id: id
    });
});

module.exports = router;