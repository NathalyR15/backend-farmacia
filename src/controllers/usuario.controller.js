const bcrypt = require('bcryptjs');
const { Usuario, Rol } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');
const catchAsync = require('../utils/catchAsync');

const base = crudControllerFactory(Usuario, 'id_usuario', [{ model: Rol, as: 'rol' }]);

// Sobreescribimos store y update para hashear la contraseña antes de guardar
const store = catchAsync(async (req, res) => {
  const body = { ...req.body };
  if (body.password) {
    body.password = await bcrypt.hash(body.password, 10);
  }
  const row = await Usuario.create(body);
  res.status(201).json({ ok: true, data: row });
});

const update = catchAsync(async (req, res) => {
  const row = await Usuario.findByPk(req.params.id);
  if (!row) {
    return res.status(404).json({ ok: false, message: 'Registro no encontrado' });
  }
  const body = { ...req.body };
  if (body.password) {
    body.password = await bcrypt.hash(body.password, 10);
  } else {
    delete body.password;
  }
  await row.update(body);
  res.json({ ok: true, data: row });
});

module.exports = { ...base, store, update };
