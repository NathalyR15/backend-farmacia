const { Router } = require('express');
const clienteController = require('../controllers/cliente.controller');

const router = Router();

router.get('/', clienteController.index);
router.get('/:id', clienteController.show);
router.post('/', clienteController.store);
router.put('/:id', clienteController.update);
router.delete('/:id', clienteController.destroy);

module.exports = router;
