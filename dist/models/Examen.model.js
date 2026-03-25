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
let Examen = class Examen {
    constructor() {
        this.nombre = '';
    }
};
__decorate([
    ObjectIdColumn(),
    __metadata("design:type", ObjectId)
], Examen.prototype, "id", void 0);
__decorate([
    Column({ type: "string" }),
    __metadata("design:type", String)
], Examen.prototype, "nombre", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Examen.prototype, "fecha", void 0);
Examen = __decorate([
    Entity()
], Examen);
export { Examen };
//# sourceMappingURL=Examen.model.js.map