import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';
import { CreateDentalRecordDto } from './dto/create-dental-record.dto';
import { successResponse } from 'src/utils/response';

@Injectable()
export class DentalRecordsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateDentalRecordDto) {
    const record = await this.prisma.dentalRecord.create({
      data: dto,
    });
    return successResponse(record);
  }

  async findByPatient(patientId: number) {
    const records = await this.prisma.dentalRecord.findMany({
      where: { patientId },
      orderBy: { date: 'desc' },
    });
    return successResponse(records);
  }
}
