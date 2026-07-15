const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleMetodoPago = sequelize.define('DetalleMetodoPago', {
  id_detalle_metodos_pago: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cantidad_detalle_metodos_pago: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  estado_detalle_metodos_pago: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  id_venta: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_metodo_pago: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'detalle_metodos_pago'
});

module.exports = DetalleMetodoPago;
