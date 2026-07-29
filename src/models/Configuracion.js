const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Tabla de configuracion general del sistema. Se maneja como fila unica
// (id_configuracion = 1) que el frontend lee y actualiza desde la pantalla
// de Configuracion (icono de engrane).
const Configuracion = sequelize.define('Configuracion', {
  id_configuracion: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre_farmacia: {
    type: DataTypes.STRING(150),
    allowNull: false,
    defaultValue: 'Mi Farmacia'
  },
  moneda_configuracion: {
    type: DataTypes.STRING(10),
    allowNull: false,
    defaultValue: 'GTQ'
  },
  dias_alerta_vencimiento: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 30
  },
  stock_minimo_default: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 10
  }
}, {
  tableName: 'configuraciones'
});

module.exports = Configuracion;
