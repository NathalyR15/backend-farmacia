const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Devolucion = sequelize.define('Devolucion', {
  id_devolucion: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tipo_devolucion: {
    type: DataTypes.ENUM('cliente', 'proveedor'),
    allowNull: false
  },
  fecha_devolucion: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  motivo_devolucion: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  cantidad_devolucion: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1
  },
  subtotal_devolucion: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  estado_devolucion: {
    type: DataTypes.ENUM('pendiente', 'completada', 'cancelada'),
    allowNull: false,
    defaultValue: 'completada'
  },
  id_medicamento: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_cliente: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  id_proveedor: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  id_venta: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  id_compra: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'devoluciones'
});

module.exports = Devolucion;
