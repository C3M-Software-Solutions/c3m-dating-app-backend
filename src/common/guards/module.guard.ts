import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { MODULE_KEY } from '../decorators/required-module.decorator';
import { PrismaService } from 'src/prisma-orm/prisma-orm.service';

@Injectable()
export class ModuleGuard implements CanActivate {
  constructor(private reflector: Reflector, private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredModule = this.reflector.getAllAndOverride<string>(MODULE_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredModule) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user) {
      return false;
    }

    const userData = await this.prisma.user.findUnique({
      where: { id: user.id },
      include: { tier: true },
    });

    if (!userData || !userData.tier) {
      // If no tier assigned, we might allow basic modules or deny everything.
      // The user asked to activate/deactivate modules depending on tier.
      throw new ForbiddenException(`Module ${requiredModule} is not available for your current tier.`);
    }

    if (userData.tier.allowedModules.includes(requiredModule)) {
      return true;
    }

    throw new ForbiddenException(`Module ${requiredModule} is not enabled for your current tier.`);
  }
}
