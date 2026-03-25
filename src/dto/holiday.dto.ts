import { IsString, IsDateString, IsOptional, MinLength, MaxLength } from 'class-validator';

export class CreateHolidayDto {
  @IsString()
  @MinLength(4, { message: 'El nombre debe tener al menos 4 caracteres' })
  name!: string;

  @IsDateString({}, { message: 'La fecha debe ser válida' })
  date!: string;

  @IsString()
  @IsOptional()
  @MaxLength(150, { message: 'La descripción no puede exceder 150 caracteres' })
  description?: string;
}

export class UpdateHolidayDto {
  @IsOptional()
  isOfficial?: boolean;
}
