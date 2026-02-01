import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';
import { CreateTierDto } from './dto/create-tier.dto';
import { successResponse } from 'src/utils/response';

@Injectable()
export class TiersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTierDto) {
    const tier = await this.prisma.tier.create({
      data: dto,
    });
    return successResponse(tier);
  }

  async findAll() {
    const tiers = await this.prisma.tier.findMany();
    return successResponse(tiers);
  }

  async assignTierToUser(userId: number, tierId: number) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: { tierId },
    });
    return successResponse(user);
  }
}
