const { DetalleCompra, Compra, Proveedor, Medicamento } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(DetalleCompra, 'id_detalle_compra', [
  { model: Compra, as: 'compra' },
  { model: Proveedor, as: 'proveedor' },
  { model: Medicamento, as: 'medicamento' }
]);
