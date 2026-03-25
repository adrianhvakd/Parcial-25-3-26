import { Examen } from "../models/Examen.model.js";
export declare class ExamenService {
    private ensureConnection;
    private get repo();
    create(data: Partial<Examen>): Promise<Examen>;
    findAll(): Promise<Examen[]>;
    findOne(id: string): Promise<Examen | null>;
    update(id: string, data: Partial<Examen>): Promise<Examen | null>;
    delete(id: string): Promise<import("typeorm/driver/mongodb/typings.js").DeleteResult>;
}
//# sourceMappingURL=Examen.service.d.ts.map