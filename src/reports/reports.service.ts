import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';
import { successResponse } from 'src/utils/response';

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async getStats(startDate?: Date, endDate?: Date) {
    const patientCount = await this.prisma.patient.count({
      where: startDate && endDate ? { createdAt: { gte: startDate, lte: endDate } } : {},
    });

    const appointments = await this.prisma.appointment.findMany({
      where: {
        status: 'completed',
        ...(startDate && endDate ? { startTime: { gte: startDate, lte: endDate } } : {}),
      },
    });

    const proceduresPerformed = appointments.length;
    // Use the captured price at the time of booking
    const totalIncome = appointments.reduce((sum, app) => sum + (app.price || 0), 0);

    return successResponse({
      patientCount,
      proceduresPerformed,
      totalIncome,
    });
  }
}
