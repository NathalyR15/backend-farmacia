const { verificarToken } = require('../utils/jwt');

// Verifica el header Authorization: Bearer <token>. Si es valido, agrega
// req.usuario con el payload del token (id_usuario, usuario, id_rol).
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ ok: false, message: 'No autenticado. Token no proporcionado.' });
  }

  try {
    req.usuario = verificarToken(token);
    next();
  } catch (err) {
    return res.status(401).json({ ok: false, message: 'Token invalido o expirado.' });
  }
}

module.exports = { requireAuth };
