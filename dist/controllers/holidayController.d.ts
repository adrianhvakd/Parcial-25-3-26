import type { Request, Response } from 'express';
export declare class HolidayController {
    index(req: Request, res: Response): Promise<void>;
    renderForm(req: Request, res: Response): Promise<void>;
    create(req: Request, res: Response): Promise<void>;
    update(req: Request, res: Response): Promise<void>;
    toggleOfficial(req: Request, res: Response): Promise<void>;
    delete(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=holidayController.d.ts.map