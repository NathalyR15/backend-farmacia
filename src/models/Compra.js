const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Compra = sequelize.define('Compra', {
  id_compra: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fecha_compra: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  total_compra: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  estado_compra: {
    type: DataTypes.ENUM('pendiente', 'completada', 'cancelada'),
    allowNull: false,
    defaultValue: 'pendiente'
  },
  id_proveedor: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'compras'
});

module.exports = Compra;
