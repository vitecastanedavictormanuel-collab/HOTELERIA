const connection = require('../../bd');

// ============================================
// OBTENER TODOS LOS EMPLEADOS
// ============================================
exports.getAll = (req, res) => {
    const query = 'SELECT * FROM empleados ORDER BY nombre ASC';
    connection.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener empleados:', err);
            return res.status(500).json({ error: 'Error al obtener empleados' });
        }
        res.json(results);
    });
};

// ============================================
// OBTENER EMPLEADO POR ID
// ============================================
exports.getById = (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM empleados WHERE id = ?';
    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error('Error al obtener empleado:', err);
            return res.status(500).json({ error: 'Error al obtener empleado' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        res.json(results[0]);
    });
};

// ============================================
// OBTENER EMPLEADOS POR CARGO
// ============================================
exports.getByCargo = (req, res) => {
    const { cargo } = req.params;
    const query = 'SELECT * FROM empleados WHERE cargo = ? ORDER BY nombre ASC';
    connection.query(query, [cargo], (err, results) => {
        if (err) {
            console.error('Error al obtener empleados por cargo:', err);
            return res.status(500).json({ error: 'Error al obtener empleados por cargo' });
        }
        res.json(results);
    });
};

// ============================================
// BUSCAR EMPLEADOS POR NOMBRE
// ============================================
exports.search = (req, res) => {
    const { termino } = req.query;
    if (!termino) {
        return res.status(400).json({ error: 'Se requiere un término de búsqueda' });
    }
    
    const query = 'SELECT * FROM empleados WHERE nombre LIKE ? OR email LIKE ? OR documento LIKE ?';
    connection.query(query, [`%${termino}%`, `%${termino}%`, `%${termino}%`], (err, results) => {
        if (err) {
            console.error('Error al buscar empleados:', err);
            return res.status(500).json({ error: 'Error al buscar empleados' });
        }
        res.json(results);
    });
};

// ============================================
// CREAR NUEVO EMPLEADO
// ============================================
exports.create = (req, res) => {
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

    // Validar campos obligatorios
    if (!nombre || !email || !documento || !cargo) {
        return res.status(400).json({ 
            error: 'Faltan campos obligatorios: nombre, email, documento, cargo' 
        });
    }

    const query = `
        INSERT INTO empleados 
        (nombre, email, telefono, documento, cargo, salario, fecha_contratacion, direccion, estado) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    connection.query(
        query, 
        [
            nombre, 
            email, 
            telefono || null, 
            documento, 
            cargo, 
            salario || null, 
            fecha_contratacion || new Date().toISOString().split('T')[0],
            direccion || null,
            estado || 'activo'
        ], 
        (err, result) => {
            if (err) {
                console.error('Error al crear empleado:', err);
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(400).json({ 
                        error: 'El email o documento ya está registrado' 
                    });
                }
                return res.status(500).json({ error: 'Error al crear empleado' });
            }
            res.status(201).json({ 
                mensaje: 'Empleado creado exitosamente',
                id: result.insertId 
            });
        }
    );
};

// ============================================
// ACTUALIZAR EMPLEADO
// ============================================
exports.update = (req, res) => {
    const { id } = req.params;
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

    // Verificar si el empleado existe
    const checkQuery = 'SELECT id FROM empleados WHERE id = ?';
    connection.query(checkQuery, [id], (err, results) => {
        if (err) {
            console.error('Error al verificar empleado:', err);
            return res.status(500).json({ error: 'Error al verificar empleado' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }

        // Actualizar el empleado
        const updateQuery = `
            UPDATE empleados 
            SET nombre = ?, email = ?, telefono = ?, documento = ?, 
                cargo = ?, salario = ?, fecha_contratacion = ?, 
                direccion = ?, estado = ?
            WHERE id = ?
        `;
        
        connection.query(
            updateQuery,
            [nombre, email, telefono, documento, cargo, salario, fecha_contratacion, direccion, estado, id],
            (err, result) => {
                if (err) {
                    console.error('Error al actualizar empleado:', err);
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(400).json({ 
                            error: 'El email o documento ya está registrado' 
                        });
                    }
                    return res.status(500).json({ error: 'Error al actualizar empleado' });
                }
                res.json({ mensaje: 'Empleado actualizado exitosamente' });
            }
        );
    });
};

// ============================================
// CAMBIAR ESTADO DEL EMPLEADO
// ============================================
exports.cambiarEstado = (req, res) => {
    const { id } = req.params;
    const { estado } = req.body;

    if (!estado || !['activo', 'inactivo'].includes(estado)) {
        return res.status(400).json({ 
            error: 'Estado inválido. Debe ser "activo" o "inactivo"' 
        });
    }

    const query = 'UPDATE empleados SET estado = ? WHERE id = ?';
    connection.query(query, [estado, id], (err, result) => {
        if (err) {
            console.error('Error al cambiar estado:', err);
            return res.status(500).json({ error: 'Error al cambiar estado' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        res.json({ 
            mensaje: `Estado cambiado a "${estado}" exitosamente`,
            estado: estado
        });
    });
};

// ============================================
// ELIMINAR EMPLEADO
// ============================================
exports.delete = (req, res) => {
    const { id } = req.params;

    // Verificar si el empleado existe
    const checkQuery = 'SELECT id FROM empleados WHERE id = ?';
    connection.query(checkQuery, [id], (err, results) => {
        if (err) {
            console.error('Error al verificar empleado:', err);
            return res.status(500).json({ error: 'Error al verificar empleado' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }

        // Eliminar el empleado
        const deleteQuery = 'DELETE FROM empleados WHERE id = ?';
        connection.query(deleteQuery, [id], (err, result) => {
            if (err) {
                console.error('Error al eliminar empleado:', err);
                return res.status(500).json({ error: 'Error al eliminar empleado' });
            }
            res.json({ mensaje: 'Empleado eliminado exitosamente' });
        });
    });
};

// ============================================
// OBTENER ESTADÍSTICAS DE EMPLEADOS
// ============================================
exports.getEstadisticas = (req, res) => {
    const query = `
        SELECT 
            COUNT(*) as total,
            SUM(CASE WHEN estado = 'activo' THEN 1 ELSE 0 END) as activos,
            SUM(CASE WHEN estado = 'inactivo' THEN 1 ELSE 0 END) as inactivos,
            cargo,
            COUNT(*) as cantidad_por_cargo
        FROM empleados
        GROUP BY cargo
    `;
    connection.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener estadísticas:', err);
            return res.status(500).json({ error: 'Error al obtener estadísticas' });
        }
        res.json(results);
    });
};