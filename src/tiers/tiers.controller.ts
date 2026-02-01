import { Controller, Get, Post, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { TiersService } from './tiers.service';
import { CreateTierDto } from './dto/create-tier.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';

@Controller('tiers')
@UseGuards(JwtAuthGuard)
export class TiersController {
  constructor(private readonly tiersService: TiersService) {}

  @Post()
  create(@Body() dto: CreateTierDto) {
    return this.tiersService.create(dto);
  }

  @Get()
  findAll() {
    return this.tiersService.findAll();
  }

  @Post('assign/:userId/:tierId')
  assign(@Param('userId', ParseIntPipe) userId: number, @Param('tierId', ParseIntPipe) tierId: number) {
    return this.tiersService.assignTierToUser(userId, tierId);
  }
}
