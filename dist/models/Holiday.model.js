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
let Holiday = class Holiday {
};
__decorate([
    ObjectIdColumn(),
    __metadata("design:type", ObjectId)
], Holiday.prototype, "id", void 0);
__decorate([
    Column({ type: "string" }),
    __metadata("design:type", String)
], Holiday.prototype, "name", void 0);
__decorate([
    Column({ type: "timestamp" }),
    __metadata("design:type", Date)
], Holiday.prototype, "date", void 0);
__decorate([
    Column({ type: "string", nullable: true }),
    __metadata("design:type", String)
], Holiday.prototype, "description", void 0);
__decorate([
    Column({ type: "boolean", default: false }),
    __metadata("design:type", Boolean)
], Holiday.prototype, "isOfficial", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Holiday.prototype, "createdAt", void 0);
Holiday = __decorate([
    Entity()
], Holiday);
export { Holiday };
//# sourceMappingURL=Holiday.model.js.map