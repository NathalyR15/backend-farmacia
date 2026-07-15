const { Lote, Medicamento } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(Lote, 'id_lote', [
  { model: Medicamento, as: 'medicamento' }
]);
