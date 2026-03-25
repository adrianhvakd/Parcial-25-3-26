import { NotificacionService } from "../models/Notificacion.service.js";
import type { Request, Response, NextFunction } from "express";

const notificacionService = new NotificacionService();
export const getNotificar = () => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const noti = await notificacionService.findAllActive();
        
        if ((req as any).io) {
            (req as any).io.emit('Notificaciones', noti);
        }
            
        if (!res.headersSent) {
            next();
        }
    }
}

export const setNotificar = () => {
    return async (req: Request, res: Response, next: NextFunction) => {
        await notificacionService.create({
            titulo: "Registro",
            fecha: new Date(),
            message: "Se registro un nuevo examen",
            icon: "alert",
            IsActive: true
        });
        
        const lista = await notificacionService.findAllActive();
        if ((req as any).io) {
            (req as any).io.emit("Notificaciones", lista);
        }
        next();
    }
}