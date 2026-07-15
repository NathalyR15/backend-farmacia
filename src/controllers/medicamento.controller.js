const { Medicamento, Presentacion } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(Medicamento, 'id_medicamento', [
  { model: Presentacion, as: 'presentacion' }
]);
