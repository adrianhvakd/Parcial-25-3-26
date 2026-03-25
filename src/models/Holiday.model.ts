import { Entity, Column, ObjectIdColumn, ObjectId, CreateDateColumn } from "typeorm";

@Entity()
export class Holiday {

    @ObjectIdColumn()
    id!: ObjectId;

    @Column({type: "string"})
    name!: string;

    @Column({type: "timestamp"})
    date!: Date;

    @Column({type: "string", nullable: true})
    description?: string;

    @Column({type: "boolean", default: false})
    isOfficial!: boolean;

    @CreateDateColumn()
    createdAt!: Date;
}
