import { Controller, Get, Post, Body, Patch, Param, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { ModuleGuard } from 'src/common/guards/module.guard';
import { RequiredModule } from 'src/common/decorators/required-module.decorator';

@Controller('notifications')
@UseGuards(JwtAuthGuard, ModuleGuard)
@RequiredModule('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post()
  create(@Body() createNotificationDto: CreateNotificationDto, @Req() req: any) {
    // Only CLINIC_OWNER or ADMIN can send (assuming roles are defined)
    // For now we just use the req.user.id
    return this.notificationsService.create(createNotificationDto, req.user.id);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.notificationsService.findAllForUser(req.user.id);
  }

  @Patch(':id/read')
  markAsRead(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.notificationsService.markAsRead(id, req.user.id);
  }
}
