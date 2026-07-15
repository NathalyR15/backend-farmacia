const { DetalleMetodoPago, Venta, MetodoPago } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(DetalleMetodoPago, 'id_detalle_metodos_pago', [
  { model: Venta, as: 'venta' },
  { model: MetodoPago, as: 'metodoPago' }
]);
