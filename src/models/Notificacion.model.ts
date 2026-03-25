import { Entity, Column, ObjectIdColumn, ObjectId, CreateDateColumn } from "typeorm";

@Entity()
export class Notificacion {

    @ObjectIdColumn()
    id!: ObjectId;

    @Column({type: "varchar"})
    titulo! : string;

    @CreateDateColumn()
    fecha!: Date;

    @Column({type: "varchar"})
    message!: string;

    @Column({type: "varchar"})
    icon!: string;

    @Column({type: "boolean", default: true})
    IsActive: boolean = true;
}