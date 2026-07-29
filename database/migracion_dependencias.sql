-- =========================================================================
-- Migracion: "Dependencias y su inyeccion en proyecto"
-- Agrega las columnas y tablas necesarias para los casos de uso nuevos.
-- Ejecutar contra la base de datos ya existente (farmacia_db):
--   mysql -u root -p farmacia_db < database/migracion_dependencias.sql
-- =========================================================================

USE farmacia_db;

-- 1. Stock minimo por medicamento (alerta de stock bajo)
ALTER TABLE medicamentos
  ADD COLUMN stock_minimo_medicamento INT NOT NULL DEFAULT 10 AFTER existencia_total_medicamento;

-- 2. Dar de baja lotes vencidos/danados
ALTER TABLE lotes
  ADD COLUMN motivo_baja VARCHAR(255) NULL AFTER existencia_lote,
  ADD COLUMN fecha_baja DATE NULL AFTER motivo_baja;

-- 3. Devoluciones (de cliente o hacia proveedor)
CREATE TABLE IF NOT EXISTS devoluciones (
  id_devolucion INT AUTO_INCREMENT PRIMARY KEY,
  tipo_devolucion ENUM('cliente', 'proveedor') NOT NULL,
  fecha_devolucion DATE NOT NULL,
  motivo_devolucion VARCHAR(255) NOT NULL,
  cantidad_devolucion INT NOT NULL DEFAULT 1,
  subtotal_devolucion DECIMAL(12,2) NOT NULL DEFAULT 0,
  estado_devolucion ENUM('pendiente', 'completada', 'cancelada') NOT NULL DEFAULT 'completada',
  id_medicamento INT NOT NULL,
  id_cliente INT NULL,
  id_proveedor INT NULL,
  id_venta INT NULL,
  id_compra INT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_devolucion_medicamento FOREIGN KEY (id_medicamento) REFERENCES medicamentos(id_medicamento),
  CONSTRAINT fk_devolucion_cliente FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
  CONSTRAINT fk_devolucion_proveedor FOREIGN KEY (id_proveedor) REFERENCES proveedores(id_proveedor),
  CONSTRAINT fk_devolucion_venta FOREIGN KEY (id_venta) REFERENCES ventas(id_venta),
  CONSTRAINT fk_devolucion_compra FOREIGN KEY (id_compra) REFERENCES compras(id_compra)
) ENGINE=InnoDB;

-- 4. Configuracion general del sistema (fila unica id=1)
CREATE TABLE IF NOT EXISTS configuraciones (
  id_configuracion INT AUTO_INCREMENT PRIMARY KEY,
  nombre_farmacia VARCHAR(150) NOT NULL DEFAULT 'Mi Farmacia',
  moneda_configuracion VARCHAR(10) NOT NULL DEFAULT 'GTQ',
  dias_alerta_vencimiento INT NOT NULL DEFAULT 30,
  stock_minimo_default INT NOT NULL DEFAULT 10,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO configuraciones (id_configuracion, nombre_farmacia, moneda_configuracion, dias_alerta_vencimiento, stock_minimo_default)
VALUES (1, 'Mi Farmacia', 'GTQ', 30, 10)
ON DUPLICATE KEY UPDATE id_configuracion = id_configuracion;

-- 5. (Login) La tabla usuarios ya existe y ya tiene password hasheado con
--    bcrypt (ver usuario.controller.js). No requiere cambios de esquema.
