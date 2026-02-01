import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { CreateBlockedSlotDto } from './dto/create-blocked-slot.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { successResponse } from 'src/utils/response';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAppointmentDto) {
    const service = await this.prisma.clinicalService.findUnique({
      where: { id: dto.serviceId },
    });

    if (!service) {
      throw new NotFoundException(`Service with ID ${dto.serviceId} not found`);
    }

    const appointment = await this.prisma.appointment.create({
      data: {
        ...dto,
        price: service.price,
      },
    });
    return successResponse(appointment);
  }

  async findAll(startDate?: Date, endDate?: Date) {
    const where: any = {};
    if (startDate && endDate) {
      where.startTime = {
        gte: startDate,
        lte: endDate,
      };
    }
    const appointments = await this.prisma.appointment.findMany({
      where,
      include: {
        patient: true,
        service: true,
        room: true,
      },
    });
    return successResponse(appointments);
  }

  async update(id: number, dto: UpdateAppointmentDto) {
    const appointment = await this.prisma.appointment.update({
      where: { id },
      data: dto,
    });
    return successResponse(appointment);
  }

  async createBlockedSlot(dto: CreateBlockedSlotDto) {
    const blockedSlot = await this.prisma.blockedSlot.create({
      data: dto,
    });
    return successResponse(blockedSlot);
  }

  async findAllBlockedSlots() {
    const blockedSlots = await this.prisma.blockedSlot.findMany({
      include: {
        room: true,
      }
    });
    return successResponse(blockedSlots);
  }

  async createReminder(dto: { appointmentId: number; type: string; scheduledAt: Date }) {
    const reminder = await this.prisma.reminder.create({
      data: {
        ...dto,
        status: 'pending',
      },
    });
    return successResponse(reminder);
  }

  async getReminders(appointmentId: number) {
    const reminders = await this.prisma.reminder.findMany({
      where: { appointmentId },
    });
    return successResponse(reminders);
  }
}
