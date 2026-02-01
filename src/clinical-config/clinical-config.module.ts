import { Module } from '@nestjs/common';
import { ClinicalConfigService } from './clinical-config.service';
import { ClinicalConfigController } from './clinical-config.controller';
import { PrismaModule } from 'src/prisma-orm/prisma-orm.module';

@Module({
  imports: [PrismaModule],
  controllers: [ClinicalConfigController],
  providers: [ClinicalConfigService],
})
export class ClinicalConfigModule {}
