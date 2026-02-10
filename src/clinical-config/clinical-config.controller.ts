import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ClinicalConfigService } from './clinical-config.service';
import { CreateClinicalServiceDto } from './dto/clinical-service.dto';
import { CreateRoomDto } from './dto/room.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { ModuleGuard } from 'src/common/guards/module.guard';
import { RequiredModule } from 'src/common/decorators/required-module.decorator';

@Controller('clinical-config')
@UseGuards(JwtAuthGuard, ModuleGuard)
@RequiredModule('clinical-config')
export class ClinicalConfigController {
  constructor(private readonly configService: ClinicalConfigService) {}

  @Post('services')
  createService(@Body() dto: CreateClinicalServiceDto) {
    return this.configService.createService(dto);
  }

  @Get('services')
  findAllServices() {
    return this.configService.findAllServices();
  }

  @Post('rooms')
  createRoom(@Body() dto: CreateRoomDto) {
    return this.configService.createRoom(dto);
  }

  @Get('rooms')
  findAllRooms() {
    return this.configService.findAllRooms();
  }
}
