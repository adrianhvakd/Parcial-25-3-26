import { AppDataSource } from "../config/database.config.js";
import { Holiday } from "./Holiday.model.js";
import { ObjectId } from "mongodb";

function toPlain(holiday: Holiday): any {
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
  private async ensureConnection() {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
  }

  private get repo() {
    return AppDataSource.getMongoRepository(Holiday);
  }

  async findAll(): Promise<any[]> {
    await this.ensureConnection();
    const holidays = await this.repo.find({ order: { date: 1 } });
    return holidays.map(toPlain);
  }

  async findById(id: string): Promise<any | null> {
    await this.ensureConnection();
    const holiday = await this.repo.findOne({ where: { _id: new ObjectId(id) } as any });
    return holiday ? toPlain(holiday) : null;
  }

  async create(data: { name: string; date: string; description?: string }): Promise<any> {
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

  async updateOfficial(id: string, isOfficial: boolean): Promise<any | null> {
    await this.ensureConnection();
    const holiday = await this.repo.findOne({ where: { _id: new ObjectId(id) } as any });
    if (!holiday) return null;
    
    holiday.isOfficial = isOfficial;
    const saved = await this.repo.save(holiday);
    return toPlain(saved);
  }

  async update(id: string, data: { name: string; date: string; description?: string }): Promise<any | null> {
    await this.ensureConnection();
    const holiday = await this.repo.findOne({ where: { _id: new ObjectId(id) } as any });
    if (!holiday) return null;
    
    holiday.name = data.name;
    holiday.date = new Date(data.date);
    holiday.description = data.description || '';
    const saved = await this.repo.save(holiday);
    return toPlain(saved);
  }

  async delete(id: string): Promise<boolean> {
    await this.ensureConnection();
    const result = await this.repo.deleteOne({ _id: new ObjectId(id) } as any);
    return result.deletedCount === 1;
  }
}
