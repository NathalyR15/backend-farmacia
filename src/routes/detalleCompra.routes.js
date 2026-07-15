const { Router } = require('express');
const detalleCompraController = require('../controllers/detalleCompra.controller');

const router = Router();

router.get('/', detalleCompraController.index);
router.get('/:id', detalleCompraController.show);
router.post('/', detalleCompraController.store);
router.put('/:id', detalleCompraController.update);
router.delete('/:id', detalleCompraController.destroy);

module.exports = router;
