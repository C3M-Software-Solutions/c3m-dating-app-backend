import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';
import { CreateOdontogramItemDto } from './dto/create-odontogram-item.dto';
import { successResponse } from 'src/utils/response';

@Injectable()
export class OdontogramService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateOdontogramItemDto) {
    const item = await this.prisma.odontogramItem.create({
      data: dto,
    });
    return successResponse(item);
  }

  async findByPatient(patientId: number) {
    const items = await this.prisma.odontogramItem.findMany({
      where: { patientId },
      orderBy: { date: 'desc' },
    });
    return successResponse(items);
  }

  async findByPatientAndTooth(patientId: number, toothNumber: number) {
    const items = await this.prisma.odontogramItem.findMany({
      where: { patientId, toothNumber },
      orderBy: { date: 'desc' },
    });
    return successResponse(items);
  }
}
