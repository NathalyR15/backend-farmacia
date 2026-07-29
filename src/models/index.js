const sequelize = require('../config/database');

const CasaMedica = require('./CasaMedica');
const Proveedor = require('./Proveedor');
const Compra = require('./Compra');
const DetalleCompra = require('./DetalleCompra');
const Presentacion = require('./Presentacion');
const Medicamento = require('./Medicamento');
const Lote = require('./Lote');
const Rol = require('./Rol');
const Usuario = require('./Usuario');
const Cliente = require('./Cliente');
const Venta = require('./Venta');
const DetalleVenta = require('./DetalleVenta');
const MetodoPago = require('./MetodoPago');
const DetalleMetodoPago = require('./DetalleMetodoPago');
const Devolucion = require('./Devolucion');
const Configuracion = require('./Configuracion');

/* =======================================================
 * ASOCIACIONES (todas 1:M, siguiendo el diagrama relacional)
 * ======================================================= */

// CasaMedica 1:M Proveedor
CasaMedica.hasMany(Proveedor, { foreignKey: 'id_casa_medica', as: 'proveedores' });
Proveedor.belongsTo(CasaMedica, { foreignKey: 'id_casa_medica', as: 'casaMedica' });

// Proveedor 1:M Compra
Proveedor.hasMany(Compra, { foreignKey: 'id_proveedor', as: 'compras' });
Compra.belongsTo(Proveedor, { foreignKey: 'id_proveedor', as: 'proveedor' });

// Proveedor 1:M DetalleCompra
Proveedor.hasMany(DetalleCompra, { foreignKey: 'id_proveedor', as: 'detalleCompras' });
DetalleCompra.belongsTo(Proveedor, { foreignKey: 'id_proveedor', as: 'proveedor' });

// Compra 1:M DetalleCompra
Compra.hasMany(DetalleCompra, { foreignKey: 'id_compra', as: 'detalles' });
DetalleCompra.belongsTo(Compra, { foreignKey: 'id_compra', as: 'compra' });

// Presentacion 1:M Medicamento
Presentacion.hasMany(Medicamento, { foreignKey: 'id_presentacion', as: 'medicamentos' });
Medicamento.belongsTo(Presentacion, { foreignKey: 'id_presentacion', as: 'presentacion' });

// Medicamento 1:M Lote
Medicamento.hasMany(Lote, { foreignKey: 'id_medicamento', as: 'lotes' });
Lote.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Medicamento 1:M DetalleCompra
Medicamento.hasMany(DetalleCompra, { foreignKey: 'id_medicamento', as: 'detalleCompras' });
DetalleCompra.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Medicamento 1:M DetalleVenta
Medicamento.hasMany(DetalleVenta, { foreignKey: 'id_medicamento', as: 'detalleVentas' });
DetalleVenta.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Rol 1:M Usuario
Rol.hasMany(Usuario, { foreignKey: 'id_rol', as: 'usuarios' });
Usuario.belongsTo(Rol, { foreignKey: 'id_rol', as: 'rol' });

// Usuario 1:M Venta
Usuario.hasMany(Venta, { foreignKey: 'id_usuario', as: 'ventas' });
Venta.belongsTo(Usuario, { foreignKey: 'id_usuario', as: 'usuario' });

// Cliente 1:M Venta
Cliente.hasMany(Venta, { foreignKey: 'id_cliente', as: 'ventas' });
Venta.belongsTo(Cliente, { foreignKey: 'id_cliente', as: 'cliente' });

// Venta 1:M DetalleVenta
Venta.hasMany(DetalleVenta, { foreignKey: 'id_venta', as: 'detalles' });
DetalleVenta.belongsTo(Venta, { foreignKey: 'id_venta', as: 'venta' });

// Venta 1:M DetalleMetodoPago
Venta.hasMany(DetalleMetodoPago, { foreignKey: 'id_venta', as: 'detalleMetodosPago' });
DetalleMetodoPago.belongsTo(Venta, { foreignKey: 'id_venta', as: 'venta' });

// MetodoPago 1:M DetalleMetodoPago
MetodoPago.hasMany(DetalleMetodoPago, { foreignKey: 'id_metodo_pago', as: 'detalles' });
DetalleMetodoPago.belongsTo(MetodoPago, { foreignKey: 'id_metodo_pago', as: 'metodoPago' });

// Medicamento 1:M Devolucion
Medicamento.hasMany(Devolucion, { foreignKey: 'id_medicamento', as: 'devoluciones' });
Devolucion.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Cliente 1:M Devolucion (devoluciones de cliente)
Cliente.hasMany(Devolucion, { foreignKey: 'id_cliente', as: 'devoluciones' });
Devolucion.belongsTo(Cliente, { foreignKey: 'id_cliente', as: 'cliente' });

// Proveedor 1:M Devolucion (devoluciones hacia proveedor)
Proveedor.hasMany(Devolucion, { foreignKey: 'id_proveedor', as: 'devoluciones' });
Devolucion.belongsTo(Proveedor, { foreignKey: 'id_proveedor', as: 'proveedor' });

// Venta 1:M Devolucion (opcional, cuando la devolucion viene de una venta)
Venta.hasMany(Devolucion, { foreignKey: 'id_venta', as: 'devoluciones' });
Devolucion.belongsTo(Venta, { foreignKey: 'id_venta', as: 'venta' });

// Compra 1:M Devolucion (opcional, cuando la devolucion va hacia una compra)
Compra.hasMany(Devolucion, { foreignKey: 'id_compra', as: 'devoluciones' });
Devolucion.belongsTo(Compra, { foreignKey: 'id_compra', as: 'compra' });

module.exports = {
  sequelize,
  CasaMedica,
  Proveedor,
  Compra,
  DetalleCompra,
  Presentacion,
  Medicamento,
  Lote,
  Rol,
  Usuario,
  Cliente,
  Venta,
  DetalleVenta,
  MetodoPago,
  DetalleMetodoPago,
  Devolucion,
  Configuracion
};
