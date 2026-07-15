const { Router } = require('express');
const casaMedicaController = require('../controllers/casaMedica.controller');

const router = Router();

router.get('/', casaMedicaController.index);
router.get('/:id', casaMedicaController.show);
router.post('/', casaMedicaController.store);
router.put('/:id', casaMedicaController.update);
router.delete('/:id', casaMedicaController.destroy);

module.exports = router;
