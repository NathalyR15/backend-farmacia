const { Cliente, Venta, DetalleVenta, Medicamento } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');
const catchAsync = require('../utils/catchAsync');

const base = crudControllerFactory(Cliente, 'id_cliente');

// GET /api/clientes/:id/historial
// Historial de compras (ventas) realizadas por un cliente especifico,
// con el detalle de los medicamentos comprados en cada una.
const historial = catchAsync(async (req, res) => {
  const cliente = await Cliente.findByPk(req.params.id);
  if (!cliente) {
    return res.status(404).json({ ok: false, message: 'Cliente no encontrado' });
  }

  const ventas = await Venta.findAll({
    where: { id_cliente: req.params.id },
    include: [{ model: DetalleVenta, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] }],
    order: [['fecha_venta', 'DESC']]
  });

  const totalComprado = ventas
    .filter((v) => v.estado_venta === 'completada')
    .reduce((acc, v) => acc + Number(v.total_venta), 0);

  res.json({ ok: true, data: { cliente, totalComprado, ventas } });
});

module.exports = { ...base, historial };
