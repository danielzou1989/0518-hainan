import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { AuthenticatedUser } from '../../auth/auth.types';
import {
  REQUIRED_PERMISSIONS_KEY,
  REQUIRED_USER_TYPES_KEY,
} from '../decorators/require-permissions.decorator';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const requiredPermissions =
      this.reflector.getAllAndOverride<string[]>(REQUIRED_PERMISSIONS_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) ?? [];
    const requiredUserTypes =
      this.reflector.getAllAndOverride<string[]>(REQUIRED_USER_TYPES_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) ?? [];
    const request = context.switchToHttp().getRequest<{ user?: AuthenticatedUser }>();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('Missing authenticated user context');
    }

    if (
      requiredUserTypes.length > 0 &&
      !requiredUserTypes.includes(user.userType)
    ) {
      throw new ForbiddenException('User type is not allowed for this endpoint');
    }

    if (
      requiredPermissions.length > 0 &&
      !requiredPermissions.every((permission) =>
        user.permissions.includes(permission as never),
      )
    ) {
      throw new ForbiddenException('Permission denied');
    }

    return true;
  }
}
