var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, IsDateString, IsOptional, MinLength, MaxLength } from 'class-validator';
export class CreateHolidayDto {
}
__decorate([
    IsString(),
    MinLength(4, { message: 'El nombre debe tener al menos 4 caracteres' }),
    __metadata("design:type", String)
], CreateHolidayDto.prototype, "name", void 0);
__decorate([
    IsDateString({}, { message: 'La fecha debe ser válida' }),
    __metadata("design:type", String)
], CreateHolidayDto.prototype, "date", void 0);
__decorate([
    IsString(),
    IsOptional(),
    MaxLength(150, { message: 'La descripción no puede exceder 150 caracteres' }),
    __metadata("design:type", String)
], CreateHolidayDto.prototype, "description", void 0);
export class UpdateHolidayDto {
}
__decorate([
    IsOptional(),
    __metadata("design:type", Boolean)
], UpdateHolidayDto.prototype, "isOfficial", void 0);
//# sourceMappingURL=holiday.dto.js.map