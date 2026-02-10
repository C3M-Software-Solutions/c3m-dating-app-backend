import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateOdontogramItemDto {
  @IsNumber()
  @IsNotEmpty()
  patientId: number;

  @IsNumber()
  @IsNotEmpty()
  toothNumber: number;

  @IsString()
  @IsOptional()
  surface?: string;

  @IsString()
  @IsOptional()
  lesionType?: string;

  @IsString()
  @IsOptional()
  treatmentType?: string;

  @IsString()
  @IsOptional()
  notes?: string;
}
