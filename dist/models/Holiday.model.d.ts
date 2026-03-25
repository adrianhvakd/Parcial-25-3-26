import { ObjectId } from "typeorm";
export declare class Holiday {
    id: ObjectId;
    name: string;
    date: Date;
    description?: string;
    isOfficial: boolean;
    createdAt: Date;
}
//# sourceMappingURL=Holiday.model.d.ts.map