const { Router } = require('express');
const ventaController = require('../controllers/venta.controller');

const router = Router();

router.get('/', ventaController.index);
router.get('/:id', ventaController.show);
router.post('/', ventaController.store);
router.put('/:id', ventaController.update);
router.delete('/:id', ventaController.destroy);

module.exports = router;
