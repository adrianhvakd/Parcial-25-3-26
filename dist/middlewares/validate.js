import { plainToInstance } from "class-transformer";
import { validate } from 'class-validator';
export const validateDto = (dtoclass, viewPath) => {
    return async (req, res, next) => {
        const dtoObject = plainToInstance(dtoclass, req.body);
        const errors = await validate(dtoObject);
        if (errors.length > 0) {
            const errorMessages = errors.flatMap(e => Object.values(e.constraints || {}));
            if (req.accepts('html')) {
                return res.status(400).render(viewPath, {
                    errors: errorMessages,
                    examen: { ...req.body, id: req.params.id }
                });
            }
            return res.status(400).json({ message: "Error en la validación", errors: errorMessages });
        }
        req.body = dtoObject;
        next();
    };
};
//# sourceMappingURL=validate.js.map