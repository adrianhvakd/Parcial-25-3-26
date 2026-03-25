import { Router } from 'express';
import { HolidayController } from '../controllers/holidayController.js';
const router = Router();
const controller = new HolidayController();
router.get('/', controller.index.bind(controller));
router.get('/form', controller.renderForm.bind(controller));
router.get('/form/:id', controller.renderForm.bind(controller));
router.post('/', controller.create.bind(controller));
router.post('/:id', controller.update.bind(controller));
router.post('/:id/official', controller.toggleOfficial.bind(controller));
router.delete('/:id', controller.delete.bind(controller));
export default router;
//# sourceMappingURL=holiday.router.js.map