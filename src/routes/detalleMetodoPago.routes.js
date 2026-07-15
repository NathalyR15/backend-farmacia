const { Router } = require('express');
const detalleMetodoPagoController = require('../controllers/detalleMetodoPago.controller');

const router = Router();

router.get('/', detalleMetodoPagoController.index);
router.get('/:id', detalleMetodoPagoController.show);
router.post('/', detalleMetodoPagoController.store);
router.put('/:id', detalleMetodoPagoController.update);
router.delete('/:id', detalleMetodoPagoController.destroy);

module.exports = router;
