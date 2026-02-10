import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateDentalRecordDto {
  @IsNumber()
  @IsNotEmpty()
  patientId: number;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsString()
  @IsOptional()
  diagnosis?: string;

  @IsString()
  @IsOptional()
  treatmentPlan?: string;
}
