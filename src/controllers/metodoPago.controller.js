const { MetodoPago } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(MetodoPago, 'id_metodo_pago');
