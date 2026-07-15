const catchAsync = require('./catchAsync');

/**
 * Genera un controlador CRUD estandar (index, show, store, update, destroy)
 * para un modelo de Sequelize. Cada controlador de entidad usa esta fabrica
 * y puede sobreescribir o extender lo que necesite (ver controllers/*.js).
 *
 * @param {Model} model - Modelo de Sequelize
 * @param {string} pk - Nombre de la llave primaria (ej. 'id_medicamento')
 * @param {Array} include - Relaciones a incluir por defecto (opcional)
 */
function crudControllerFactory(model, pk, include = []) {
  return {
    index: catchAsync(async (req, res) => {
      const rows = await model.findAll({ include, order: [[pk, 'DESC']] });
      res.json({ ok: true, data: rows });
    }),

    show: catchAsync(async (req, res) => {
      const row = await model.findByPk(req.params.id, { include });
      if (!row) {
        return res.status(404).json({ ok: false, message: 'Registro no encontrado' });
      }
      res.json({ ok: true, data: row });
    }),

    store: catchAsync(async (req, res) => {
      const row = await model.create(req.body);
      res.status(201).json({ ok: true, data: row });
    }),

    update: catchAsync(async (req, res) => {
      const row = await model.findByPk(req.params.id);
      if (!row) {
        return res.status(404).json({ ok: false, message: 'Registro no encontrado' });
      }
      await row.update(req.body);
      res.json({ ok: true, data: row });
    }),

    destroy: catchAsync(async (req, res) => {
      const row = await model.findByPk(req.params.id);
      if (!row) {
        return res.status(404).json({ ok: false, message: 'Registro no encontrado' });
      }
      await row.destroy();
      res.json({ ok: true, message: 'Registro eliminado correctamente' });
    })
  };
}

module.exports = crudControllerFactory;
