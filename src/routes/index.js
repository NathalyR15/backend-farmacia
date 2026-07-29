const { Router } = require('express');

const router = Router();

router.use('/auth', require('./auth.routes'));
router.use('/dashboard', require('./dashboard.routes'));
router.use('/reportes', require('./reporte.routes'));
router.use('/devoluciones', require('./devolucion.routes'));
router.use('/configuracion', require('./configuracion.routes'));
router.use('/notificaciones', require('./notificacion.routes'));
router.use('/casas-medicas', require('./casaMedica.routes'));
router.use('/proveedores', require('./proveedor.routes'));
router.use('/presentaciones', require('./presentacion.routes'));
router.use('/medicamentos', require('./medicamento.routes'));
router.use('/lotes', require('./lote.routes'));
router.use('/compras', require('./compra.routes'));
router.use('/detalle-compras', require('./detalleCompra.routes'));
router.use('/roles', require('./rol.routes'));
router.use('/usuarios', require('./usuario.routes'));
router.use('/clientes', require('./cliente.routes'));
router.use('/ventas', require('./venta.routes'));
router.use('/detalle-ventas', require('./detalleVenta.routes'));
router.use('/metodos-pago', require('./metodoPago.routes'));
router.use('/detalle-metodos-pago', require('./detalleMetodoPago.routes'));

module.exports = router;
