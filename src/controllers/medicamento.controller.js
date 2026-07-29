const { Op, col } = require('sequelize');
const { Medicamento, Presentacion } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');
const catchAsync = require('../utils/catchAsync');

const base = crudControllerFactory(Medicamento, 'id_medicamento', [
  { model: Presentacion, as: 'presentacion' }
]);

// GET /api/medicamentos/alertas/stock-bajo
// Devuelve los medicamentos activos cuya existencia total es menor o igual
// a su stock minimo configurado.
const alertaStockBajo = catchAsync(async (req, res) => {
  const rows = await Medicamento.findAll({
    where: {
      estado_medicamento: true,
      existencia_total_medicamento: { [Op.lte]: col('stock_minimo_medicamento') }
    },
    include: [{ model: Presentacion, as: 'presentacion' }],
    order: [['existencia_total_medicamento', 'ASC']]
  });

  res.json({ ok: true, data: rows });
});

module.exports = { ...base, alertaStockBajo };
