const { CasaMedica } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(CasaMedica, 'id_casa_medica');
