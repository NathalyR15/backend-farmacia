const { Router } = require('express');
const usuarioController = require('../controllers/usuario.controller');

const router = Router();

router.get('/', usuarioController.index);
router.get('/:id', usuarioController.show);
router.post('/', usuarioController.store);
router.put('/:id', usuarioController.update);
router.delete('/:id', usuarioController.destroy);

module.exports = router;
