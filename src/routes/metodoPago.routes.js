const { Router } = require('express');
const metodoPagoController = require('../controllers/metodoPago.controller');

const router = Router();

router.get('/', metodoPagoController.index);
router.get('/:id', metodoPagoController.show);
router.post('/', metodoPagoController.store);
router.put('/:id', metodoPagoController.update);
router.delete('/:id', metodoPagoController.destroy);

module.exports = router;
