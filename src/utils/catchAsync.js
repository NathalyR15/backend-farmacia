// Envuelve controladores async para propagar errores al middleware de errores de Express
module.exports = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
