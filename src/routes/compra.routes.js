const { Router } = require('express');
const compraController = require('../controllers/compra.controller');

const router = Router();

router.get('/', compraController.index);
router.get('/:id', compraController.show);
router.post('/', compraController.store);
router.put('/:id', compraController.update);
router.delete('/:id', compraController.destroy);

module.exports = router;
