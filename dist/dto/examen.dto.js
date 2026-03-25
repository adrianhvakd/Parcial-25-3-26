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
export class ExamenDto {
    constructor() {
        this.nombre = '';
    }
}
__decorate([
    IsString(),
    Matches(/^[A-Za-z\s]+$/, { message: 'El nombre solo puede contener letras' }),
    IsNotEmpty({ message: "El nombre no debe estar vacio" }),
    Length(3, 50, { message: "El nombre debe tener al menos 3 digitos y como maximo 50" }),
    __metadata("design:type", String)
], ExamenDto.prototype, "nombre", void 0);
__decorate([
    IsDate(),
    IsNotEmpty({ message: "La fecha no debe estar vacia" }),
    Type(() => Date),
    __metadata("design:type", Date)
], ExamenDto.prototype, "fecha", void 0);
//# sourceMappingURL=examen.dto.js.map