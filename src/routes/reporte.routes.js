const { Router } = require('express');
const reporteController = require('../controllers/reporte.controller');

const router = Router();

router.get('/ventas-periodo', reporteController.ventasPorPeriodo);
router.get('/medicamentos-mas-vendidos', reporteController.medicamentosMasVendidos);
router.get('/compras-proveedor', reporteController.comprasPorProveedor);

module.exports = router;
