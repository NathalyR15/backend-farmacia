const { Presentacion } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(Presentacion, 'id_presentacion');
