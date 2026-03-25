export declare class HolidayService {
    private ensureConnection;
    private get repo();
    findAll(): Promise<any[]>;
    findById(id: string): Promise<any | null>;
    create(data: {
        name: string;
        date: string;
        description?: string;
    }): Promise<any>;
    updateOfficial(id: string, isOfficial: boolean): Promise<any | null>;
    update(id: string, data: {
        name: string;
        date: string;
        description?: string;
    }): Promise<any | null>;
    delete(id: string): Promise<boolean>;
}
//# sourceMappingURL=Holiday.service.d.ts.map