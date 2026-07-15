const { Router } = require('express');
const rolController = require('../controllers/rol.controller');

const router = Router();

router.get('/', rolController.index);
router.get('/:id', rolController.show);
router.post('/', rolController.store);
router.put('/:id', rolController.update);
router.delete('/:id', rolController.destroy);

module.exports = router;
