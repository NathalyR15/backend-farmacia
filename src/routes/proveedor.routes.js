const { Router } = require('express');
const proveedorController = require('../controllers/proveedor.controller');

const router = Router();

router.get('/', proveedorController.index);
router.get('/:id', proveedorController.show);
router.post('/', proveedorController.store);
router.put('/:id', proveedorController.update);
router.delete('/:id', proveedorController.destroy);

module.exports = router;
