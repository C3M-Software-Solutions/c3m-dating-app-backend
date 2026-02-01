import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { successResponse } from 'src/utils/response';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  async create(createNotificationDto: CreateNotificationDto, senderId?: number) {
    const notification = await this.prisma.notification.create({
      data: {
        ...createNotificationDto,
        senderId,
      },
    });
    return successResponse(notification);
  }

  async findAllForUser(userId: number) {
    const notifications = await this.prisma.notification.findMany({
      where: { recipientId: userId },
      orderBy: { createdAt: 'desc' },
    });
    return successResponse(notifications);
  }

  async markAsRead(id: number, userId: number) {
    const notification = await this.prisma.notification.findUnique({
      where: { id },
    });

    if (!notification || notification.recipientId !== userId) {
      throw new NotFoundException(`Notification with ID ${id} not found`);
    }

    const updated = await this.prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
    return successResponse(updated);
  }
}
