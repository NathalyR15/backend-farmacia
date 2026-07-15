# Farmacia Backend — API REST (Node.js + Express + Sequelize + MySQL)

Arquitectura **MVC**:

```
src/
├── config/
│   └── database.js          # Conexión Sequelize a MySQL
├── models/                  # Modelos (14 entidades) + asociaciones
├── controllers/             # Lógica de negocio por entidad
├── routes/                  # Endpoints REST por entidad
├── utils/
│   ├── catchAsync.js
│   └── crudControllerFactory.js
├── app.js                   # Configuración de Express (middlewares, rutas)
└── server.js                # Punto de entrada (conexión BD + arranque servidor)
```

## 1. Requisitos
- Node.js 22+
- MySQL 8+ (o MariaDB compatible)

## 2. Instalación

```bash
cd backend
npm install
cp .env.example .env
```

Edita `.env` con tus credenciales de MySQL:

```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=farmacia_db
DB_USER=root
DB_PASSWORD=tu_password
PORT=4000
FRONTEND_URL=http://localhost:5173
```

## 3. Base de datos

Puedes crear la base de datos de dos formas:

**Opción A (recomendada): usar el script SQL provisto**
```bash
mysql -u root -p < ../database/pharmacy_db.sql
```

**Opción B: dejar que Sequelize la sincronice**
El `server.js` ya llama a `sequelize.sync()`. Si usas esta opción, crea antes la base vacía:
```sql
CREATE DATABASE farmacia_db CHARACTER SET utf8mb4;
```

## 4. Ejecutar

```bash
npm run dev     # con --watch (recarga automática)
npm start       # modo normal
```

El servidor corre en `http://localhost:4000`. Todos los endpoints están bajo el prefijo `/api`.

## 5. Endpoints disponibles

Cada entidad expone un CRUD estándar (`GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id`):

| Recurso | Endpoint base |
|---|---|
| Dashboard (resumen) | `/api/dashboard/resumen` |
| Casas médicas | `/api/casas-medicas` |
| Proveedores | `/api/proveedores` |
| Presentaciones | `/api/presentaciones` |
| Medicamentos | `/api/medicamentos` |
| Lotes | `/api/lotes` |
| Compras | `/api/compras` |
| Detalle de compras | `/api/detalle-compras` |
| Roles | `/api/roles` |
| Usuarios | `/api/usuarios` |
| Clientes | `/api/clientes` |
| Ventas | `/api/ventas` |
| Detalle de ventas | `/api/detalle-ventas` |
| Métodos de pago | `/api/metodos-pago` |
| Detalle métodos de pago | `/api/detalle-metodos-pago` |

## 6. Notas de diseño

- Todas las relaciones son **1:M** (herencia de llaves foráneas), tal como se definió en el diagrama.
- El usuario maneja contraseña con hash `bcryptjs` (se aplica automáticamente en `store`/`update` de Usuario).
- Se agregaron 3 llaves foráneas no explícitas en las capturas del diagrama, necesarias para cerrar las relaciones 1:M: `id_compra` en `DetalleCompra`, `id_presentacion` en `Medicamento`, e `id_venta` / `id_metodo_pago` en `DetalleMetodosPago`.
