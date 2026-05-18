import { SetMetadata } from '@nestjs/common';

import { Permission, UserType } from '../../auth/auth.types';

export const REQUIRED_PERMISSIONS_KEY = 'required_permissions';
export const REQUIRED_USER_TYPES_KEY = 'required_user_types';

export const RequirePermissions = (...permissions: Permission[]) =>
  SetMetadata(REQUIRED_PERMISSIONS_KEY, permissions);

export const RequireUserTypes = (...userTypes: UserType[]) =>
  SetMetadata(REQUIRED_USER_TYPES_KEY, userTypes);
