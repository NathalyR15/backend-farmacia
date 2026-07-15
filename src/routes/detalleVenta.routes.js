const { Router } = require('express');
const detalleVentaController = require('../controllers/detalleVenta.controller');

const router = Router();

router.get('/', detalleVentaController.index);
router.get('/:id', detalleVentaController.show);
router.post('/', detalleVentaController.store);
router.put('/:id', detalleVentaController.update);
router.delete('/:id', detalleVentaController.destroy);

module.exports = router;
