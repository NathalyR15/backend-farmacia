const { Op } = require('sequelize');
const { Lote, Medicamento } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');
const catchAsync = require('../utils/catchAsync');

const base = crudControllerFactory(Lote, 'id_lote', [
  { model: Medicamento, as: 'medicamento' }
]);

// GET /api/lotes/alertas/por-vencer?dias=30
// Devuelve los lotes activos cuya fecha de vencimiento esta dentro de los
// proximos N dias (30 por defecto), incluyendo los ya vencidos.
const alertaPorVencer = catchAsync(async (req, res) => {
  const dias = Number(req.query.dias) > 0 ? Number(req.query.dias) : 30;
  const limite = new Date();
  limite.setDate(limite.getDate() + dias);
  const limiteStr = limite.toISOString().slice(0, 10);

  const rows = await Lote.findAll({
    where: {
      estado_lote: true,
      existencia_lote: { [Op.gt]: 0 },
      fecha_vencimiento: { [Op.lte]: limiteStr }
    },
    include: [{ model: Medicamento, as: 'medicamento' }],
    order: [['fecha_vencimiento', 'ASC']]
  });

  res.json({ ok: true, data: rows, dias });
});

// PATCH /api/lotes/:id/baja  { motivo }
// Da de baja un lote vencido o danado: lo desactiva, resta su existencia del
// medicamento asociado y deja registro del motivo y la fecha.
const darDeBaja = catchAsync(async (req, res) => {
  const lote = await Lote.findByPk(req.params.id, { include: [{ model: Medicamento, as: 'medicamento' }] });
  if (!lote) {
    return res.status(404).json({ ok: false, message: 'Lote no encontrado' });
  }
  if (!lote.estado_lote) {
    return res.status(400).json({ ok: false, message: 'Este lote ya fue dado de baja' });
  }

  const { motivo } = req.body;
  if (!motivo || !motivo.trim()) {
    return res.status(400).json({ ok: false, message: 'El motivo de la baja es requerido' });
  }

  const existenciaLote = lote.existencia_lote;

  await lote.update({
    estado_lote: false,
    existencia_lote: 0,
    motivo_baja: motivo.trim(),
    fecha_baja: new Date().toISOString().slice(0, 10)
  });

  if (lote.medicamento && existenciaLote > 0) {
    const nuevaExistencia = Math.max(0, lote.medicamento.existencia_total_medicamento - existenciaLote);
    await lote.medicamento.update({ existencia_total_medicamento: nuevaExistencia });
  }

  res.json({ ok: true, message: 'Lote dado de baja correctamente', data: lote });
});

module.exports = { ...base, alertaPorVencer, darDeBaja };
