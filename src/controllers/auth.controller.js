const bcrypt = require('bcryptjs');
const { Usuario, Rol } = require('../models');
const catchAsync = require('../utils/catchAsync');
const { firmarToken } = require('../utils/jwt');

// POST /api/auth/login
exports.login = catchAsync(async (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ ok: false, message: 'Usuario y contraseña son requeridos.' });
  }

  const row = await Usuario.scope('withPassword').findOne({
    where: { usuario },
    include: [{ model: Rol, as: 'rol' }]
  });

  if (!row || !row.estado_usuario) {
    return res.status(401).json({ ok: false, message: 'Usuario o contraseña incorrectos.' });
  }

  const passwordValida = await bcrypt.compare(password, row.password);
  if (!passwordValida) {
    return res.status(401).json({ ok: false, message: 'Usuario o contraseña incorrectos.' });
  }

  const token = firmarToken({
    id_usuario: row.id_usuario,
    usuario: row.usuario,
    id_rol: row.id_rol
  });

  const data = row.toJSON();
  delete data.password;

  res.json({ ok: true, data: { token, usuario: data } });
});

// GET /api/auth/me (requiere requireAuth)
exports.me = catchAsync(async (req, res) => {
  const row = await Usuario.findByPk(req.usuario.id_usuario, {
    include: [{ model: Rol, as: 'rol' }]
  });
  if (!row) {
    return res.status(404).json({ ok: false, message: 'Usuario no encontrado' });
  }
  res.json({ ok: true, data: row });
});
