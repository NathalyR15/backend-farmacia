const { Op, fn, col } = require('sequelize');
const { Venta, Medicamento, Cliente, Compra } = require('../models');
const catchAsync = require('../utils/catchAsync');

// Devuelve el rango de la semana / mes anterior para calcular variaciones porcentuales
function startOfDaysAgo(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
}

exports.resumen = catchAsync(async (req, res) => {
  const [
    totalVentas,
    totalClientes,
    totalMedicamentos,
    ventasCompletadas,
    montoTotalVentas,
    totalCompras
  ] = await Promise.all([
    Venta.count(),
    Cliente.count(),
    Medicamento.count(),
    Venta.count({ where: { estado_venta: 'completada' } }),
    Venta.sum('total_venta'),
    Compra.count()
  ]);

  res.json({
    ok: true,
    data: {
      totalVentas,
      totalClientes,
      totalMedicamentos,
      ventasCompletadas,
      montoTotalVentas: montoTotalVentas || 0,
      totalCompras
    }
  });
});
