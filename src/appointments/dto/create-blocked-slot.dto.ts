import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateBlockedSlotDto {
  @IsString()
  @IsOptional()
  reason?: string;

  @IsDate()
  @IsNotEmpty()
  @Type(() => Date)
  startTime: Date;

  @IsDate()
  @IsNotEmpty()
  @Type(() => Date)
  endTime: Date;

  @IsNumber()
  @IsOptional()
  roomId?: number;
}
