const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

// Verifica la conexión a la base de datos al arrancar
require('./bd');

const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// MOTOR DE VISTAS (EJS)
// ============================================

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ============================================
// MIDDLEWARE
// ============================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: process.env.SESSION_SECRET || 'mi_secreto',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// Deja disponible el usuario logueado en todas las vistas
app.use((req, res, next) => {
    res.locals.usuario = req.session.usuario || null;
    next();
});

// ============================================
// IMPORTAR RUTAS
// ============================================

console.log('\n📂 Cargando rutas...\n');

// --- Rutas web (vistas EJS, requieren sesión) ---
const loginRouter = require('./src/routers/login.routers');
const clientesRoutes = require('./src/routers/clientes.routers');
const habitacionesWebRoutes = require('./src/routers/habitaciones.web.routers');
const reservasRoutes = require('./src/routers/reservas.routers');
const pagosRoutes = require('./src/routers/pagos.routers');
const empleadosWebRoutes = require('./src/routers/empleados.web.routers');
const serviciosRoutes = require('./src/routers/servicios.routers');
const detalleServicioRoutes = require('./src/routers/detalleServicio.routers');

// --- Rutas API JSON (para consumo externo / mobile / SPA) ---
const habitacionesApiRoutes = require('./src/routers/habitaciones.routers');
const empleadosRoutes = require('./src/routers/empleados.routers');

// Usar las rutas web
app.use('/', loginRouter);
console.log('✅ Login router cargado');

app.use('/', clientesRoutes);
console.log('✅ Clientes router cargado');

app.use('/', habitacionesWebRoutes);
console.log('✅ Habitaciones (web) router cargado');

app.use('/', reservasRoutes);
console.log('✅ Reservas router cargado');

app.use('/', pagosRoutes);
console.log('✅ Pagos router cargado');

app.use('/', empleadosWebRoutes);
console.log('✅ Empleados (web) router cargado');

app.use('/', serviciosRoutes);
console.log('✅ Servicios router cargado');

app.use('/', detalleServicioRoutes);
console.log('✅ Detalle de servicios router cargado');

// Usar las rutas API
app.use('/api/habitaciones', habitacionesApiRoutes);
console.log('✅ Habitaciones (API) router cargado');

app.use('/api/empleados', empleadosRoutes);
console.log('✅ Empleados router cargado');

// ============================================
// RUTA PRINCIPAL (página pública del hotel)
// ============================================

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'private', 'index.html'));
});

app.get('/api/status', (req, res) => {
    res.json({
        mensaje: '🏨 Sistema Hotel La Unión',
        version: '1.0.0',
        estado: 'Funcionando correctamente',
        endpoints: {
            clientes: '/clientes',
            habitaciones: '/habitaciones',
            login: '/login',
            reservas: '/reservas',
            pagos: '/pagos',
            api_habitaciones: '/api/habitaciones',
            api_empleados: '/api/empleados'
        }
    });
});

// ============================================
// MANEJO DE ERRORES 404
// ============================================

app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        path: req.originalUrl,
        metodo: req.method
    });
});

// ============================================
// INICIAR SERVIDOR
// ============================================

app.listen(PORT, () => {
    console.log('\n====================================');
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
    console.log('====================================\n');
});
