const { Router } = require('express');
const loteController = require('../controllers/lote.controller');

const router = Router();

router.get('/', loteController.index);
router.get('/:id', loteController.show);
router.post('/', loteController.store);
router.put('/:id', loteController.update);
router.delete('/:id', loteController.destroy);

module.exports = router;
