const { Router } = require('express');
const medicamentoController = require('../controllers/medicamento.controller');

const router = Router();

router.get('/', medicamentoController.index);
router.get('/:id', medicamentoController.show);
router.post('/', medicamentoController.store);
router.put('/:id', medicamentoController.update);
router.delete('/:id', medicamentoController.destroy);

module.exports = router;
