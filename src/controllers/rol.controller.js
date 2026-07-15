const { Rol } = require('../models');
const crudControllerFactory = require('../utils/crudControllerFactory');

module.exports = crudControllerFactory(Rol, 'id_rol');
