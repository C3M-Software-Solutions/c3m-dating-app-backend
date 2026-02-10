import { SetMetadata } from '@nestjs/common';

export const MODULE_KEY = 'requiredModule';
export const RequiredModule = (moduleName: string) => SetMetadata(MODULE_KEY, moduleName);
