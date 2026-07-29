const { Router } = require('express');
const notificacionController = require('../controllers/notificacion.controller');

const router = Router();

router.get('/resumen', notificacionController.resumen);

module.exports = router;
