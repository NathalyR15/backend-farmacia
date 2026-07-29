const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Lote = sequelize.define('Lote', {
  id_lote: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fecha_vencimiento: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  fecha_produccion: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  precio_lote: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  estado_lote: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  existencia_lote: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  motivo_baja: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  fecha_baja: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  id_medicamento: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'lotes'
});

module.exports = Lote;
