const { Router } = require('express');
const presentacionController = require('../controllers/presentacion.controller');

const router = Router();

router.get('/', presentacionController.index);
router.get('/:id', presentacionController.show);
router.post('/', presentacionController.store);
router.put('/:id', presentacionController.update);
router.delete('/:id', presentacionController.destroy);

module.exports = router;
