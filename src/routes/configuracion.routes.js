const { Router } = require('express');
const configuracionController = require('../controllers/configuracion.controller');

const router = Router();

router.get('/', configuracionController.obtener);
router.put('/', configuracionController.actualizar);

module.exports = router;
