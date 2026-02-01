import { Module } from '@nestjs/common';
import { OdontogramService } from './odontogram.service';
import { OdontogramController } from './odontogram.controller';
import { PrismaModule } from 'src/prisma-orm/prisma-orm.module';

@Module({
  imports: [PrismaModule],
  controllers: [OdontogramController],
  providers: [OdontogramService],
})
export class OdontogramModule {}
