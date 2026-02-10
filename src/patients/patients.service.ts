import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { successResponse } from 'src/utils/response';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}

  async create(createPatientDto: CreatePatientDto) {
    const patient = await this.prisma.patient.create({
      data: createPatientDto,
    });
    return successResponse(patient);
  }

  async findAll() {
    const patients = await this.prisma.patient.findMany();
    return successResponse(patients);
  }

  async findOne(id: number) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: {
        appointments: true,
        records: true,
        files: true,
        odontogramItems: true,
      },
    });
    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }
    return successResponse(patient);
  }

  async update(id: number, updatePatientDto: UpdatePatientDto) {
    // Check if exists
    await this.findOne(id);

    const patient = await this.prisma.patient.update({
      where: { id },
      data: updatePatientDto,
    });
    return successResponse(patient);
  }

  async remove(id: number) {
    // Check if exists
    await this.findOne(id);

    await this.prisma.patient.delete({
      where: { id },
    });
    return successResponse({ deleted: true });
  }

  async addFile(patientId: number, fileData: { url: string; fileType: string; name?: string; notes?: string }) {
    const file = await this.prisma.patientFile.create({
      data: {
        ...fileData,
        patientId,
      },
    });
    return successResponse(file);
  }

  async getFiles(patientId: number) {
    const files = await this.prisma.patientFile.findMany({
      where: { patientId },
    });
    return successResponse(files);
  }
}
