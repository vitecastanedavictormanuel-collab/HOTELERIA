const mysql = require('mysql2');
require('dotenv').config();

// Se usa un POOL de conexiones en vez de una conexión única:
// si una conexión se cae o queda inactiva, el pool abre una nueva
// automáticamente en la siguiente consulta, en vez de tumbar el servidor.
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Verifica que la conexión a la base de datos funcione al iniciar
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Error conectando a la base de datos:', err.message);
        console.error('   Revisa que MySQL esté corriendo y que las variables en .env sean correctas.');
        return;
    }

    console.log(`✅ Conectado a la base de datos "${process.env.DB_NAME}"`);
    connection.release();
});

module.exports = pool;
