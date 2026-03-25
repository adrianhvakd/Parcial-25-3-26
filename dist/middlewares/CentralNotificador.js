import { NotificacionService } from "../models/Notificacion.service.js";
const notificacionService = new NotificacionService();
export const getNotificar = () => {
    return async (req, res, next) => {
        const noti = await notificacionService.findAllActive();
        if (req.io) {
            req.io.emit('Notificaciones', noti);
        }
        if (!res.headersSent) {
            next();
        }
    };
};
export const setNotificar = () => {
    return async (req, res, next) => {
        await notificacionService.create({
            titulo: "Registro",
            fecha: new Date(),
            message: "Se registro un nuevo examen",
            icon: "alert",
            IsActive: true
        });
        const lista = await notificacionService.findAllActive();
        if (req.io) {
            req.io.emit("Notificaciones", lista);
        }
        next();
    };
};
//# sourceMappingURL=CentralNotificador.js.map