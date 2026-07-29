const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'farmacia_dev_secret_change_me';
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';

function firmarToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
}

function verificarToken(token) {
  return jwt.verify(token, SECRET);
}

module.exports = { firmarToken, verificarToken };
