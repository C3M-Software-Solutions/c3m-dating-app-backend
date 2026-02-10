import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTierDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsArray()
  @IsString({ each: true })
  allowedModules: string[];
}
