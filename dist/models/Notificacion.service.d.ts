import { Notificacion } from "./Notificacion.model.js";
export declare class NotificacionService {
    private ensureConnection;
    private get repo();
    create(data: Partial<Notificacion>): Promise<{
        result: Notificacion;
    }>;
    findAllActive(): Promise<Notificacion[]>;
    findOne(id: string): Promise<Notificacion | null>;
    update(id: string, data: Partial<Notificacion>): Promise<Notificacion | null>;
    delete(id: string): Promise<import("typeorm/driver/mongodb/typings.js").DeleteResult>;
}
//# sourceMappingURL=Notificacion.service.d.ts.map