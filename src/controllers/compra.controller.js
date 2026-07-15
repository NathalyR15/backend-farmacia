const { Compra, Proveedor, DetalleCompra, Medicamento } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(Compra, 'id_compra', [
  { model: Proveedor, as: 'proveedor' },
  { model: DetalleCompra, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] }
]);
