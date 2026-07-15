const { Proveedor, CasaMedica } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(Proveedor, 'id_proveedor', [
  { model: CasaMedica, as: 'casaMedica' }
]);
