import { Controller, Get, Post, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { DentalRecordsService } from './dental-records.service';
import { CreateDentalRecordDto } from './dto/create-dental-record.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { ModuleGuard } from 'src/common/guards/module.guard';
import { RequiredModule } from 'src/common/decorators/required-module.decorator';

@Controller('dental-records')
@UseGuards(JwtAuthGuard, ModuleGuard)
@RequiredModule('dental-records')
export class DentalRecordsController {
  constructor(private readonly dentalRecordsService: DentalRecordsService) {}

  @Post()
  create(@Body() dto: CreateDentalRecordDto) {
    return this.dentalRecordsService.create(dto);
  }

  @Get('patient/:patientId')
  findByPatient(@Param('patientId', ParseIntPipe) patientId: number) {
    return this.dentalRecordsService.findByPatient(patientId);
  }
}
