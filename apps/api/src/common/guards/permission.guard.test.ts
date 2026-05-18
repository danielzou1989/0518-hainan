import assert from 'node:assert/strict';
import { ForbiddenException } from '@nestjs/common';
import { describe, it } from 'vitest';

import { Permission } from '../../auth/auth.types';
import {
  REQUIRED_PERMISSIONS_KEY,
  REQUIRED_USER_TYPES_KEY,
} from '../decorators/require-permissions.decorator';
import { PermissionGuard } from './permission.guard';

describe('PermissionGuard', () => {
  it('allows requests when user type and permissions match', () => {
    const guard = new PermissionGuard({
      getAllAndOverride(key: string) {
        if (key === REQUIRED_PERMISSIONS_KEY) {
          return [Permission.AdminContentManage];
        }
        if (key === REQUIRED_USER_TYPES_KEY) {
          return ['admin'];
        }
        return [];
      },
    } as never);

    const result = guard.canActivate({
      getHandler: () => undefined,
      getClass: () => undefined,
      switchToHttp: () => ({
        getRequest: () => ({
          user: {
            userType: 'admin',
            permissions: [Permission.AdminContentManage],
          },
        }),
      }),
    } as never);

    assert.equal(result, true);
  });

  it('blocks requests when permissions are missing', () => {
    const guard = new PermissionGuard({
      getAllAndOverride(key: string) {
        if (key === REQUIRED_PERMISSIONS_KEY) {
          return [Permission.AdminUsersManage];
        }
        return ['admin'];
      },
    } as never);

    assert.throws(
      () =>
        guard.canActivate({
          getHandler: () => undefined,
          getClass: () => undefined,
          switchToHttp: () => ({
            getRequest: () => ({
              user: {
                userType: 'admin',
                permissions: [Permission.AdminContentManage],
              },
            }),
          }),
        } as never),
      ForbiddenException,
    );
  });
});
