import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(private readonly prisma: PrismaService) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT, {
    name: 'deletePendingBookings',
    timeZone: 'America/Lima', // Ajusta la zona horaria según sea necesario
  })
  async handlePendingBookingsCleanup() {
    this.logger.log('Iniciando tarea: Eliminar bookings pendientes antiguos...');

    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    try {
      const bookingsToDelete = await this.prisma.booking.findMany({
        where: {
          status: 'PENDING',
          createdAt: {
            lt: twentyFourHoursAgo,
          },
        },
        select: {
          id: true, // Solo necesitamos el id para el log, o nada si deleteMany no lo necesita
        },
      });

      if (bookingsToDelete.length === 0) {
        this.logger.log('No hay bookings pendientes antiguos para eliminar.');
        return;
      }

      const idsToDelete = bookingsToDelete.map(booking => booking.id);
      this.logger.log(`Bookings pendientes a eliminar (IDs): ${idsToDelete.join(', ')}`);

      const deleteResult = await this.prisma.booking.deleteMany({
        where: {
          id: {
            in: idsToDelete,
          },
          status: 'PENDING', // Doble check para seguridad
        },
      });

      this.logger.log(
        `Tarea completada: ${deleteResult.count} bookings pendientes antiguos eliminados.`,
      );
    } catch (error) {
      this.logger.error(
        'Error durante la eliminación de bookings pendientes antiguos:',
        error.stack,
      );
    }
  }
}
