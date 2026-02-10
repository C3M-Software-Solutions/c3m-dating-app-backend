import { Controller, Get, Post, Body, Patch, Param, Query, ParseIntPipe, UseGuards } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { CreateBlockedSlotDto } from './dto/create-blocked-slot.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { ModuleGuard } from 'src/common/guards/module.guard';
import { RequiredModule } from 'src/common/decorators/required-module.decorator';

@Controller('appointments')
@UseGuards(JwtAuthGuard, ModuleGuard)
@RequiredModule('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  create(@Body() dto: CreateAppointmentDto) {
    return this.appointmentsService.create(dto);
  }

  @Get()
  findAll(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.appointmentsService.findAll(
      startDate ? new Date(startDate) : undefined,
      endDate ? new Date(endDate) : undefined,
    );
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAppointmentDto) {
    return this.appointmentsService.update(id, dto);
  }

  @Post('blocked-slots')
  createBlockedSlot(@Body() dto: CreateBlockedSlotDto) {
    return this.appointmentsService.createBlockedSlot(dto);
  }

  @Get('blocked-slots')
  findAllBlockedSlots() {
    return this.appointmentsService.findAllBlockedSlots();
  }

  @Post(':id/reminders')
  createReminder(
    @Param('id', ParseIntPipe) id: number,
    @Body('type') type: string,
    @Body('scheduledAt') scheduledAt: string,
  ) {
    return this.appointmentsService.createReminder({
      appointmentId: id,
      type,
      scheduledAt: new Date(scheduledAt),
    });
  }

  @Get(':id/reminders')
  getReminders(@Param('id', ParseIntPipe) id: number) {
    return this.appointmentsService.getReminders(id);
  }
}
