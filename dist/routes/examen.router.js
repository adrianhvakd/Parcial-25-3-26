import express, { Router } from 'express';
import ExamenController from '../controllers/examenController.js';
import { validateDto } from '../middlewares/validate.js';
import { ExamenDto } from '../dto/examen.dto.js';
import { ExamenDtoUpdate } from '../dto/editExamen.dto.js';
const controller = new ExamenController();
const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Examenes
 *   description: Gestión de exámenes
 */
/**
 * @swagger
 * /examen:
 *   get:
 *     summary: Lista todos los exámenes
 *     tags: [Examenes]
 *     responses:
 *       200:
 *         description: Lista de exámenes obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Examen'
 */
router.get('/', controller.index);
/**
 * @swagger
 * /examen/form:
 *   get:
 *     summary: Formulario para crear un examen
 *     tags: [Examenes]
 *     responses:
 *       200:
 *         description: Formulario devuelto correctamente
 */
router.get('/form', controller.form);
/**
 * @swagger
 * /examen/form/{id}:
 *   get:
 *     summary: Formulario para editar un examen
 *     tags: [Examenes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del examen a editar
 *     responses:
 *       200:
 *         description: Examen encontrado
 *       404:
 *         description: Examen no encontrado
 */
router.get('/form/:id', controller.form);
/**
 * @swagger
 * /examen:
 *   post:
 *     summary: Crea un nuevo examen
 *     tags: [Examenes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ExamenInput'
 *     responses:
 *       201:
 *         description: Examen creado exitosamente
 *       400:
 *         description: Error de validación
 */
router.post('/', validateDto(ExamenDto, 'examenes/form'), controller.create);
/**
 * @swagger
 * /examen/{id}:
 *   post:
 *     summary: Edita un examen existente
 *     tags: [Examenes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ExamenInput'
 *     responses:
 *       200:
 *         description: Examen actualizado
 *       400:
 *         description: Error de validación
 */
router.post('/:id', validateDto(ExamenDtoUpdate, 'examenes/form'), controller.edit);
/**
 * @swagger
 * /examen/{id}:
 *   delete:
 *     summary: Elimina un examen
 *     tags: [Examenes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Examen eliminado
 *       500:
 *         description: Error al eliminar
 */
router.delete('/:id', controller.delete);
export default router;
//# sourceMappingURL=examen.router.js.map