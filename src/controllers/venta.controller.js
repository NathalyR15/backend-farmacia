const { Venta, Cliente, Usuario, DetalleVenta, Medicamento, DetalleMetodoPago, MetodoPago } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(Venta, 'id_venta', [
  { model: Cliente, as: 'cliente' },
  { model: Usuario, as: 'usuario' },
  { model: DetalleVenta, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] },
  { model: DetalleMetodoPago, as: 'detalleMetodosPago', include: [{ model: MetodoPago, as: 'metodoPago' }] }
]);
