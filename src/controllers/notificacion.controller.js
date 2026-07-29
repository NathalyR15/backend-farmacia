const { Op, col } = require('sequelize');
const { Lote, Medicamento, Configuracion } = require('../models');
const catchAsync = require('../utils/catchAsync');

// GET /api/notificaciones/resumen
// Combina las alertas de medicamentos por vencer y de stock bajo en un solo
// listado para el icono de campana del header.
exports.resumen = catchAsync(async (req, res) => {
  const [config] = await Configuracion.findOrCreate({
    where: { id_configuracion: 1 },
    defaults: { id_configuracion: 1 }
  });

  const dias = Number(req.query.dias) > 0 ? Number(req.query.dias) : config.dias_alerta_vencimiento;
  const limite = new Date();
  limite.setDate(limite.getDate() + dias);
  const limiteStr = limite.toISOString().slice(0, 10);

  const [porVencer, stockBajo] = await Promise.all([
    Lote.findAll({
      where: {
        estado_lote: true,
        existencia_lote: { [Op.gt]: 0 },
        fecha_vencimiento: { [Op.lte]: limiteStr }
      },
      include: [{ model: Medicamento, as: 'medicamento' }],
      order: [['fecha_vencimiento', 'ASC']],
      limit: 10
    }),
    Medicamento.findAll({
      where: {
        estado_medicamento: true,
        existencia_total_medicamento: { [Op.lte]: col('stock_minimo_medicamento') }
      },
      order: [['existencia_total_medicamento', 'ASC']],
      limit: 10
    })
  ]);

  res.json({
    ok: true,
    data: {
      totalNotificaciones: porVencer.length + stockBajo.length,
      porVencer,
      stockBajo
    }
  });
});
