const { Router } = require('express');
const devolucionController = require('../controllers/devolucion.controller');

const router = Router();

router.get('/', devolucionController.index);
router.get('/:id', devolucionController.show);
router.post('/', devolucionController.store);
router.put('/:id', devolucionController.update);
router.delete('/:id', devolucionController.destroy);

module.exports = router;
