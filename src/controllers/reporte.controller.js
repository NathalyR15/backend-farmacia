const { Op, fn, col, literal } = require('sequelize');
const { Venta, DetalleVenta, Medicamento, Compra, Proveedor, DetalleCompra } = require('../models');
const catchAsync = require('../utils/catchAsync');

function rangoFechas(req) {
  const hasta = req.query.hasta || new Date().toISOString().slice(0, 10);
  const desdeDefault = new Date();
  desdeDefault.setDate(desdeDefault.getDate() - 30);
  const desde = req.query.desde || desdeDefault.toISOString().slice(0, 10);
  return { desde, hasta };
}

// GET /api/reportes/ventas-periodo?desde=YYYY-MM-DD&hasta=YYYY-MM-DD
exports.ventasPorPeriodo = catchAsync(async (req, res) => {
  const { desde, hasta } = rangoFechas(req);

  const ventas = await Venta.findAll({
    where: {
      fecha_venta: { [Op.between]: [desde, hasta] },
      estado_venta: 'completada'
    },
    attributes: [
      'fecha_venta',
      [fn('COUNT', col('id_venta')), 'cantidad_ventas'],
      [fn('SUM', col('total_venta')), 'monto_total']
    ],
    group: ['fecha_venta'],
    order: [['fecha_venta', 'ASC']]
  });

  const totalGeneral = ventas.reduce((acc, v) => acc + Number(v.get('monto_total') || 0), 0);

  res.json({ ok: true, data: { desde, hasta, totalGeneral, detalle: ventas } });
});

// GET /api/reportes/medicamentos-mas-vendidos?desde=&hasta=&limite=10
exports.medicamentosMasVendidos = catchAsync(async (req, res) => {
  const { desde, hasta } = rangoFechas(req);
  const limite = Number(req.query.limite) > 0 ? Number(req.query.limite) : 10;

  const rows = await DetalleVenta.findAll({
    attributes: [
      'id_medicamento',
      [fn('SUM', col('cantidad_detalle_venta')), 'total_unidades'],
      [fn('SUM', col('subtotal_detalle_venta')), 'total_monto']
    ],
    include: [
      { model: Medicamento, as: 'medicamento', attributes: ['nombre_medicamento'] },
      {
        model: Venta,
        as: 'venta',
        attributes: [],
        where: { fecha_venta: { [Op.between]: [desde, hasta] }, estado_venta: 'completada' }
      }
    ],
    group: ['id_medicamento', 'medicamento.id_medicamento'],
    order: [[literal('total_unidades'), 'DESC']],
    limit: limite,
    subQuery: false
  });

  res.json({ ok: true, data: { desde, hasta, detalle: rows } });
});

// GET /api/reportes/compras-proveedor?desde=&hasta=
exports.comprasPorProveedor = catchAsync(async (req, res) => {
  const { desde, hasta } = rangoFechas(req);

  const rows = await Compra.findAll({
    attributes: [
      'id_proveedor',
      [fn('COUNT', col('Compra.id_compra')), 'cantidad_compras'],
      [fn('SUM', col('total_compra')), 'total_comprado']
    ],
    where: { fecha_compra: { [Op.between]: [desde, hasta] } },
    include: [{ model: Proveedor, as: 'proveedor', attributes: ['nombre_proveedor'] }],
    group: ['id_proveedor', 'proveedor.id_proveedor'],
    order: [[literal('total_comprado'), 'DESC']]
  });

  res.json({ ok: true, data: { desde, hasta, detalle: rows } });
});
