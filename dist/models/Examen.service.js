import { AppDataSource } from "../config/database.config.js";
import { Examen } from "../models/Examen.model.js";
import { ObjectId } from "mongodb";
export class ExamenService {
    async ensureConnection() {
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
        }
    }
    get repo() {
        return AppDataSource.getMongoRepository(Examen);
    }
    async create(data) {
        await this.ensureConnection();
        const examen = this.repo.create(data);
        return await this.repo.save(examen);
    }
    async findAll() {
        await this.ensureConnection();
        return await this.repo.find();
    }
    async findOne(id) {
        await this.ensureConnection();
        return await this.repo.findOne({
            where: { _id: new ObjectId(id) }
        });
    }
    async update(id, data) {
        await this.ensureConnection();
        await this.repo.updateOne({ _id: new ObjectId(id) }, { $set: data });
        return await this.findOne(id);
    }
    async delete(id) {
        await this.ensureConnection();
        return await this.repo.deleteOne({ _id: new ObjectId(id) });
    }
}
//# sourceMappingURL=Examen.service.js.map