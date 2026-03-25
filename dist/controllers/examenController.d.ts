import type { Request, Response, NextFunction } from 'express';
export default class ExamenController {
    private examenservice;
    index: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    create: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    edit: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    delete: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    form: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=examenController.d.ts.map