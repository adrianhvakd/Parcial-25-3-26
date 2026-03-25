import { AppDataSource } from "../config/database.config.js";
import { Holiday } from "./Holiday.model.js";
import { ObjectId } from "mongodb";
function toPlain(holiday) {
    return {
        id: holiday.id?.toString(),
        name: holiday.name,
        date: holiday.date,
        description: holiday.description,
        isOfficial: holiday.isOfficial,
        createdAt: holiday.createdAt
    };
}
export class HolidayService {
    async ensureConnection() {
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
        }
    }
    get repo() {
        return AppDataSource.getMongoRepository(Holiday);
    }
    async findAll() {
        await this.ensureConnection();
        const holidays = await this.repo.find({ order: { date: 1 } });
        return holidays.map(toPlain);
    }
    async findById(id) {
        await this.ensureConnection();
        const holiday = await this.repo.findOne({ where: { _id: new ObjectId(id) } });
        return holiday ? toPlain(holiday) : null;
    }
    async create(data) {
        await this.ensureConnection();
        const holiday = this.repo.create({
            name: data.name,
            date: new Date(data.date),
            description: data.description || '',
            isOfficial: false,
        });
        const saved = await this.repo.save(holiday);
        return toPlain(saved);
    }
    async updateOfficial(id, isOfficial) {
        await this.ensureConnection();
        const holiday = await this.repo.findOne({ where: { _id: new ObjectId(id) } });
        if (!holiday)
            return null;
        holiday.isOfficial = isOfficial;
        const saved = await this.repo.save(holiday);
        return toPlain(saved);
    }
    async update(id, data) {
        await this.ensureConnection();
        const holiday = await this.repo.findOne({ where: { _id: new ObjectId(id) } });
        if (!holiday)
            return null;
        holiday.name = data.name;
        holiday.date = new Date(data.date);
        holiday.description = data.description || '';
        const saved = await this.repo.save(holiday);
        return toPlain(saved);
    }
    async delete(id) {
        await this.ensureConnection();
        const result = await this.repo.deleteOne({ _id: new ObjectId(id) });
        return result.deletedCount === 1;
    }
}
//# sourceMappingURL=Holiday.service.js.map