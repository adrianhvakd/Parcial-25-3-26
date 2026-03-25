var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, Min, IsString, IsDate, IsOptional, Length, Matches } from 'class-validator';
export class ExamenDtoUpdate {
}
__decorate([
    IsString(),
    IsOptional(),
    Matches(/^[A-Za-z\s]+$/, { message: 'El nombre solo puede contener letras' }),
    Length(3, 50, { message: "El nombre debe tener al menos 3 caracteres y como máximo 50" }),
    __metadata("design:type", String)
], ExamenDtoUpdate.prototype, "nombre", void 0);
__decorate([
    IsDate(),
    IsOptional(),
    Type(() => Date),
    __metadata("design:type", Date)
], ExamenDtoUpdate.prototype, "fecha", void 0);
//# sourceMappingURL=editExamen.dto.js.map