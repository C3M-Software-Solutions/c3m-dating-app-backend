import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';
import { CreateClinicalServiceDto } from './dto/clinical-service.dto';
import { CreateRoomDto } from './dto/room.dto';
import { successResponse } from 'src/utils/response';

@Injectable()
export class ClinicalConfigService {
  constructor(private prisma: PrismaService) {}

  async createService(dto: CreateClinicalServiceDto) {
    const service = await this.prisma.clinicalService.create({
      data: dto,
    });
    return successResponse(service);
  }

  async findAllServices() {
    const services = await this.prisma.clinicalService.findMany({
      where: { isActive: true },
    });
    return successResponse(services);
  }

  async createRoom(dto: CreateRoomDto) {
    const room = await this.prisma.room.create({
      data: dto,
    });
    return successResponse(room);
  }

  async findAllRooms() {
    const rooms = await this.prisma.room.findMany({
      where: { isActive: true },
    });
    return successResponse(rooms);
  }
}
