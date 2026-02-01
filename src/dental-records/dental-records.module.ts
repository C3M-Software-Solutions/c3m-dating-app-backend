import { Module } from '@nestjs/common';
import { DentalRecordsService } from './dental-records.service';
import { DentalRecordsController } from './dental-records.controller';
import { PrismaModule } from 'src/prisma-orm/prisma-orm.module';

@Module({
  imports: [PrismaModule],
  controllers: [DentalRecordsController],
  providers: [DentalRecordsService],
})
export class DentalRecordsModule {}
