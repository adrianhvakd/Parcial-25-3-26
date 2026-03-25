import { ExamenService } from '../models/Examen.service.js';
export default class ExamenController {
    constructor() {
        this.examenservice = new ExamenService();
        this.index = async (req, res, next) => {
            try {
                const result = await this.examenservice.findAll();
                res.format({
                    html: () => {
                        res.render('examenes/index', {
                            result: result,
                            titulo: 'Lista de Exámenes'
                        });
                    },
                    json: () => {
                        res.json({ success: true, data: result });
                    }
                });
            }
            catch (error) {
                next(error);
            }
        };
        this.create = async (req, res, next) => {
            try {
                const nuevoExamen = await this.examenservice.create(req.body);
                res.format({
                    html: () => res.redirect(303, '/examen'),
                    json: () => res.status(201).json({ success: true, data: nuevoExamen })
                });
            }
            catch (error) {
                res.format({
                    html: () => next(error),
                    json: () => res.status(400).json({
                        success: false,
                        message: error instanceof Error ? error.message : 'Error al crear'
                    })
                });
            }
        };
        this.edit = async (req, res, next) => {
            try {
                const { id } = req.params;
                if (!id || typeof id !== 'string')
                    throw new Error("ID no válido");
                const actualizado = await this.examenservice.update(id, req.body);
                res.format({
                    html: () => res.redirect(303, '/examen'),
                    json: () => res.json({ success: true, data: actualizado })
                });
            }
            catch (error) {
                res.format({
                    html: () => next(error),
                    json: () => res.status(400).json({
                        success: false,
                        message: error instanceof Error ? error.message : 'Error al editar'
                    })
                });
            }
        };
        this.delete = async (req, res, next) => {
            try {
                const { id } = req.params;
                if (!id || typeof id !== 'string')
                    throw new Error("ID no válido");
                await this.examenservice.delete(id);
                res.format({
                    html: () => res.redirect(303, '/examen'),
                    json: () => res.json({ success: true, message: "Examen eliminado" })
                });
            }
            catch (error) {
                res.format({
                    html: () => next(error),
                    json: () => res.status(500).json({
                        success: false,
                        message: "No se pudo eliminar el recurso"
                    })
                });
            }
        };
        this.form = async (req, res, next) => {
            try {
                const { id } = req.params;
                let examen = null;
                let titulo = "Crear Examen";
                if (id && typeof id == 'string') {
                    examen = await this.examenservice.findOne(id);
                    titulo = "Editar Examen";
                }
                res.format({
                    html: () => {
                        res.render('examenes/form', {
                            examen,
                            errors: [],
                            titulo: titulo
                        });
                    },
                    json: () => {
                        if (!examen && id) {
                            return res.status(404).json({ success: false, message: "Examen no encontrado" });
                        }
                        res.json({ success: true, data: examen });
                    }
                });
            }
            catch (error) {
                next(error);
            }
        };
    }
}
//# sourceMappingURL=examenController.js.map