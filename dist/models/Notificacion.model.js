var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, ObjectIdColumn, ObjectId, CreateDateColumn } from "typeorm";
let Notificacion = class Notificacion {
    constructor() {
        this.IsActive = true;
    }
};
__decorate([
    ObjectIdColumn(),
    __metadata("design:type", ObjectId)
], Notificacion.prototype, "id", void 0);
__decorate([
    Column({ type: "varchar" }),
    __metadata("design:type", String)
], Notificacion.prototype, "titulo", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Notificacion.prototype, "fecha", void 0);
__decorate([
    Column({ type: "varchar" }),
    __metadata("design:type", String)
], Notificacion.prototype, "message", void 0);
__decorate([
    Column({ type: "varchar" }),
    __metadata("design:type", String)
], Notificacion.prototype, "icon", void 0);
__decorate([
    Column({ type: "boolean", default: true }),
    __metadata("design:type", Boolean)
], Notificacion.prototype, "IsActive", void 0);
Notificacion = __decorate([
    Entity()
], Notificacion);
export { Notificacion };
//# sourceMappingURL=Notificacion.model.js.map