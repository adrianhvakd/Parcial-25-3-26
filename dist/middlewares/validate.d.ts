import type { Request, Response, NextFunction } from 'express';
export declare const validateDto: (dtoclass: any, viewPath: string) => (req: Request, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;
//# sourceMappingURL=validate.d.ts.map