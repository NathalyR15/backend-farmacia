const { Configuracion } = require('../models');
const catchAsync = require('../utils/catchAsync');

// GET /api/configuracion -> siempre trabaja sobre la fila id=1, creandola
// con valores por defecto la primera vez que se solicita.
exports.obtener = catchAsync(async (req, res) => {
  const [config] = await Configuracion.findOrCreate({
    where: { id_configuracion: 1 },
    defaults: { id_configuracion: 1 }
  });
  res.json({ ok: true, data: config });
});

// PUT /api/configuracion
exports.actualizar = catchAsync(async (req, res) => {
  const [config] = await Configuracion.findOrCreate({
    where: { id_configuracion: 1 },
    defaults: { id_configuracion: 1 }
  });
  await config.update(req.body);
  res.json({ ok: true, data: config });
});
