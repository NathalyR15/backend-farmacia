const { DetalleVenta, Venta, Medicamento } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(DetalleVenta, 'id_detalle_venta', [
  { model: Venta, as: 'venta' },
  { model: Medicamento, as: 'medicamento' }
]);
