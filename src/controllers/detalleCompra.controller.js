const { DetalleCompra, Compra, Proveedor, Medicamento } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');
const catchAsync = require('../utils/catchAsync');

const include = [
  { model: Compra, as: 'compra' },
  { model: Proveedor, as: 'proveedor' },
  { model: Medicamento, as: 'medicamento' }
];

const base = crudControllerFactory(DetalleCompra, 'id_detalle_compra', include);

// GET /api/detalle-compras?id_medicamento=&id_proveedor=&id_compra=
// Permite consultar que producto (medicamento) y en que cantidad se compro
// a un proveedor especifico, filtrando por cualquier combinacion de estos
// parametros. Si no se envia ningun filtro, se comporta igual que index().
const index = catchAsync(async (req, res) => {
  const { id_medicamento, id_proveedor, id_compra } = req.query;
  const where = {};
  if (id_medicamento) where.id_medicamento = id_medicamento;
  if (id_proveedor) where.id_proveedor = id_proveedor;
  if (id_compra) where.id_compra = id_compra;

  const rows = await DetalleCompra.findAll({
    where,
    include,
    order: [['id_detalle_compra', 'DESC']]
  });

  res.json({ ok: true, data: rows });
});

module.exports = { ...base, index };
