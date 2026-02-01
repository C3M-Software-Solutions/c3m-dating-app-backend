import { Controller, Get, Post, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { OdontogramService } from './odontogram.service';
import { CreateOdontogramItemDto } from './dto/create-odontogram-item.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';

@Controller('odontogram')
@UseGuards(JwtAuthGuard)
export class OdontogramController {
  constructor(private readonly odontogramService: OdontogramService) {}

  @Post()
  create(@Body() dto: CreateOdontogramItemDto) {
    return this.odontogramService.create(dto);
  }

  @Get('patient/:patientId')
  findByPatient(@Param('patientId', ParseIntPipe) patientId: number) {
    return this.odontogramService.findByPatient(patientId);
  }

  @Get('patient/:patientId/tooth/:toothNumber')
  findByPatientAndTooth(
    @Param('patientId', ParseIntPipe) patientId: number,
    @Param('toothNumber', ParseIntPipe) toothNumber: number,
  ) {
    return this.odontogramService.findByPatientAndTooth(patientId, toothNumber);
  }
}
