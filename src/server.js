require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');
require('./models'); // registra los modelos y asociaciones

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Conexion a MySQL establecida correctamente.');

    // Sincroniza los modelos con la base de datos (no destruye datos existentes).
    // Para produccion se recomienda usar el script SQL provisto y desactivar sync.
    await sequelize.sync({ alter: false });

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('No fue posible conectar a la base de datos:', error.message);
    process.exit(1);
  }
}

start();
