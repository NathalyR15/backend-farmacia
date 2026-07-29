const { Devolucion, Medicamento, Cliente, Proveedor } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');
const catchAsync = require('../utils/catchAsync');

const include = [
  { model: Medicamento, as: 'medicamento' },
  { model: Cliente, as: 'cliente' },
  { model: Proveedor, as: 'proveedor' }
];

const base = crudControllerFactory(Devolucion, 'id_devolucion', include);

// Al registrar una devolucion, ademas de guardarla, ajustamos la existencia
// del medicamento: si es devolucion de cliente, el producto regresa al
// inventario (+cantidad); si es devolucion hacia el proveedor, sale del
// inventario (-cantidad).
const store = catchAsync(async (req, res) => {
  const body = { ...req.body };
  // El formulario del frontend siempre envia id_cliente/id_proveedor, pero
  // solo uno de los dos aplica segun tipo_devolucion; el otro llega vacio.
  if (body.id_cliente === '' || body.id_cliente === undefined) body.id_cliente = null;
  if (body.id_proveedor === '' || body.id_proveedor === undefined) body.id_proveedor = null;

  const row = await Devolucion.create(body);

  const medicamento = await Medicamento.findByPk(row.id_medicamento);
  if (medicamento) {
    const delta = row.tipo_devolucion === 'cliente' ? row.cantidad_devolucion : -row.cantidad_devolucion;
    const nuevaExistencia = Math.max(0, medicamento.existencia_total_medicamento + delta);
    await medicamento.update({ existencia_total_medicamento: nuevaExistencia });
  }

  const rowConDatos = await Devolucion.findByPk(row.id_devolucion, { include });
  res.status(201).json({ ok: true, data: rowConDatos });
});

module.exports = { ...base, store };
