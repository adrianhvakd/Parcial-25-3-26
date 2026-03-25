import { HolidayService } from '../models/Holiday.service.js';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateHolidayDto, UpdateHolidayDto } from '../dto/holiday.dto.js';
const holidayService = new HolidayService();
function emitEvent(io, event, data) {
    io.emit(event, data);
}
export class HolidayController {
    async index(req, res) {
        const holidays = await holidayService.findAll();
        res.render('holidays/index', { holidays });
    }
    async renderForm(req, res) {
        const id = req.params.id;
        let holiday = null;
        if (id) {
            holiday = await holidayService.findById(id);
        }
        res.render('holidays/form', { holiday });
    }
    async create(req, res) {
        const dto = plainToInstance(CreateHolidayDto, req.body);
        const errors = await validate(dto);
        if (errors.length > 0) {
            return res.render('holidays/form', {
                holiday: null,
                errors: errors.map(e => e.constraints ? Object.values(e.constraints).join(', ') : 'Error de validación')
            });
        }
        const holiday = await holidayService.create({
            name: dto.name,
            date: dto.date,
            description: dto.description || ''
        });
        emitEvent(req.io, 'holiday:created', holiday);
        res.redirect('/holidays');
    }
    async update(req, res) {
        const id = req.params.id;
        const dto = plainToInstance(CreateHolidayDto, req.body);
        const errors = await validate(dto);
        if (errors.length > 0) {
            const holiday = await holidayService.findById(id);
            return res.render('holidays/form', {
                holiday,
                errors: errors.map(e => e.constraints ? Object.values(e.constraints).join(', ') : 'Error de validación')
            });
        }
        const holiday = await holidayService.update(id, {
            name: dto.name,
            date: dto.date,
            description: dto.description || ''
        });
        if (holiday) {
            emitEvent(req.io, 'holiday:updated', holiday);
        }
        res.redirect('/holidays');
    }
    async toggleOfficial(req, res) {
        const id = req.params.id;
        const currentHoliday = await holidayService.findById(id);
        const newIsOfficial = !currentHoliday?.isOfficial;
        const holiday = await holidayService.updateOfficial(id, newIsOfficial);
        if (holiday) {
            emitEvent(req.io, 'holiday:completed', holiday);
        }
        res.redirect('/holidays');
    }
    async delete(req, res) {
        const id = req.params.id;
        const success = await holidayService.delete(id);
        if (success) {
            emitEvent(req.io, 'holiday:deleted', { id });
        }
        res.redirect('/holidays');
    }
}
//# sourceMappingURL=holidayController.js.map