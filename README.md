# Hotel La Unión — Sistema de gestión

## ⚠️ Importante — cómo aplicar esta corrección

Reemplaza **toda tu carpeta local del proyecto** por el contenido de este
zip (no copies archivos sueltos a mano), y luego reinicia el servidor.
Los módulos de `clientes`, `habitaciones`, `reservas`, `pagos` y `login`
ya están ajustados a la estructura REAL de tu base `hotellaunion`
(la que exportaste desde phpMyAdmin), no a una genérica inventada.

## 🚀 Cómo levantar el proyecto

1. Instala dependencias (si no lo has hecho):
   ```bash
   npm install
   ```

2. Crea la base de datos ejecutando el script `schema.sql` en tu MySQL local
   (crea la BD, las tablas y un usuario admin de ejemplo):
   ```bash
   mysql -u root -p < schema.sql
   ```

3. Revisa el archivo `.env` y ajusta tus credenciales de MySQL si son
   distintas a las de por defecto (usuario `root`, sin contraseña).

4. Levanta el servidor:
   ```bash
   npm run dev
   ```
   El servidor queda en `http://localhost:3000`.

5. Entra a `http://localhost:3000/login` usando el usuario que ya existe
   en tu tabla `usuarios` (columna `usuario`, no correo). Si no recuerdas
   la contraseña de ese usuario, pídeme el `UPDATE` para resetearla.

## 🗺️ Rutas principales

| Ruta | Descripción |
|---|---|
| `/` | Página pública del hotel |
| `/login` `/logout` | Inicio y cierre de sesión |
| `/clientes` | Listado y gestión de clientes (requiere sesión) |
| `/habitaciones` | Listado y gestión de habitaciones (requiere sesión) |
| `/reservas` | Listado y gestión de reservas (requiere sesión) |
| `/pagos` | Listado y gestión de pagos (requiere sesión) |
| `/api/habitaciones` | API JSON de habitaciones |
| `/api/empleados` | API JSON de empleados |

## 🔧 Qué se corrigió / completó

**Bugs de infraestructura que impedían que el sistema funcionara:**
- `index.js` no configuraba el motor de vistas (`view engine`), por lo que
  ningún `res.render(...)` habría funcionado.
- `index.js` tenía un error de variable (`empleadosRouter` en vez de
  `empleadosRoutes`) que hacía crashear el servidor al arrancar.
- Los controladores de clientes, habitaciones y reservas importaban la base
  de datos desde una ruta inexistente (`../../database/bd`) en vez de
  `../../bd`.
- Esos mismos controladores llamaban a `res.render("clientes/clientes")`,
  etc., pero las vistas están en una carpeta plana (`views/clientes.ejs`),
  no en subcarpetas — se corrigió cada llamada.
- Los routers de clientes y reservas eran "stubs" de prueba que nunca
  llamaban a los controladores reales; se reescribieron para conectarlos.
- El router de habitaciones existente es una API JSON — se creó un router
  web nuevo (`habitaciones.web.routers.js`) para las vistas EJS sin romper
  la API.
- `private/index.html` referenciaba `estilos.css` y `script.js` con rutas
  rotas (el CSS real vive en `public/css/estilos.css`; `script.js` no
  existía).
- `bd.js` usaba una única conexión MySQL en vez de un *pool*: si la conexión
  se caía, había que reiniciar el servidor a mano. Se cambió a
  `mysql.createPool(...)`.

**Carpetas / archivos vacíos que se completaron:**
- `middlewares/authMiddelwares.js` → middleware de sesión (`verificarSesion`,
  `soloAdmin`).
- `models/usuariosModel.js` → CRUD de usuarios para el login.
- `src/controllers/login.controllers.js` → login, logout y registro de
  usuarios (con `bcrypt`).
- `src/routers/login.routers.js` → rutas de login/logout/registro.
- `src/routers/pagos.routers.js` → rutas del módulo de pagos (se creó
  también `src/controllers/pagos.controllers.js`, que no existía).
- `views/clientes.ejs` → listado de clientes.
- Vistas nuevas: `views/login.ejs`, `views/registrar_usuario.ejs`,
  `views/pagos.ejs`, `views/registrar_pago.ejs`.
- `schema.sql` → se agregaron las tablas `usuarios` y `pagos` (no existían,
  pero el login y los pagos las necesitan), más un usuario admin semilla.

**Nota:** no se pudo probar contra un MySQL real en este entorno (no hay
servidor de base de datos disponible aquí), pero se verificó la sintaxis de
todos los archivos y que el servidor Node arranca y carga todas las rutas
sin errores — el único fallo al probarlo aquí es "no encuentra MySQL en
localhost", que es exactamente lo esperado sin una base de datos corriendo.

## 🔄 Segunda ronda de ajustes (contra tu base real)

Al revisar tu export real de phpMyAdmin, se encontraron estas diferencias
con lo que se había asumido inicialmente:

- La tabla `usuarios` usa columna **`usuario`** (no `email`) para el login
  — se corrigió el modelo, el controlador y las vistas de login/registro.
- La tabla `pagos` **no tiene columna `estado`** — se quitó esa columna de
  `pagos.controllers.js` y de las vistas `pagos.ejs` / `registrar_pago.ejs`,
  y se agregó un campo de fecha en el formulario (tu tabla real sí tiene
  `fecha_pago` pero sin valor por defecto).
- `clientes`, `habitaciones`, `reservas` y `empleados` ya coincidían con
  la estructura real, así que no necesitaron cambios adicionales.
- `schema.sql` se reescribió para reflejar exactamente tu base real,
  incluyendo `servicios` y `detalle_servicio` (tablas que existen en tu
  base pero que el sistema todavía no usa en ninguna vista — puedes
  pedir que se agregue esa funcionalidad si la necesitas).

## 🆕 Tercera ronda — módulos que faltaban (tenías 8 tablas, solo 4 módulos)

Se agregaron los módulos que faltaban para cubrir las 8 tablas de tu base:

- **Empleados** (`/empleados`, `/registrar-empleado`) — vista web nueva
  sobre la tabla `empleados` (la API JSON en `/api/empleados` sigue
  funcionando igual).
- **Servicios** (`/servicios`, `/registrar-servicio`) — módulo nuevo
  completo (no existía antes).
- **Detalle de Servicios** (`/detalle-servicio`,
  `/registrar-detalle-servicio`) — módulo nuevo que conecta reservas con
  servicios (la tabla `detalle_servicio`); calcula el subtotal
  automáticamente (precio del servicio × cantidad).
- **Usuarios** (`/usuarios`) — listado de usuarios del sistema, visible
  solo para el rol `admin`. El registro de nuevos usuarios
  (`/registrar-usuario`) ahora también está restringido a `admin`.
- El **panel** (`/panel`) ahora muestra tarjetas para los 8 módulos
  (7 visibles para todos + Usuarios solo para admin).

## 🎨 Cuarta ronda — diseño y logo

- Se agregó tu logo (`public/images/logo.png`) al login, a la barra de
  navegación interna de todos los módulos y a la página pública.
- Se creó `public/css/admin.css` con un diseño consistente (misma
  paleta dorado/oscuro de tu web pública) para el login, el panel, las
  tablas y los formularios de todos los módulos — antes eran HTML plano
  sin estilo.
- Se creó `views/partials/nav.ejs`, una barra de navegación reutilizable
  con el logo, para no repetir el mismo código en cada vista.
- El panel ahora incluye una sección de **"Publicaciones y promociones"**
  con tarjetas visuales (servicios destacados, ofertas de temporada,
  etc.) al momento de ingresar al sistema.
