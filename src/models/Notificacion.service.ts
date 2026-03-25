import { Equal, MoreThan } from "typeorm";
import { AppDataSource } from "../config/database.config.js";
import { Notificacion } from "./Notificacion.model.js";
import { ObjectId } from "mongodb";

export class NotificacionService {

    private async ensureConnection() {
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
        }
    }

    private get repo() {
        return AppDataSource.getMongoRepository(Notificacion);
    }

    async create(data: Partial<Notificacion>) {
        await this.ensureConnection();
        const notificacion = this.repo.create(data);
        const result = await this.repo.save(notificacion);
        return { result };
    }

    async findAllActive() {
        await this.ensureConnection();
        return await this.repo.find({where: {
            IsActive: true
        }});
    }

    async findOne(id: string) {
        await this.ensureConnection();
        return await this.repo.findOne({ 
            where: { _id: new ObjectId(id) } 
        } as any);
    }

    async update(id: string, data: Partial<Notificacion>) {
        await this.ensureConnection();
        await this.repo.updateOne(
            { _id: new ObjectId(id) }, 
            { $set: data }
        );
        return await this.findOne(id);
    }

    async delete(id: string) {
        await this.ensureConnection();
        return await this.repo.deleteOne({ _id: new ObjectId(id) } as any);
    }
}