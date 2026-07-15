const { Cliente } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(Cliente, 'id_cliente');
